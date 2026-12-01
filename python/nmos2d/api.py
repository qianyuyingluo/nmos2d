"""Python interface to the bundled finite-volume solver."""

import csv
from dataclasses import asdict, dataclass
import math
from numbers import Integral, Real
import os
from pathlib import Path
import subprocess
import sys
import tempfile


@dataclass(frozen=True, kw_only=True)
class Device:
    """Planar silicon NMOS. Permittivities are relative; specify either flat_band_v or gate_work_function_ev, setting the other to None."""

    gate_length_um: float
    width_um: float
    oxide_thickness_nm: float
    silicon_depth_um: float
    source_length_um: float
    drain_length_um: float
    source_junction_depth_um: float
    drain_junction_depth_um: float
    substrate_doping_cm3: float
    source_doping_cm3: float
    drain_doping_cm3: float
    silicon_permittivity: float
    oxide_permittivity: float
    intrinsic_density_cm3: float
    electron_mobility_cm2_vs: float
    hole_mobility_cm2_vs: float
    temperature_k: float
    flat_band_v: float | None
    gate_work_function_ev: float | None


@dataclass(frozen=True, kw_only=True)
class Mesh:
    """Horizontal, silicon and oxide cell counts, followed by the surface refinement depth."""

    nx: int
    ny_si: int
    ny_ox: int
    surface_refinement_um: float


@dataclass(frozen=True, kw_only=True)
class ScanBias:
    """DC grid, sampling biases and metric extraction settings for scan()."""

    off_vgs_v: float
    off_vds_v: float
    on_vgs_v: float
    on_vds_v: float
    vds_start_v: float
    vds_stop_v: float
    vds_step_v: float
    vgs_start_v: float
    vgs_stop_v: float
    vgs_step_v: float
    transfer_vds_v: float
    high_vds_v: float
    difference_step_v: float
    threshold_current_a: float


@dataclass(frozen=True, kw_only=True)
class Bias(ScanBias):
    """Bias settings for characterize(), including the gate-only Poisson calculation."""

    electrostatic_gate_v: float
    gate_voltages_v: tuple[float, ...]


@dataclass(frozen=True)
class Current:
    vgs_v: float
    vds_v: float
    drain_current_a: float
    source_current_a: float
    body_current_a: float


@dataclass(frozen=True)
class OperatingPoint(Current):
    gate_charge_c: float
    fields: list[dict[str, float]] | None


@dataclass(frozen=True)
class ScanResult:
    points_csv: Path
    converged_points: int
    total_points: int


class SimulationError(RuntimeError):
    """The native solver could not finish the requested calculation."""


def _binary():
    name = "mesh_demo.exe" if os.name == "nt" else "mesh_demo"
    return Path(__file__).resolve().parent / "bin" / name


def _integer(value, name):
    if isinstance(value, bool) or not isinstance(value, Integral) or not 1 <= value <= 2147483647:
        raise ValueError(f"{name} must be a positive 32-bit integer")
    return int(value)


def _number(value, name):
    if isinstance(value, bool) or not isinstance(value, Real) or not math.isfinite(value):
        raise ValueError(f"{name} must be a finite number")
    return repr(float(value))


def _config(device, mesh, settings):
    if not isinstance(device, Device) or not isinstance(mesh, Mesh):
        raise TypeError("Supply Device and Mesh instances.")
    if (device.flat_band_v is None) == (device.gate_work_function_ev is None):
        raise ValueError("Specify exactly one of flat_band_v and gate_work_function_ev.")
    options = {**asdict(device), **asdict(mesh), **settings}
    lines = []
    for name, value in options.items():
        if name in ("gate_work_function_ev", "flat_band_v") and value is None:
            continue
        if name in ("nx", "ny_si", "ny_ox"):
            text = str(_integer(value, name))
        elif name == "gate_voltages_v":
            text = " ".join(_number(v, name) for v in value)
            if not text:
                raise ValueError("gate_voltages_v must contain at least one voltage")
        else:
            text = _number(value, name)
        lines.append(f"{name} {text}\n")
    return "".join(lines)


def _run(folder, mode, device, mesh, settings, workers=1, fields=False, *, persistent=False):
    args = [_binary(), "--stdin-config", "--workers", str(_integer(workers, "workers"))]
    if mode:
        args.append(mode)
    if fields:
        args.append("--fields")
    config = _config(device, mesh, settings)
    if persistent:
        folder = _run_directory(folder)
    completed = subprocess.run(args, cwd=folder, input=config, capture_output=True,
                               encoding="utf-8", errors="replace")
    if completed.returncode and not (mode == "--pilot" and completed.returncode == 2):
        message = completed.stderr.strip() or f"Solver exited with code {completed.returncode}"
        if persistent:
            message += f" (run directory: {folder})"
        raise SimulationError(message)
    return Path(folder) / "output"


def _currents(row):
    return [float(row[key]) for key in ("Vgs_V", "Vds_V", "Id_A", "Is_A", "Ib_A")]


def solve(device, *, vgs_v, vds_v, mesh, save_fields=False) -> OperatingPoint:
    """Solve one DC bias. Optional field rows include cell coordinates and physical units in their keys."""
    with tempfile.TemporaryDirectory() as folder:
        out = _run(folder, "--point", device, mesh, {"on_vgs_v": vgs_v, "on_vds_v": vds_v},
                   fields=save_fields)
        with (out / "point.csv").open(newline="") as f:
            row = next(csv.DictReader(f))
        fields = None
        if save_fields:
            with (out / "fields.csv").open(newline="") as f:
                fields = [{k: float(v) for k, v in cell.items()} for cell in csv.DictReader(f)]
        return OperatingPoint(*_currents(row), float(row["Qg_C"]), fields)


def _curve(mode, filename, device, mesh, settings, workers):
    with tempfile.TemporaryDirectory() as folder:
        out = _run(folder, mode, device, mesh, settings, workers)
        with (out / filename).open(newline="") as f:
            return [Current(*_currents(row)) for row in csv.DictReader(f)]


def transfer(device, *, mesh, vds_v, vgs_start_v,
             vgs_stop_v, vgs_step_v) -> list[Current]:
    """Sweep gate voltage at fixed drain bias, continuing from each preceding bias."""
    settings = dict(transfer_vds_v=vds_v, vgs_start_v=vgs_start_v,
                    vgs_stop_v=vgs_stop_v, vgs_step_v=vgs_step_v)
    return _curve("--transfer", "transfer_iv.csv", device, mesh, settings, 1)


def output(device, *, mesh, gate_voltages_v,
           vds_start_v, vds_stop_v, vds_step_v, workers=1) -> list[Current]:
    """Sweep drain voltage at each gate bias. Results follow the input gate order."""
    settings = dict(gate_voltages_v=gate_voltages_v, vds_start_v=vds_start_v,
                    vds_stop_v=vds_stop_v, vds_step_v=vds_step_v)
    return _curve("--output-curve", "output_iv.csv", device, mesh, settings, workers)


def _run_directory(output_dir):
    if output_dir is None:
        return Path(tempfile.mkdtemp(prefix="nmos2d-"))
    folder = Path(output_dir).resolve()
    folder.mkdir(parents=True, exist_ok=True)
    # Reserve this run's files before starting the solver, including for concurrent callers.
    (folder / "output").mkdir()
    return folder


def scan(device, *, mesh, bias: ScanBias, workers=1, save_fields=False, output_dir=None) -> ScanResult:
    """Run the specified IV grid and four centered difference points; preserve convergence per row."""
    out = _run(output_dir, "--pilot", device, mesh, asdict(bias), workers, save_fields, persistent=True)
    path = out / "pilot_points.csv"
    with path.open(newline="") as f:
        states = [int(row["converged"]) for row in csv.DictReader(f)]
    return ScanResult(path, sum(states), len(states))


def characterize(device, *, mesh, bias, workers=1, output_dir=None) -> Path:
    """Write the original C++ characterization report and return the directory containing its CSVs."""
    return _run(output_dir, "", device, mesh, asdict(bias), workers, persistent=True)


def main():
    """Run the solver command line in the current directory."""
    return subprocess.call([_binary(), *sys.argv[1:]])
