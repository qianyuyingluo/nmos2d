(() => {
  const root = document.getElementById("parameter-reference");
  if (!root) return;

  const sections = [
    {
      title: tr("器件几何与掺杂", "Device geometry and doping"), api: "Device",
      rows: [
        ["gate_length_um", "µm", tr("栅极沿源漏方向的长度。", "Gate length along the source–drain axis.")],
        ["width_um", "µm", tr("垂直剖面的沟道宽度，用于计算总端口电流和总栅电荷。", "Channel width perpendicular to the cross-section. It scales total terminal currents and gate charge.")],
        ["oxide_thickness_nm", "nm", tr("栅极与硅表面之间的氧化层厚度。", "Gate oxide thickness between the gate and the silicon surface.")],
        ["silicon_depth_um", "µm", tr("硅表面至底部衬底接触的深度。", "Depth between the silicon surface and the substrate contact.")],
        ["source_length_um", "µm", tr("源区沿剖面水平方向的长度。", "Lateral extent of the source region.")],
        ["drain_length_um", "µm", tr("漏区沿剖面水平方向的长度。", "Lateral extent of the drain region.")],
        ["source_junction_depth_um", "µm", tr("源区底部相对硅表面的结深。", "Source junction depth below the silicon surface.")],
        ["drain_junction_depth_um", "µm", tr("漏区底部相对硅表面的结深。", "Drain junction depth below the silicon surface.")],
        ["substrate_doping_cm3", "cm⁻³", tr("p 型衬底的受主浓度，也计入源漏区的净掺杂。", "Acceptor concentration in the p-type substrate. The solver includes these acceptors in the net doping of the source and drain.")],
        ["source_doping_cm3", "cm⁻³", tr("源区施主浓度。", "Donor concentration in the source.")],
        ["drain_doping_cm3", "cm⁻³", tr("漏区施主浓度。", "Donor concentration in the drain.")],
      ],
      note: tr("尺寸和浓度均取正值。硅区总长等于源区长度、栅长和漏区长度之和。两侧结深须小于硅区深度，源漏施主浓度须分别大于衬底受主浓度。", "Use positive dimensions and concentrations. The total silicon length is the sum of the source, gate and drain lengths. Both junctions must be shallower than the silicon depth. The donor concentration in each must exceed the substrate acceptor concentration."),
    },
    {
      title: tr("材料与栅极", "Materials and gate"), api: "Device",
      rows: [
        ["silicon_permittivity", tr("无量纲", "dimensionless"), tr("硅的相对介电常数，用于硅区的泊松方程。", "Relative permittivity of silicon in Poisson’s equation.")],
        ["oxide_permittivity", tr("无量纲", "dimensionless"), tr("栅氧的相对介电常数，用于氧化层电场和栅电荷计算。", "Relative permittivity of the gate oxide, used to compute the oxide electric field and gate charge.")],
        ["intrinsic_density_cm3", "cm⁻³", tr("给定温度下硅的本征载流子浓度。", "Intrinsic carrier concentration of silicon at the specified temperature.")],
        ["electron_mobility_cm2_vs", "cm²/(V·s)", tr("电子迁移率，决定电子漂移电流及扩散系数。", "Electron mobility. It sets the electron drift current for a given field and determines the electron diffusion coefficient.")],
        ["hole_mobility_cm2_vs", "cm²/(V·s)", tr("空穴迁移率，决定空穴漂移电流及扩散系数。", "Hole mobility. It sets the hole drift current for a given field and determines the hole diffusion coefficient.")],
        ["temperature_k", "K", tr("器件温度，决定热电压。", "Device temperature, used to calculate the thermal voltage.")],
        ["flat_band_v", "V", tr("直接指定平带电压，用于栅极电势边界。", "Flat-band voltage used directly in the gate boundary condition.")],
        ["gate_work_function_ev", "eV", tr("栅电极功函数，结合半导体功函数计算平带电压。", "Gate work function. The solver uses the difference between the gate and semiconductor work functions to calculate the flat-band voltage.")],
      ],
      note: tr("创建 Device 时写全 19 个字段。平带电压与栅功函数其中一项填数值，另一项填 None。介电常数、本征浓度、迁移率和温度均取正值。", "Supply all 19 Device fields. Set either the flat-band voltage or the gate work function to a number and the other to None. Permittivities, intrinsic carrier concentration, mobilities and temperature must be positive."),
    },
    {
      title: tr("网格", "Mesh"), api: "Mesh",
      rows: [
        ["nx", tr("格", "cells"), tr("整个剖面的横向网格列数。", "Number of horizontal mesh columns across the device.")],
        ["ny_si", tr("格", "cells"), tr("硅区纵向网格层数。", "Number of vertical mesh layers in silicon.")],
        ["ny_ox", tr("格", "cells"), tr("氧化层纵向网格层数。", "Number of vertical mesh layers in the oxide.")],
        ["surface_refinement_um", "µm", tr("硅侧表面加密深度 d。填 0 关闭加密，启用时在 d/8、d/3 和 d 处设置网格线。", "Refinement depth d below the silicon surface. A positive d adds mesh lines at d/8, d/3 and d. Set to 0 to disable refinement.")],
      ],
      note: tr("网格数取正整数，并须足以分隔各材料边界和掺杂结。加密深度应小于硅区深度。", "Use positive integer cell counts large enough to resolve each material boundary and doping junction. The refinement depth must be smaller than the silicon depth."),
    },
    {
      title: tr("扫描与指标提取", "Bias sweeps and metric extraction"), api: "ScanBias · Bias",
      rows: [
        ["off_vgs_v", "V", tr("提取关断电流 Ioff 时的栅源电压。", "Gate–source voltage for measuring the off-state current Ioff.")],
        ["off_vds_v", "V", tr("提取 Ioff 时的漏源电压。", "Drain–source voltage for measuring Ioff.")],
        ["on_vgs_v", "V", tr("提取导通电流 Ion 时的栅源电压，也作为小信号差分的中心栅压。", "Gate–source voltage for measuring the on-state current Ion. It also sets the gate bias for small-signal extraction.")],
        ["on_vds_v", "V", tr("提取 Ion 时的漏源电压。", "Drain–source voltage for measuring Ion.")],
        ["vds_start_v", "V", tr("输出特性或二维扫描的起始漏源电压。", "Initial drain–source voltage for output curves or a two-dimensional bias sweep.")],
        ["vds_stop_v", "V", tr("漏源电压扫描的终点，包含在结果中。", "Final drain–source voltage, included in the sweep.")],
        ["vds_step_v", "V", tr("相邻漏压采样点的步长。", "Voltage step for the drain sweep.")],
        ["vgs_start_v", "V", tr("转移特性或二维扫描的起始栅源电压。", "Initial gate–source voltage for transfer curves or a two-dimensional bias sweep.")],
        ["vgs_stop_v", "V", tr("栅源电压扫描的终点，包含在结果中。", "Final gate–source voltage, included in the sweep.")],
        ["vgs_step_v", "V", tr("相邻栅压采样点的步长。", "Voltage step for the gate sweep.")],
        ["transfer_vds_v", "V", tr("低漏压转移曲线的固定漏压，用于提取阈值电压和亚阈值摆幅。", "Fixed drain bias for the low-bias transfer curve. This curve gives the threshold voltage and subthreshold swing.")],
        ["high_vds_v", "V", tr("高漏压转移曲线及小信号工作点的漏压，用于提取高漏压阈值和 DIBL。", "Drain bias for the high-bias transfer curve and the small-signal operating point. The curve gives the high-bias threshold voltage used to calculate DIBL.")],
        ["difference_step_v", "V", tr("分别向栅压和漏压施加的正、负扰动幅度，用于计算跨导、输出电阻和栅电容。", "Voltage increment applied on either side of the gate or drain bias for centered differences. It is used to extract transconductance, output resistance and gate capacitance.")],
        ["threshold_current_a", "A", tr("恒流法提取阈值电压的漏电流，其 0.001 倍和 0.1 倍界定亚阈值摆幅的取样区间。", "Reference drain current for constant-current threshold extraction. The subthreshold swing is measured between 0.001 and 0.1 times this current.")],
      ],
      note: tr("起点 ≤ 终点，扫描步长和阈值电流取正值。高漏压须大于低漏压和差分半步长，后二者均为正值。scan 要求开关态偏压及高、低漏压落在扫描网格上。", "Each sweep starts at or below its end voltage. Use positive sweep steps and threshold current. The low drain bias and difference increment must both be positive and below the high drain bias. For scan, the on and off biases and both transfer-curve drain biases must lie on the sweep grid."),
    },
    {
      title: tr("表征附加偏压", "Additional characterization biases"), api: "Bias",
      rows: [
        ["electrostatic_gate_v", "V", tr("零体电荷泊松计算的栅极电压，其余接触取 0 V。", "Gate voltage for the zero-space-charge Poisson solution. All other contacts are at 0 V.")],
        ["gate_voltages_v", tr("V 序列", "sequence (V)"), tr("计算输出特性时的固定栅压，每个值对应一条漏压扫描曲线。至少填写一个值。", "Fixed gate biases for the output curves. Supply at least one value. Each produces a drain-voltage sweep.")],
      ],
      note: tr("characterize 使用 Bias，包含 ScanBias 的全部 14 项及以上两项。output 可直接传入 gate_voltages_v。", "For characterize, pass a Bias with all 14 ScanBias fields plus these two. For output, pass gate_voltages_v directly."),
    },
    {
      title: tr("函数入参和运行选项", "Function arguments and runtime options"), api: "Python",
      rows: [
        ["device", "Device", tr("五个计算函数共用的器件配置。", "Device configuration passed to all five simulation functions.")],
        ["mesh", "Mesh", tr("五个计算函数共用的网格配置。", "Mesh configuration passed to all five simulation functions.")],
        ["bias", tr("配置对象", "config object"), tr("scan 使用 ScanBias，characterize 使用 Bias。", "Pass a ScanBias to scan or a Bias to characterize.")],
        ["vgs_v", "V", tr("solve 单工作点的栅源电压。", "Gate–source voltage for a single operating point in solve.")],
        ["vds_v", "V", tr("solve 的工作点漏源电压，或 transfer 扫栅压时固定的漏源电压。", "Drain–source voltage for a single point in solve or the fixed drain bias for a gate sweep in transfer.")],
        ["workers", tr("正整数", "positive integer"), tr("output、scan、characterize 的并发线程上限。默认 1，即串行。填大于 1 的整数启用并行，硬件线程数已知时以其为上限。", "Maximum number of concurrent threads for output, scan and characterize. The default is 1. Set a higher integer to enable parallel execution. The solver caps it at the hardware thread count when available.")],
        ["save_fields", tr("布尔值", "bool"), tr("默认 False。设为 True 时，solve 在结果中返回逐单元场值，scan 将关断、导通及高漏压工作点的场分布写入 CSV。", "Defaults to False. With True, solve returns per-cell field data and scan writes field data for the off-state, on-state and high-drain-bias operating points to CSV.")],
        ["output_dir", tr("路径", "path"), tr("scan 和 characterize 的运行目录，结果写入其下的 output 子目录。省略或传 None 自动创建临时目录。指定目录时，其 output 子目录须尚未创建。", "Run directory for scan and characterize. Both write results to a new output subdirectory. Omit this argument or pass None to create a temporary run directory.")],
      ],
    },
    {
      title: tr("命令行选项", "Command-line options"), api: "nmos2d",
      rows: [
        ["--stdin-config", tr("必填", "required"), tr("从标准输入逐行读取参数名和值。gate_voltages_v 的各个电压用空格分隔。平带电压与栅功函数仅写选用的一项。", "Read one parameter name and its value per line from standard input. Separate values for gate_voltages_v with spaces. Supply either flat_band_v or gate_work_function_ev.")],
        ["--point", "solve", tr("求一个直流偏压点。配置中用 on_vgs_v 和 on_vds_v 指定该点。", "Solve at the DC bias specified by on_vgs_v and on_vds_v.")],
        ["--transfer", "transfer", tr("用 transfer_vds_v 固定漏压并扫描栅压。", "Sweep the gate voltage with the drain bias held at transfer_vds_v.")],
        ["--output-curve", "output", tr("逐个取 gate_voltages_v 中的栅压并扫描漏压。", "Sweep the drain voltage once for each entry in gate_voltages_v.")],
        ["--pilot", "scan", tr("扫描栅漏偏压网格并计算中心差分点，记录每个点的收敛状态。", "Sweep the gate and drain bias grid, solve the centered-difference points and record convergence for each point.")],
        ["--fields", tr("场分布", "field data"), tr("配合 --point 或 --pilot 输出逐单元场值。", "Write per-cell field data with --point or --pilot.")],
        ["--workers N", tr("正整数", "positive integer"), tr("指定并发线程上限。", "Set the maximum number of concurrent threads.")],
        ["--serial", tr("单线程", "serial"), tr("显式使用一个线程，与 --workers 1 等价。", "Use one thread, equivalent to --workers 1.")],
        ["--help", tr("帮助", "help"), tr("显示命令格式。", "Display command-line usage.")],
      ],
      note: tr("每次选一种计算模式。省略模式开关时执行完整表征，对应 characterize。结果写入工作目录下的 output。", "Select one calculation mode per run. Omitting the mode runs a full characterization, equivalent to characterize. The solver writes results to the output subdirectory of the working directory."),
    },
  ];

  for (const { title, api, rows, note } of sections) {
    const panel = document.createElement("details");
    const summary = document.createElement("summary");
    const heading = document.createElement("span");
    heading.textContent = title;
    const apiName = document.createElement("code");
    apiName.textContent = api;
    summary.append(heading, apiName);
    const list = document.createElement("dl");
    for (const [name, unit, usage] of rows) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const param = document.createElement("code");
      param.textContent = name;
      term.append(param);
      const definition = document.createElement("dd");
      const measure = document.createElement("span");
      measure.className = "param-unit";
      measure.textContent = unit;
      const meaning = document.createElement("span");
      meaning.textContent = usage;
      definition.append(measure, meaning);
      row.append(term, definition);
      list.append(row);
    }
    panel.append(summary, list);
    if (note) {
      const p = document.createElement("p");
      p.textContent = note;
      panel.append(p);
    }
    root.append(panel);
  }
})();
