import csv
from datetime import datetime
from pathlib import Path

import nmos2d

WORKERS = 1


def paper_inputs():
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
    return device, mesh, bias


def main():
    root = Path(__file__).resolve().parent / "NMOS论文复现结果"
    folder = root / datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    device, mesh, bias = paper_inputs()
    print(f"正在计算 {mesh.nx}×{mesh.ny_si + mesh.ny_ox} 主网格……", flush=True)
    scan = nmos2d.scan(device, mesh=mesh, bias=bias, workers=WORKERS, save_fields=True, output_dir=folder)

    with scan.points_csv.open(newline="") as file:
        points = [row for row in csv.DictReader(file) if row["kind"] == "iv"]
    currents = {(round(float(r["Vgs_V"]), 12), round(float(r["Vds_V"]), 12)): float(r["Id_A"])
                for r in points if r["converged"] == "1"}
    lines = [f"主网格收敛 {len(currents)}/{len(points)} 个偏压点"]
    if scan.converged_points != scan.total_points:
        raise RuntimeError(f"部分工作点未收敛，详见 {scan.points_csv}")
    with (scan.points_csv.parent / "metrics.csv").open(newline="") as file:
        for row in csv.DictReader(file):
            if row["metric"] in ("Vth", "Ion", "Ioff", "Ion_over_Ioff"):
                unit = "" if row["unit"] == "1" else " " + row["unit"]
                value = f"{float(row['value']):.7g}{unit}" if row["status"] == "ok" else row["status"]
                lines.append(f"{row['metric']} = {value}")

    coarse = nmos2d.Mesh(nx=40, ny_si=40, ny_ox=5, surface_refinement_um=0.012)
    print(f"正在计算 {coarse.nx}×{coarse.ny_si + coarse.ny_ox} 粗网格……", flush=True)
    for vg, vd in [(0.30, 0.10), (0.65, 0.10), (1.40, 0.10), (1.40, 1.00)]:
        point = nmos2d.solve(device, mesh=coarse, vgs_v=vg, vds_v=vd)
        fine_id = currents.get((vg, vd), float("nan"))
        lines.append(f"Vgs={vg:.2f} V，Vds={vd:.2f} V：粗网格 {point.drain_current_a:.7g} A，主网格 {fine_id:.7g} A")

    summary = "\n".join(lines)
    (folder / "结果.txt").write_text(summary + "\n", encoding="utf-8-sig")
    print(summary, folder, sep="\n")


if __name__ == "__main__":
    main()
