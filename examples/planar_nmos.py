import csv
from pathlib import Path
from tempfile import TemporaryDirectory

import matplotlib.pyplot as plt
import nmos2d

WORKERS = 1

device = nmos2d.Device(
    gate_length_um=1.5, width_um=1.0, oxide_thickness_nm=10.0, silicon_depth_um=1.0,
    source_length_um=1.0, drain_length_um=1.0,
    source_junction_depth_um=0.2, drain_junction_depth_um=0.2,
    substrate_doping_cm3=1e16, source_doping_cm3=1e18, drain_doping_cm3=1e18,
    silicon_permittivity=11.7, oxide_permittivity=3.9, intrinsic_density_cm3=1e10,
    electron_mobility_cm2_vs=1000, hole_mobility_cm2_vs=450, temperature_k=300,
    flat_band_v=-0.25, gate_work_function_ev=None,
)
mesh = nmos2d.Mesh(nx=48, ny_si=48, ny_ox=6, surface_refinement_um=0.010)
bias = nmos2d.ScanBias(
    vgs_start_v=0.30, vgs_stop_v=1.40, vgs_step_v=0.05,
    vds_start_v=0.00, vds_stop_v=1.00, vds_step_v=0.10,
    off_vgs_v=0.30, off_vds_v=0.10, on_vgs_v=1.40, on_vds_v=0.10,
    transfer_vds_v=0.10, high_vds_v=1.00, difference_step_v=0.005,
    threshold_current_a=1e-7 * device.width_um / device.gate_length_um,
)


folder = Path(__file__).resolve().parent / "nmos_results"
folder.mkdir(exist_ok=True)
with TemporaryDirectory() as temp:
    scan = nmos2d.scan(device, mesh=mesh, bias=bias, workers=WORKERS, output_dir=temp)
    with scan.points_csv.open(newline="") as file:
        rows = [row for row in csv.DictReader(file) if row["kind"] == "iv"]

columns = ["Vgs_V", "Vds_V", "Id_A", "converged"]
with (folder / "currents.csv").open("w", newline="") as file:
    table = csv.DictWriter(file, fieldnames=columns, extrasaction="ignore")
    table.writeheader()
    table.writerows(rows)


def plot_curves(filename, x, fixed, voltages, log_scale=False):
    fig, ax = plt.subplots()
    for voltage in voltages:
        points = sorted(
            (float(r[x]), float(r["Id_A"]) if r["converged"] == "1" else float("nan"))
            for r in rows if abs(float(r[fixed]) - voltage) < 1e-9
        )
        if points:
            xs, ys = zip(*points)
            ax.plot(xs, [abs(y) for y in ys] if log_scale else ys,
                    label=f"{fixed[:3]} = {voltage:g} V")
    ax.set_xlabel(f"{x[:3]} (V)")
    ax.set_ylabel("|Id| (A)" if log_scale else "Id (A)")
    if log_scale:
        ax.set_yscale("log")
    ax.legend()
    fig.tight_layout()
    fig.savefig(folder / filename)
    plt.close(fig)


plot_curves("transfer.png", "Vgs_V", "Vds_V", [bias.transfer_vds_v, bias.high_vds_v])
plot_curves("transfer_log.png", "Vgs_V", "Vds_V", [bias.transfer_vds_v, bias.high_vds_v], True)
plot_curves("output.png", "Vds_V", "Vgs_V", [0.8, 1.0, 1.2, 1.4])
