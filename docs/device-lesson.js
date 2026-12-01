'use strict';
const deviceLesson = (() => {
  const tex = String.raw;
  return {
    readout: [
      {
        lead: tr('取栅下靠近横向中点的同一个硅网格，中心在 x = 1.7125 μm、表面下方 0.625 nm。局部电势和浓度取自示例器件的 fields_off.csv、fields_on.csv，最后一列取自 metrics.csv 中整个漏极接触上的电流。', "Both rows sample the same silicon cell beneath the gate, centered at x = 1.7125 μm and 0.625 nm below the surface. The local potential and electron density come from fields_off.csv and fields_on.csv. The final column gives the current integrated over the entire drain contact, as recorded in metrics.csv."),
        table: [
          [tr('栅压（V）', "Gate voltage (V)"),tr('漏压（V）', "Drain voltage (V)"),tr('局部电势（V）', "Local potential (V)"),tr('电子浓度（m⁻³）', "Electron density (m⁻³)"),tr('漏极电流', "Drain current")],
          ['0.30','0.10','0.0831','1.35 × 10¹⁷','0.812 pA'],
          ['1.40','0.10','0.5612','4.58 × 10²⁴','12.7 μA']
        ],
        eqs: [
          tex`\frac{I_{\rm on}}{I_{\rm off}}
            \approx\frac{1.27049\times10^{-5}\,\mathrm A}{8.12177\times10^{-13}\,\mathrm A}
            \approx 1.56\times10^7.`
        ],
        notes: [tr('保持漏源电压为 0.10 V，栅源电压由 0.30 V 升至 1.40 V 时，漏极电流由 0.812 pA 增至 12.7 μA。将两个电流换算成安培，再以导通电流除以关态电流，得到无量纲开关比 1.56 × 10⁷。', "At a fixed drain–source voltage of 0.10 V, raising the gate–source voltage from 0.30 V to 1.40 V increases the drain current from 0.812 pA to 12.7 μA. Expressing both currents in amperes and dividing the on current by the off current gives an on/off ratio of 1.56 × 10⁷.")]
      },
      {
        lead:tr('本例采用恒流法提取阈值电压。固定漏源电压为 0.10 V，在转移曲线上选定参考电流，其对应的栅源电压即为本例的阈值电压。', "This example uses a constant-current threshold. On the transfer curve at a drain–source voltage of 0.10 V, the threshold is the gate–source voltage at which the drain current reaches the chosen reference."),
        eqs:[
          tex`I_*=(100\,\mathrm{nA})\frac{W}{L_g}
            =100\,\mathrm{nA}\times\frac{1.0}{1.5}=66.67\,\mathrm{nA}.`,
          tex`(V_1,I_1)=(0.60\,\mathrm V,19.32\,\mathrm{nA}),\qquad
               (V_2,I_2)=(0.65\,\mathrm V,89.60\,\mathrm{nA}).`,
          tex`\begin{aligned}
           \frac{V_{\rm th}-V_1}{V_2-V_1}
             &=\frac{\log_{10}(I_*/I_1)}{\log_{10}(I_2/I_1)},\\
           V_{\rm th}&\approx 0.60+0.05
                   \frac{\log_{10}(66.67/19.32)}{\log_{10}(89.60/19.32)}
                   \approx0.6404\ \mathrm V .
          \end{aligned}`,
          tex`\begin{aligned}
          SS &=\frac{V_G(I_*/10)-V_G(I_*/1000)}{2}
             \approx 68.16\,\mathrm{mV/dec},\\
          \mathrm{DIBL}&=\frac{V_{\rm th}(0.1\,\mathrm V)-V_{\rm th}(1.0\,\mathrm V)}
                     {1.0\,\mathrm V-0.1\,\mathrm V}
             \approx 5.94\,\mathrm{mV/V}.
          \end{aligned}`
        ],
        notes:[
          tr('I* 是本程序定义阈值时使用的目标电流。器件越宽，并排输送电子的通道越宽，所以电流判据按宽长比 W/Lg 缩放。分子分母的长度须用同一单位。', "The threshold criterion uses a target current I*. A wider channel carries more current, so this example scales the target by the width-to-length ratio W/Lg. Use the same length unit for both dimensions."),
          tr('栅源电压为 0.60 V 时，漏极电流低于参考值。升至 0.65 V 时，漏极电流已超过参考值。因此在这两个电压之间插值。', "The drain current is below the reference at a gate–source voltage of 0.60 V and above it at 0.65 V. These two points bracket the threshold."),
          tr('在相邻点之间，把电流的十进对数近似看成栅压的直线函数。直线上横向走过的比例等于纵向升高的比例，解出未知的横坐标就是阈值。', "Within this interval, approximate the base-ten logarithm of the current as linear in gate voltage. The fractional change in log current gives the same fraction of the gate-voltage interval, yielding the threshold voltage by interpolation."),
          tr('Vɢ(I) 表示在低漏压曲线上达到电流 I 所需的栅压。第一行两电流相差 100 倍，即两个十倍区间，除以 2 得到亚阈值摆幅 SS，表示电流增大十倍要增加多少栅压。第二行在高漏压曲线上按同一判据得到 0.6350 V。漏压升高会降低源端势垒，DIBL 用每伏漏压引起的阈值降低量来度量这个效应。', "Vɢ(I) is the gate voltage needed to reach current I on the low-drain-bias curve. The two currents in the first line span two decades, so dividing their gate-voltage difference by two gives the subthreshold swing SS in mV per decade. The same current criterion gives a threshold of 0.6350 V at high drain bias. Drain-induced barrier lowering (DIBL) measures the decrease in threshold voltage per volt of added drain bias as the source barrier falls.")
        ]
      },
      {
        lead:tr('取栅源电压 1.4 V、漏源电压 1.0 V 为小信号工作点。固定一个端电压，将另一个端电压分别提高和降低 0.005 V。对两个相邻工作点分别求稳态解，可由电流差或电荷差估算该工作点的斜率。', "Take the small-signal operating point at a gate–source voltage of 1.4 V and a drain–source voltage of 1.0 V. Hold one voltage fixed and perturb the other by ±0.005 V. Steady-state currents and charges at the two perturbed points give centered estimates of the local slopes."),
        eqs:[
          tex`\begin{aligned}
          g_m &=\left.\frac{\partial I_D}{\partial V_G}\right|_{V_D}
           \approx\frac{I_D(V_G+\delta,V_D)-I_D(V_G-\delta,V_D)}{2\delta},\\
          g_{ds}&=\left.\frac{\partial I_D}{\partial V_D}\right|_{V_G}
           \approx\frac{I_D(V_G,V_D+\delta)-I_D(V_G,V_D-\delta)}{2\delta},
          \qquad r_o=\frac{1}{g_{ds}} .
          \end{aligned}`,
          tex`\begin{aligned}
            Q_G&=W\sum_{f\in\Gamma_G} w_{Pf}(\psi_G-\psi_P),\\
            C_{gg}&=\left.\frac{\partial Q_G}{\partial V_G}\right|_{V_D}
                 \approx\frac{Q_G(V_G+\delta,V_D)-Q_G(V_G-\delta,V_D)}{2\delta}.
          \end{aligned}`,
          tex`g_m\approx136.9\,\mu\mathrm S,\qquad
          r_o\approx177.8\,\mathrm{k\Omega},\qquad C_{gg}\approx3.30\,\mathrm{fF}.`,
          tex`\frac{\mathrm d}{\mathrm d V_G}\ln\!\frac{I_D}{I_{\rm ref}}
                 =\frac{1}{I_D}\frac{\mathrm d I_D}{\mathrm d V_G}=\frac{g_m}{I_D},
          \qquad A_{v,0}=g_m r_o\approx24.34 .`
        ],
        notes:[
          tr('偏导数表示固定竖线下标所写的电压，只改变另一个电压。两个附近工作点的电流差除以电压差 2δ，就是曲线斜率的近似值。跨导 gₘ 衡量栅压对漏流的控制能力，输出电导 gds 衡量漏压对漏流的影响。电导单位是西门子（安培每伏），正输出电导的倒数给出小信号输出电阻。', "The subscript at the vertical bar identifies the voltage held fixed. Divide the current difference between the two perturbed operating points by their voltage separation, 2δ, to estimate the slope. Transconductance gₘ measures the drain-current response to gate voltage. Output conductance gds measures its response to drain voltage. Both are measured in siemens (A/V). The reciprocal of a positive output conductance gives the small-signal output resistance."),
          tr('Qɢ 是栅极电荷。由高斯定律，对栅极各面 f 指向氧化层的电位移通量求和即得自由电荷。Γɢ 是所有栅接触面的集合，P 是邻接的氧化层格心，w 是前面推导的接触面权重。乘以宽度 W 恢复三维面积。每增加一伏栅压引起的电荷变化量就是准静态栅电容，单位为法拉（库仑每伏）。', "Qɢ is the gate charge. Gauss’s law gives the free charge as the sum of electric displacement fluxes directed from the gate into the oxide. Γɢ denotes the gate contact faces, P the adjacent oxide cell center and w the contact-face weight. The device width W converts each edge length to area. The change in charge per volt of gate bias gives the quasi-static gate capacitance in farads (C/V)."),
          tr('例如在该工作点附近，栅压升高 1 mV、漏压固定，用跨导估算漏流将增加约 0.137 μA。', "At this operating point, a 1 mV increase in gate voltage at fixed drain bias increases the drain current by approximately 0.137 μA according to the local transconductance."),
          tr('固定漏压，取一个正的参考电流 Iref 使对数无量纲。按链式法则求导，得到单位直流电流提供的跨导。程序用低漏压转移曲线上相邻点的对数斜率估计 gₘ/Iᴅ。右式是高漏压工作点的本征电压增益幅值，直接用同一工作点的跨导乘输出电阻得到。', "At fixed drain voltage, a positive reference current Iref makes the logarithm dimensionless. The chain rule gives transconductance per unit DC current. The solver estimates gₘ/Iᴅ from adjacent points on the low-drain-bias transfer curve. The intrinsic voltage gain magnitude on the right uses transconductance and output resistance at the same high-drain-bias operating point.")
        ]
      }
    ]
  };
})();
