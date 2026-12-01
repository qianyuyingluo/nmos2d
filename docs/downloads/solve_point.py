import nmos2d

device = nmos2d.Device(
    gate_length_um=1.5, width_um=1.0,
    oxide_thickness_nm=10.0, silicon_depth_um=1.0,
    source_length_um=1.0, drain_length_um=1.0,
    source_junction_depth_um=0.2, drain_junction_depth_um=0.2,
    substrate_doping_cm3=1e16, source_doping_cm3=1e18, drain_doping_cm3=1e18,
    silicon_permittivity=11.7, oxide_permittivity=3.9,
    intrinsic_density_cm3=1e10, temperature_k=300,
    electron_mobility_cm2_vs=1000, hole_mobility_cm2_vs=450,
    flat_band_v=-0.25, gate_work_function_ev=None,
)
mesh = nmos2d.Mesh(nx=48, ny_si=48, ny_ox=6, surface_refinement_um=0.010)
point = nmos2d.solve(device, mesh=mesh, vgs_v=1.4, vds_v=0.1)
print(f"Id = {point.drain_current_a * 1e6:.4f} uA")
