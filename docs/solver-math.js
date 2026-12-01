window.solverMath = [
  {
    title: tr("欧姆接触", "Ohmic contacts"),
    eqs: [
      String.raw`V_{GS}=V_G-V_S,\quad V_{DS}=V_D-V_S,\quad V_S=V_B=0`,
      String.raw`c\in\{S,D,B\},\qquad \psi_{n,c}=\psi_{p,c}=V_c,\qquad C_c=N_{D,c}-N_{A,c}`,
      String.raw`t=\frac{\psi_c-V_c}{V_T},\qquad n_c=n_{\rm i}e^t,\qquad p_c=n_{\rm i}e^{-t}`,
      String.raw`\begin{aligned}
0=\rho_c/q&=p_c-n_c+C_c\\
n_c-p_c&=C_c\\
n_{\rm i}(e^t-e^{-t})&=C_c .
\end{aligned}`,
      String.raw`\sinh t=\frac{e^t-e^{-t}}2=\frac{C_c}{2n_{\rm i}},\qquad
\boxed{\psi_c=V_c+V_T\operatorname{arsinh}\!\left(\frac{C_c}{2n_{\rm i}}\right)}`,
      String.raw`\begin{aligned}
\psi_S(0)&=0.025852\operatorname{arsinh}\!\left(\frac{10^{18}-10^{16}}{2\times10^{10}}\right)\mathrm V\approx+0.476\,\mathrm V,\\
\psi_B(0)&=0.025852\operatorname{arsinh}\!\left(\frac{-10^{16}}{2\times10^{10}}\right)\mathrm V\approx-0.357\,\mathrm V .
\end{aligned}`
    ],
    notes: [
      tr("端电压以下标指明参考端。下标 G、D、S、B 分别代表栅、漏、源、衬底。本例把源极定为零伏并与衬底相连，因此外部只需给出栅压和漏压。", "The second voltage subscript identifies the reference terminal. G, D, S and B denote the gate, drain, source and body. The source is grounded and tied to the body, so the external biases are the gate and drain voltages."),
      tr("源、漏和衬底按理想欧姆接触处理。金属能补给、吸收载流子，两种准费米势在接触处都跟随端电压。C 是该处电离施主浓度减去电离受主浓度。接触附近的掺杂决定了硅内静电势相对端电压还有多少偏移。", "The source, drain and body are ideal ohmic contacts. Each contact supplies or absorbs carriers and sets both quasi-Fermi potentials to its terminal voltage. The net ionized doping C is the donor concentration minus the acceptor concentration. It determines the offset between the electrostatic potential in silicon and the terminal voltage."),
      tr("把接触准费米势代入前面的玻尔兹曼浓度式。t 用热电压为单位表示待求的势差。增大 t 会增加电子浓度，同时降低空穴浓度。", "Substitute the contact quasi-Fermi potentials into the Boltzmann expressions. The unknown potential difference, expressed in units of the thermal voltage, is t. Raising t increases the electron density and reduces the hole density."),
      tr("在理想接触面施加局部电中性。第一行的正电荷来自空穴和净电离杂质，电子带负电。移项后代入上一式，把四种电荷的平衡化为一个关于 t 的方程。", "Impose local charge neutrality at the contact. Holes and ionized donors carry positive charge, while electrons and ionized acceptors carry negative charge. Substituting the carrier densities gives one equation for t."),
      tr("双曲正弦是两个指数之差的一半。对等式两边取它的反函数 arsinh 即得 t，再乘热电压、加端电压，得到接触处的静电势。", "The difference between the two exponentials is twice the hyperbolic sine. Apply its inverse, arsinh, to obtain t. Multiply by the thermal voltage and add the terminal voltage to recover the contact potential."),
      tr("在 300 K，把浓度全部用每立方厘米表示，分子、分母的单位约掉。源区还有原有的衬底受主，所以净施主浓度要作差。源极和衬底的外加电压同为零，两处硅内仍有约 0.833 V 的内建电势差。", "At 300 K, using cm⁻³ for all concentrations makes their ratio dimensionless. Subtract the background acceptors when calculating the net source doping. Although both terminals are grounded, the silicon potentials at the source and body differ by approximately 0.833 V.")
    ]
  },
  {
    title: tr("栅极与绝缘面", "Gate and insulating boundaries"),
    eqs: [
      String.raw`\psi_G-\psi_{B,\mathrm{eq}}=V_{GS}-V_{FB},\qquad
\psi_G=\psi_{B,\mathrm{eq}}+V_{GS}+0.25\,\mathrm V`,
      String.raw`w_{Pc}=\frac{\varepsilon_P L_f}{d_{Pc}},\qquad
d_{Pc}=\frac{\text{${tr("格子沿法向的宽度", "cell width along the face normal")}}}{2},\qquad
\mathcal F_{Pc}=w_{Pc}(\psi_P-\psi_c)`,
      String.raw`\begin{aligned}
\text{${tr("硅氧界面", "silicon–oxide interface")}}&\quad \mathbf J_n\cdot\hat{\boldsymbol\nu}
=\mathbf J_p\cdot\hat{\boldsymbol\nu}=0,\\
\text{${tr("无电极的外边界", "external insulating boundary")}}&\quad\mathbf D\cdot\hat{\boldsymbol\nu}=0 .
\end{aligned}`
    ],
    notes: [
      tr("栅金属与硅的功函数差会移动电压零点。平带电压是使理想均匀衬底表面能带变平所需的栅压。以平衡衬底电势作参考，代码给栅氧顶部指定静电势，扣去给定的平带电压 −0.25 V。例如栅压等于平带电压时，栅边界与平衡衬底的静电势相等。", "The work-function difference between the gate and silicon shifts the voltage reference. The flat-band voltage is the gate voltage that flattens the surface bands of an ideal uniformly doped substrate. The solver sets the potential at the top of the oxide relative to the equilibrium body potential, using a flat-band voltage of −0.25 V in this example. At that gate bias, the two potentials are equal."),
      tr("对接触面也要算电位移通量。P 是材料一侧的格心，c 是电极面。两者相距半格。将电势差除以这段距离近似法向电场，再乘介电常数和公共边长，得到每单位器件宽度的向外电位移通量。栅用栅的电势，源、漏、衬底用各自的接触电势。", "At a contact, the distance between the cell center P and the electrode face c is half the cell width along the face normal. The potential drop divided by this distance approximates the outward normal field. Multiplying by permittivity and face length gives the outward electric displacement flux per unit device width. Each terminal uses its own contact potential."),
      tr("单位法向量垂直于边界。点积只留下穿过边界的分量。硅氧界面允许电场穿过，理想氧化层阻止电子和空穴穿过。无电极的外边界按零法向电位移处理，硅的这些边也无载流子电流。这样栅能隔着氧化层改变沟道里的电荷。", "The dot product with the unit normal selects the component crossing the boundary. The electric field extends across the silicon–oxide interface, while the ideal oxide blocks electron and hole currents. External insulating faces have zero normal electric displacement and, on silicon faces, zero normal carrier current. The gate controls the channel charge through the oxide.")
    ]
  },
  {
    title: tr("把守恒式写成残差", "Residuals of the conservation equations"),
    eqs: [
      String.raw`u_P=\psi_P/V_T,\quad u_{n,P}=\psi_{n,P}/V_T,\quad u_{p,P}=\psi_{p,P}/V_T`,
      String.raw`\begin{aligned}
a_P&=\frac{qA_P}{V_T},\\
r_{\psi,P}&=\sum_j w_{Pj}(u_P-u_j)-a_P(p_P-n_P+C_P).
\end{aligned}`,
      String.raw`S_{\psi,P}=\sum_j w_{Pj}+a_P(2n_{\rm i}+|C_P|),\qquad
R_{\psi,P}=\frac{r_{\psi,P}}{S_{\psi,P}}`,
      String.raw`\begin{aligned}
F_{n,Pj}&=J_{n,Pj}L_{Pj}/q,&g_{n,Pj}&=D_n L_{Pj}/d_{Pj},\\
F_{p,Pj}&=J_{p,Pj}L_{Pj}/q,&g_{p,Pj}&=D_p L_{Pj}/d_{Pj}.
\end{aligned}`,
      String.raw`\begin{aligned}
s_{n,Pj}&=g_{n,Pj}\max\{n_jB(\Delta u),\,n_P B(-\Delta u)\},\\
s_{p,Pj}&=g_{p,Pj}\max\{p_P B(\Delta u),\,p_j B(-\Delta u)\},\\
R_{n,P}&=\frac{\sum_j F_{n,Pj}}{\sum_j s_{n,Pj}},\qquad
R_{p,P}=\frac{\sum_j F_{p,Pj}}{\sum_j s_{p,Pj}} .
\end{aligned}`,
      String.raw`\boxed{R_{\psi,P}=0,\qquad R_{n,P}=0,\qquad R_{p,P}=0}`
    ],
    notes: [
      tr("每个硅格的未知数是静电势和两种准费米势。三者分别除以热电压，得到无量纲变量。给定这三个势的试算值，代入载流子统计关系即可得到该格的电子和空穴浓度。", "Each silicon cell has three unknowns: the electrostatic potential and the electron and hole quasi-Fermi potentials. Division by the thermal voltage makes them dimensionless. The carrier statistics give the electron and hole densities for any trial values of the three potentials."),
      tr("残差就是把等号右边移到左边后剩下的数。将有限体积泊松方程两侧除以热电压，得到上式。第一项是各边的电位移通量之和除以热电压，第二项是格内电荷每单位宽度除以热电压。两项相等时，该格满足高斯定律。", "Dividing the finite-volume Poisson equation by the thermal voltage and moving all terms to the left gives the residual. The first term represents the net outward electric displacement flux and the second the cell charge, both per unit device width and scaled by the thermal voltage. Equality enforces Gauss’s law in the cell."),
      tr("原始残差的尺度随网格尺寸和掺杂浓度而变化。程序以边权重之和加上一个代表性的电荷尺度作正分母。除法保留零点，同时得到无量纲残差。绝对值保证 p 型和 n 型区都用正尺度。", "The raw residual varies with cell size and doping. A positive normalization factor combines the sum of face weights with a characteristic charge term. The resulting residual is dimensionless and has the same zero. Taking the absolute value of the net doping gives a positive scale in both p-type and n-type regions."),
      tr("用上一章的边电流密度乘边长，再除以正的元电荷 q，得到程序相加的边量 F。它沿用常规电流的正负号。g 将扩散系数和几何尺寸合并，L 是公共边长，d 是两采样点间距。只在硅与硅或硅与欧姆接触之间累加。", "Multiply the face current density by the face length and divide by the positive elementary charge q to obtain F, retaining the conventional-current sign. The factor g combines the diffusion coefficient, face length L and distance d between sampling points. The sum runs over silicon–silicon and silicon–ohmic-contact faces."),
      tr("每条边的电流都由两个正项相减得到。把较大的一项乘 g，便得到这条边的电流尺度 s。B 是前面的伯努利函数，Δu 是邻格减本格的无量纲电势差。分子按向外为正把各导电边相加，分母将它化为相对量。某一种载流子的残差为零，就表示它的总流入等于总流出。", "Each face current is a difference of two positive terms. Multiplying the larger term by g sets the scale s for that face. B is the Bernoulli function and Δu is the neighbor potential minus the cell potential in thermal-voltage units. Summing the signed outward contributions and normalizing gives a relative residual. A zero sum means that inflow equals outflow for that carrier."),
      tr("三个等式必须同时成立。改变电势会改变浓度和电流。改变准费米势又会改变空间电荷。把同一组三个势反复代回这三条方程，直到它们相容，这就是自洽求解。", "The three equations must hold together. The electrostatic potential changes carrier densities and currents, and the quasi-Fermi potentials in turn change the space charge. A self-consistent solution satisfies all three equations with the same potentials.")
    ]
  },
  {
    title: tr("牛顿修正与停止条件", "Newton updates and stopping criteria"),
    eqs: [
      String.raw`\begin{aligned}
U_P&=(u_P,u_{n,P},u_{p,P})^{\mathsf T},\qquad U=(U_1^{\mathsf T},\ldots,U_N^{\mathsf T})^{\mathsf T},\\
R_P&=\begin{cases}
(R_{\psi,P},R_{n,P},R_{p,P})^{\mathsf T} & P\in \mathrm{Si},\\
(R_{\psi,P},u_{n,P},u_{p,P})^{\mathsf T} & P\in \mathrm{SiO_2},\\
U_P & \text{${tr("器件以外", "outside the device")}}.
\end{cases}
\end{aligned}`,
      String.raw`r(x+\delta x)\approx r(x)+r'(x)\delta x,\qquad
\delta x=-\frac{r(x)}{r'(x)}\quad(r'(x)\ne 0)`,
      String.raw`\begin{aligned}
H_{ab}&=\frac{\partial R_a}{\partial U_b}
 \approx\frac{R_a(U+h e_b)-R_a(U-h e_b)}{2h},\qquad h=10^{-4},\\
R(U+\delta U)&\approx R(U)+H\delta U,\qquad
\boxed{H\delta U=-R(U)} .
\end{aligned}`,
      String.raw`\operatorname{color}(i,j)=(i+2j)\bmod 5`,
      String.raw`\begin{aligned}
\eta_k&=\max_a|R_a(U^{(k)})|,\\
U^{(k+1)}&=U^{(k)}+\alpha\,\delta U,\qquad
\alpha=1,\tfrac12,\tfrac14,\ldots,\tfrac1{4096}.
\end{aligned}`,
      String.raw`\begin{aligned}
\eta_k&<2\times10^{-14} &&\text{${tr("常规收敛", "normal convergence")}},\\
\eta_k&<2\times10^{-13} &&\text{${tr("减步仍无下降，或已迭代 65 次时接受", "accept after stalled backtracking or 65 iterations")}}.
\end{aligned}`
    ],
    notes: [
      tr("把网格的 N 个小格依次编号，每格排三个数，组成一列未知数 U。符号 T 表示转置，这里用来把横排的数写成列。硅格有三条物理方程。氧化层只解电势，另外两个位置固定为零。器件外的空格三个位置均固定为零，便于统一编号。", "Stack the three unknowns in each of the N cells into a column vector U. The superscript T denotes a transpose. Silicon cells contribute three physical equations. Oxide cells solve only for the electrostatic potential and fix the other two entries at zero. Cells outside the device fix all three entries at zero, allowing uniform indexing."),
      tr("先看只有一个未知数的情形。r 是当前猜测 x 的误差函数。在附近用切线代替曲线，斜率就是导数。令切线在新位置的值等于零，就得到应往哪个方向、移动多少的第一次估计。这一步用的是一阶泰勒展开。", "For a scalar unknown x, approximate the residual r near the current guess by its tangent. Setting this first-order Taylor approximation to zero gives the direction and size of the Newton update."),
      tr("把切线法推广到全部格点。下标 a 指第几条方程，b 指第几个未知数。只把第 b 个量加、减一个小量 h（方向由单位向量 e 指定），两次残差的差除以 2h，得到这一项的斜率。所有斜率组成雅可比矩阵 H。令线性预测的残差为零，解出整列修正量。", "For the full system, a indexes the residual equation and b the unknown. Perturb only unknown b by ±h along the unit vector e and divide the residual difference by 2h. This estimates one derivative of the Jacobian H. Setting the linearized residual to zero gives a linear system for the full update."),
      tr("实际组装矩阵时，程序按横向列号 i 和纵向行号 j 给格子分五组，mod 5 是除以 5 取余。每条残差只依赖本格和四个相邻格的未知量，这五格的余数互异。同时扰动同一组格子的同一种未知量，每条残差只会受到其中一格的扰动。按行编号使非零项集中在矩阵主对角线附近，程序在这条带内用高斯消元和回代求修正量。", "The solver assigns each cell a color using its column i and row j. A cell and its four neighbors have distinct residues modulo five. Perturbing the same unknown in all cells of one color therefore affects each residual through at most one perturbed cell. Row-wise numbering keeps nonzero entries near the diagonal. Banded Gaussian elimination and back substitution give the update."),
      tr("上标 k 是修正次数。程序取所有归一化残差中最大的绝对值作为整体误差指标。从 α = 1 开始试算，若最大残差严格下降，就接受该步。否则将 α 减半后重试，最小试探值为 1/4096。这称为阻尼牛顿法。", "At iteration k, the error measure is the largest absolute normalized residual. The solver first tries the full Newton step, α = 1. It accepts a step that strictly reduces this maximum, otherwise it halves α, down to 1/4096."),
      tr("常规判据要求所有离散方程的归一化残差都足够小。当残差在逐次减半步长后停滞，或迭代达到 65 次时，程序按第二行的容限判定该偏压步是否收敛。", "The usual convergence test requires every normalized residual to meet the first tolerance. If step halving yields no further decrease, or the iteration count reaches 65, the solver applies the second tolerance to accept or reject the bias step.")
    ]
  },
  {
    title: tr("由平衡态走向偏压", "Bias continuation"),
    eqs: [
      String.raw`V_{GS}=V_{DS}=0,\qquad
u_P^{(0)}=\operatorname{arsinh}\!\frac{C_P}{2n_{\rm i}},\qquad
u_{n,P}^{(0)}=u_{p,P}^{(0)}=0`,
      String.raw`b_0=(V_{GS,0},V_{DS,0}),\quad b_1=(V_{GS,1},V_{DS,1}),\quad
b(t)=b_0+t(b_1-b_0),\quad 0\le t\le1`,
      String.raw`\begin{aligned}
M&=\max(|V_{GS,1}-V_{GS,0}|,\ |V_{DS,1}-V_{DS,0}|),\\
s_{\max}&=\min(1,\,0.05\,\mathrm V/M)\quad(M>0),\\
t'&=\min(1,t+s),\qquad s_{\rm initial}=s_{\max}.
\end{aligned}`,
      String.raw`(t,s)\leftarrow\begin{cases}
(t',\min(2s,s_{\max})), & \text{${tr("收敛", "step converged")}},\\
(t,s/2), & \text{${tr("失败", "step failed")}}.
\end{cases}`
    ],
    notes: [
      tr("首次计算从热平衡开始。先把接触的局部电中性公式用在每个硅格，给静电势一个初猜，再取统一的平衡准费米势为零。靠近结和表面的格子会有空间电荷，所以还要联立求解，才能得到真正的平衡势垒和载流子分布。氧化层初始电势取零。", "The first solve starts at thermal equilibrium. Local charge neutrality gives an initial potential in each silicon cell, and both equilibrium quasi-Fermi potentials are set to zero. The coupled solution accounts for space charge near junctions and surfaces to give the equilibrium barriers and carrier distributions. The initial oxide potential is zero."),
      tr("b 是一对栅、漏偏压。把已有解的电压叫起点，目标电压叫终点，沿两点间的直线逐步改变电压。t 是走完这段电压路程的比例。每一步都重新求一个直流稳态。", "The vector b contains the gate and drain biases. The solver advances along a straight line between a previously solved bias and the target bias. The fraction t locates each intermediate bias, where a new DC steady state is computed."),
      tr("找出变化较大的那个端电压，其总变化为 M。这样选择比例步长 s，任一端单步变化最多 0.05 V。例如只将漏压从 0 提高到 0.10 V，若各步均收敛，则依次求解 0.05 V 和 0.10 V 两个工作点。两端都无变化时直接使用已有解。", "M is the larger of the two absolute terminal-voltage changes. The fractional step limits each terminal to 0.05 V per step. For example, a drain ramp from 0 to 0.10 V passes through 0.05 V before reaching 0.10 V when both steps converge. If both biases stay fixed, the solver reuses the existing solution."),
      tr("每次从最后一个成功点的解起步。成功就保存解并前进，必要时逐步恢复较大的电压步长。失败就退回上一个解，用一半的步长重试。若缩小后对应的最大端电压变化已低于 10 微伏，程序报出未收敛。达到目标偏压后才从该解提取端电流。", "Start each step from the last converged solution. A successful step advances the bias and allows the step size to grow. If a step fails, retry from the previous solution with half the step. The solver reports nonconvergence when the reduced maximum terminal-voltage increment falls below 10 μV. Terminal currents are extracted at the target bias.")
    ]
  },
  {
    title: tr("端电流的面积积分", "Integrating terminal current"),
    eqs: [
      String.raw`\begin{aligned}
        E_{P,f}&=\frac{w_{Pf}(\psi_P-\psi_j)}{\varepsilon_P L_f},
        &J_{P,f}&=\frac{q(F_{n,f}+F_{p,f})}{L_f},\\
        E_x&=(E_{P,E}-E_{P,W})/2,&E_y&=(E_{P,S}-E_{P,N})/2,\\
        J_x&=(J_{P,E}-J_{P,W})/2,&J_y&=(J_{P,S}-J_{P,N})/2 .
      \end{aligned}`,
      String.raw`J_{\perp,f}=(\mathbf J_n+\mathbf J_p)\cdot\hat{\boldsymbol\nu}_f,\qquad
\Delta A_f=W L_f`,
      String.raw`\begin{aligned}
I_D&=-\int_{\Gamma_D}(\mathbf J_n+\mathbf J_p)\cdot\hat{\boldsymbol\nu}\,\mathrm dA\\
&\approx-W\sum_{f\in\Gamma_D}J_{\perp,f}L_f\\
&=-qW\sum_{f\in\Gamma_D}(F_{n,f}+F_{p,f}).
\end{aligned}`,
      String.raw`[J_{\perp,f}]=\mathrm{A/m^2},\quad [W L_f]=\mathrm{m^2},\quad[I_D]=\mathrm A,\qquad
I_D+I_S+I_B=0`,
      String.raw`\begin{aligned}
\text{${tr("输出特性", "output characteristics")}}&\quad V_{GS}\in\{0.8,1.0,1.2,1.4\}\,\mathrm V,\quad
 V_{DS}=0,0.1,\ldots,1.0\,\mathrm V,\\
\text{${tr("转移特性", "transfer characteristics")}}&\quad V_{DS}\in\{0.1,1.0\}\,\mathrm V,\quad
 V_{GS}=0.30,0.35,\ldots,1.40\,\mathrm V.
\end{aligned}`
    ],
    notes: [
      tr("收敛后，每个格心的三个势给出静电势和两种载流子浓度。要画场分布，先把每条边的电位移通量除以边长和介电常数，得到本格一侧向外的电场分量。类似地，将边电流除以面积得到电流密度。东和西的外法向相反，因此用东边分量减去西边分量再除以二，就近似得到格心沿正 x 的分量。正 y 向下，所以纵向取南减北。程序把这些量写入各工作点的场分布文件。", "After convergence, the three cell potentials determine the electrostatic potential and the two carrier densities. Dividing each face displacement flux by its length and the cell permittivity gives the outward normal field on the cell side. Current divided by area gives current density. East and west faces have opposite normals, so half their difference approximates the x component at the cell center. Positive y points downward, giving half the south-minus-north difference for the y component. These fields are saved for each requested operating point."),
      tr("f 是漏极接触上的一条边，单位法向量由硅指向电极。先把电子和空穴的常规电流密度相加，再取穿过边的分量。接触边的长度 L 乘以垂直剖面的器件宽度 W，得到该接触面的面积。", "The face f lies on the drain contact, with its unit normal pointing from silicon into the electrode. Add the conventional electron and hole current densities and take the normal component. Multiplying the face length L by the out-of-plane device width W gives its area."),
      tr("Γ 表示整个漏接触，积分是把所有小面上的电流加起来。格心到接触面的电流密度由前面的格间电流公式计算。程序规定由漏极流入器件的常规电流为正，所以与向外的面法向相差一个负号。电子由源走向漏时，漏极可读到正的端电流。", "The integral sums the contributions of all faces on the drain contact Γ. The same face-current formula used between cells evaluates current at the contact. Terminal current is positive into the device, which introduces the minus sign relative to the outward normal. Electron flow from source to drain gives a positive drain current."),
      tr("密度乘面积才得到安培。同法得到源电流和衬底电流，三端都取向内为正。把所有硅格的电流连续性方程相加，内部公共边被两格按相反法向各算一次，正好抵消。栅氧无传导电流，剩下的三个端电流应在数值误差范围内相加为零。", "Multiplying current density by area gives amperes. The same inward-positive convention applies at source and body. Summing the continuity equations over all silicon cells cancels every interior face against its neighbor. The gate oxide carries no conduction current, so the three terminal currents sum to zero within numerical error."),
      tr("每个偏压点重复上述过程得到一个漏极电流。固定栅压扫漏压，读出同一栅控条件下的输出特性。固定漏压扫栅压，读出沟道随栅压逐渐导通的转移特性。", "Each bias point yields one drain current. Sweeping the drain voltage at fixed gate voltage gives an output curve. Sweeping the gate voltage at fixed drain voltage gives a transfer curve showing how the channel turns on.")
    ]
  }
];
