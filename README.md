# nmos2d · 2D planar NMOS simulation

[Documentation](https://qianyuyingluo.github.io/nmos2d/) · [Chinese documentation](https://qianyuyingluo.github.io/nmos2d/zh.html) · [PyPI](https://pypi.org/project/nmos2d/)

nmos2d computes terminal currents, gate charge and internal fields for a planar NMOS transistor. Its C++ solver couples Poisson's equation in the silicon and gate oxide with the carrier drift–diffusion equations in the silicon. The Python interface uses only the standard library.

## Installation

The Windows x64 wheel includes the solver and supports Python 3.10 or later.

```shell
pip install nmos2d
```

## Run the example

Download [planar_nmos.py](https://raw.githubusercontent.com/qianyuyingluo/nmos2d/main/examples/planar_nmos.py) and run it in your working directory. The example specifies the device geometry, material properties, mesh, bias sweep and threshold reference current used to reproduce the paper's calculations.

```shell
python -m pip install matplotlib
python planar_nmos.py
```

The example writes one current table, three current plots and six individual on-state field maps to the `nmos_results` folder beside the script.

To solve a single operating point with your own device and mesh, pass the gate-source and drain-source voltages in volts. The result reports drain current in amperes.

```python
import nmos2d

point = nmos2d.solve(device, mesh=mesh, vgs_v=1.4, vds_v=0.1)
print(point.drain_current_a)
```

## Device and mesh

Supply every field when constructing a `Device`. The substrate is tied to the source.

| Device fields | Meaning and units |
| --- | --- |
| `gate_length_um`, `width_um` | Gate length and channel width perpendicular to the cross-section (µm) |
| `oxide_thickness_nm`, `silicon_depth_um` | Gate oxide thickness (nm) and silicon depth (µm) |
| `source_length_um`, `drain_length_um` | Lateral source and drain lengths (µm). The total length is the sum of the source, gate and drain lengths. |
| `source_junction_depth_um`, `drain_junction_depth_um` | Source and drain junction depths (µm) |
| `substrate_doping_cm3`, `source_doping_cm3`, `drain_doping_cm3` | Substrate acceptor concentration and source and drain donor concentrations (cm⁻³) |
| `intrinsic_density_cm3`, `temperature_k` | Intrinsic carrier concentration (cm⁻³) and temperature (K) |
| `silicon_permittivity`, `oxide_permittivity` | Relative permittivities of silicon and the gate oxide |
| `electron_mobility_cm2_vs`, `hole_mobility_cm2_vs` | Electron and hole mobilities (cm²/(V·s)) |
| `flat_band_v`, `gate_work_function_ev` | Flat-band voltage (V) or gate work function (eV). Supply a value for one and explicitly set the other to `None`. |

For `Mesh`, supply the lateral column count (`nx`), silicon layer count (`ny_si`), oxide layer count (`ny_ox`) and surface refinement depth (`surface_refinement_um`, in µm). Set the refinement depth to zero to disable surface refinement.

## Simulation API

Each function requires a device and a mesh.

| Function | Additional simulation inputs |
| --- | --- |
| `solve` | Gate-source and drain-source voltages for one operating point |
| `transfer` | Fixed drain voltage and the start, stop and step of the gate-voltage sweep |
| `output` | Gate voltages (`gate_voltages_v`) and the start, stop and step of the drain-voltage sweep |
| `scan` | A `ScanBias` with gate and drain sweep ranges and steps, on/off bias points, low and high drain biases, finite-difference half-steps and a threshold reference current (A) |
| `characterize` | A `Bias` with the scan settings, a list of gate voltages for the output curves and the gate voltage for the electrostatic calculation (`electrostatic_gate_v`) |

`scan` evaluates every combination of gate and drain voltage, plus four finite-difference points around the on-state gate voltage and high drain voltage. The on/off points and both transfer-curve drain voltages must lie on the scan grid. Results include terminal currents, gate charge, convergence status and residuals. Set `save_fields=True` to export field distributions at the on, off and high-drain-bias points.

`characterize` produces current–voltage curves, field distributions and device metrics. Both `scan` and `characterize` write CSV files to `output_dir` or create a temporary directory when it is omitted. Functions that support parallel execution use one worker by default. Pass `workers=N` to select the worker count.

## Command line and source builds

Run `nmos2d --help` for command syntax. For command-line simulations, use `--stdin-config` to read parameter names and values line by line from standard input. Use the Python field names and include only the selected gate work function or flat-band voltage.

To build from source, install a C++17 compiler and run `python -m pip install .` from the repository root.
