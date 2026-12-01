/* Each display is independent so that a long derivation wraps between steps. */
(() => {
  const tex = String.raw;
  window.transportMath = {
    carriers: [
      {
        title: tr(
          '能级与准费米势',
          "Energy levels and quasi-Fermi potentials"
        ),
        lead: tr(
          '晶体中允许电子具有的能量分布在一些能带里。价带中的电子主要参与成键。得到足够能量的电子可以越过两带之间的禁带，进入导带并参与导电，同时在价带留下空穴。电子态是晶体中电子可以处于的一种量子状态。把每个态被电子占据的概率加起来，就能求出平均有多少电子。',
          "In a crystal, the allowed electron energies form bands. Valence-band electrons take part in bonding. An electron with enough energy can cross the band gap into the conduction band, where it can carry current, leaving a hole in the valence band. Summing the occupation probabilities of the available quantum states gives the mean electron population."
        ),
        notes: [
          tr(
            'q 是一个元电荷的大小，电子带 −q，空穴带 +q。电势 ψ 的单位是伏。电荷 Q 从零电势移到 ψ 后，电势能改变 Qψ，单位是焦耳。',
            "The elementary charge q is positive. An electron carries −q and a hole carries +q. The electrostatic potential ψ is measured in volts. Moving a charge Q from zero potential to ψ changes its potential energy by Qψ joules."
          ),
          tr(
            '硅中的电子能级随电子电势能一起移动。Eᵢ 是本征能级，即同一位置电子浓度和空穴浓度相等时的费米能级。以零电势处的 Eᵢ₀ 为能量参考，电势升高会使 Eᵢ 降低。',
            "Electron energy levels in silicon shift with the electron’s electrostatic potential energy. Eᵢ is the intrinsic level, the Fermi level at which the local electron and hole concentrations are equal. With Eᵢ₀ as the reference at zero potential, increasing ψ lowers Eᵢ."
          ),
          tr(
            '费米能级决定哪些电子态容易被占据。加偏压时，导带电子和价带空穴各自近似达到局部热平衡，可分别用 EFn 和 EFp 描述。把它们相对参考能级的能量差除以 q，就得到以伏为单位的电子准费米势 ψₙ 和空穴准费米势 ψₚ。',
            "The Fermi level sets the occupation probabilities of electron states. Under bias, conduction electrons and valence holes each remain close to local thermal equilibrium and have separate quasi-Fermi levels EFn and EFp. Subtracting each level from the reference energy and dividing by q gives the quasi-Fermi potentials ψₙ and ψₚ in volts."
          ),
          tr(
            'kB 是玻尔兹曼常数，T 是绝对温度，kBT 是热运动的能量尺度。除以 q 得热电压 Vₜ。300 K 时，电势改变约 25.85 mV，电子的电势能就改变一个 kBT。',
            "The thermal energy scale is kBT, where kB is Boltzmann’s constant and T is the absolute temperature. Dividing by q gives the thermal voltage Vₜ. At 300 K a potential change of about 25.85 mV changes an electron’s potential energy by one kBT in magnitude."
          )
        ],
        eqs: [
          tex`q>0,\quad Q_n=-q,\quad Q_p=+q,\quad U=Q\psi`,
          tex`\begin{aligned}
            E_i(\psi)-E_{i0}&=(-q)\psi,\\
            E_i(\psi)&=E_{i0}-q\psi .
          \end{aligned}`,
          tex`\begin{aligned}
            \psi_n&=\frac{E_{i0}-E_{Fn}}q,& E_{Fn}&=E_{i0}-q\psi_n,\\
            \psi_p&=\frac{E_{i0}-E_{Fp}}q,& E_{Fp}&=E_{i0}-q\psi_p .
          \end{aligned}`,
          tex`\begin{aligned}
            V_T&=\frac{k_BT}{q},\\
            V_T(300\,\mathrm K)
              &=\frac{(1.380649\times10^{-23})(300)}{1.602176634\times10^{-19}}\,\mathrm V\\
              &\approx 0.025852\,\mathrm V .
          \end{aligned}`
        ]
      },
      {
        title: tr(
          '非简并硅中的载流子浓度',
          "Carrier concentrations in nondegenerate silicon"
        ),
        notes: [
          tr(
            '费米–狄拉克统计给出能量为 E 的电子态被占据的概率 f。导带中 E 高出电子准费米能级数个 kBT 时，分母中的指数远大于 1，便得到第一种指数近似。价带中 E 低于空穴准费米能级数个 kBT 时，可对空态概率 1−f 作第二种近似。这就是代码采用的非简并近似。',
            "The Fermi–Dirac function f gives the probability that an electron state of energy E is occupied. Several kBT above the electron quasi-Fermi level, the exponential dominates the denominator and the first approximation applies. Several kBT below the hole quasi-Fermi level, the second approximation gives the vacancy probability 1−f. The solver uses these nondegenerate limits."
          ),
          tr(
            '在同一位置、同一温度下，以本征情况 EFn＝EFp＝Eᵢ 为参照。对每一个导带电子态取占据概率之比，对每一个价带电子态取空态概率之比。两次相除都消去了态本身的能量 E。上式从而给出整条能带中载流子数变化的倍数。',
            "Use intrinsic silicon at the same position and temperature as the reference, with EFn = EFp = Eᵢ. Take ratios of occupation probabilities for conduction-band states and vacancy probabilities for valence-band states. The state energy E cancels in each ratio. Each ratio therefore scales the population of its entire band."
          ),
          tr(
            '把各导带态的占据数相加得到电子浓度 n。本征情况下浓度为 nᵢ，每一态的占据数都乘同一个倍数，总数也乘这个倍数。代入两种能级的定义，参考能量相消。固定 ψₙ 时，局部电势升高，电子浓度增大。',
            "Summing conduction-band occupations gives the electron concentration n. The intrinsic reference value is nᵢ. Each state is scaled by the same factor, so the total is scaled by that factor as well. Substitution of the energy levels cancels the reference energy. At fixed ψₙ, raising the local potential increases n."
          ),
          tr(
            '价带里每少一个电子就多一个空穴。对价带空态求和得到 p，参照浓度同样为 nᵢ。用空态概率之比代入后，指数中的势差次序颠倒。固定 ψₚ 时，局部电势升高，空穴浓度下降。',
            "Each empty valence-band state represents a hole. Summing the vacancy probabilities gives p, with the same intrinsic reference nᵢ. The vacancy probability reverses the order of potentials in the exponent. At fixed ψₚ, raising the local potential decreases p."
          ),
          tr(
            '把三个电势都除以相同的热电压，得到三个无量纲数。C++ 中 phi、electronLevel、holeLevel 依次对应 u、uₙ、uₚ。',
            "Divide the electrostatic and both quasi-Fermi potentials by the same thermal voltage to make them dimensionless. The C++ variables phi, electronLevel and holeLevel represent u, uₙ and uₚ, respectively."
          ),
          tr(
            '每个硅格只要给定这三个势，就能用两个指数算出 n 和 p。程序取 300 K 时的本征浓度 nᵢ 为每立方厘米 10¹⁰ 个，即每立方米 10¹⁶ 个。两个输出浓度也以 m⁻³ 计。',
            "These three potentials determine n and p in each silicon cell. At 300 K the example specifies nᵢ = 10¹⁰ cm⁻³, equivalent to 10¹⁶ m⁻³. The solver reports both carrier concentrations in m⁻³."
          ),
          tr(
            '两个浓度相乘，电势 u 消去。热平衡时，电子与空穴共享同一费米能级，乘积等于本征浓度的平方。例如同一温度下，某处的平衡电子浓度达到 nᵢ 的 100 倍，该处空穴浓度便是 nᵢ 的百分之一。',
            "Multiplying the concentrations cancels u. At thermal equilibrium, electrons and holes share a Fermi level and np = nᵢ². At a given temperature, an equilibrium electron concentration of 100nᵢ therefore corresponds to a hole concentration of nᵢ/100."
          )
        ],
        eqs: [
          tex`\begin{aligned}
            f(E;E_F)&=\frac{1}{1+\exp[(E-E_F)/(k_BT)]},\\
            E-E_{Fn}\gg k_BT:\quad f(E;E_{Fn})&\simeq e^{(E_{Fn}-E)/(k_BT)},\\
            E_{Fp}-E\gg k_BT:\quad 1-f(E;E_{Fp})&\simeq e^{(E-E_{Fp})/(k_BT)} .
          \end{aligned}`,
          tex`\begin{aligned}
            \frac{f(E;E_{Fn})}{f(E;E_i)}
              &\simeq\frac{e^{(E_{Fn}-E)/(k_BT)}}{e^{(E_i-E)/(k_BT)}}
               =e^{(E_{Fn}-E_i)/(k_BT)},\\
            \frac{1-f(E;E_{Fp})}{1-f(E;E_i)}
              &\simeq\frac{e^{(E-E_{Fp})/(k_BT)}}{e^{(E-E_i)/(k_BT)}}
               =e^{(E_i-E_{Fp})/(k_BT)} .
          \end{aligned}`,
          tex`\begin{aligned}
            n&=n_i\exp\!\left(\frac{E_{Fn}-E_i}{k_BT}\right)\\
             &=n_i\exp\!\left(\frac{(E_{i0}-q\psi_n)-(E_{i0}-q\psi)}{k_BT}\right)\\
             &=n_i\exp\!\left(\frac{\psi-\psi_n}{V_T}\right).
          \end{aligned}`,
          tex`\begin{aligned}
            p&=n_i\exp\!\left(\frac{E_i-E_{Fp}}{k_BT}\right)\\
             &=n_i\exp\!\left(\frac{(E_{i0}-q\psi)-(E_{i0}-q\psi_p)}{k_BT}\right)\\
             &=n_i\exp\!\left(\frac{\psi_p-\psi}{V_T}\right).
          \end{aligned}`,
          tex`u=\frac{\psi}{V_T},\quad u_n=\frac{\psi_n}{V_T},\quad u_p=\frac{\psi_p}{V_T}`,
          tex`\boxed{n=n_i e^{u-u_n},\qquad p=n_i e^{u_p-u}}`,
          tex`np=n_i^2 e^{u_p-u_n},\qquad u_n=u_p\ \Longrightarrow\ np=n_i^2 .`
        ]
      },
      {
        title: tr(
          '漂移、扩散与电流方向',
          "Drift, diffusion and current direction"
        ),
        notes: [
          tr(
            '电场指向电势下降最快的方向。热运动的速度向各方分散，电场使其多出一个定向平均速度，称为漂移速度。迁移率 μ 表示单位电场产生多大的漂移速度。本模型取常数迁移率，电子受力逆电场，空穴顺电场。',
            "The electric field points in the direction of steepest decrease in potential. It adds a mean drift velocity to random thermal motion. The mobility μ gives drift speed per unit field. The model uses constant mobilities. Electrons drift against the field and holes along it."
          ),
          tr(
            '在 1 秒内，垂直单位截面通过的粒子数等于浓度乘法向平均速度。再乘单个粒子的带符号电荷，就得到电流密度 J，单位 A/m²。电子的负电荷与逆电场的速度各给一个负号，所以两种漂移电流都沿电场。',
            "Concentration times mean normal velocity gives the number of particles crossing unit area per second. Multiplying by their signed charge gives current density J in A/m². The negative electron charge reverses the sign of its drift velocity, so both conventional drift currents point along the electric field."
          ),
          tr(
            '相邻区域浓度不同时，从密集一侧随机越过截面的粒子更多。菲克第一定律用粒子通量 Γ 表示这一效果，单位是每平方米每秒通过的粒子数。梯度指向浓度上升处，所以扩散通量前带负号。D 是扩散系数，单位 m²/s。乘上各自的电荷后，两种扩散电流的符号相反。',
            "Random motion carries more particles across a surface from the side with higher concentration. Fick’s first law expresses this as a particle flux Γ in particles per square meter per second. The gradient points toward increasing concentration, which gives the flux its minus sign. D is the diffusivity in m²/s. Multiplying the electron and hole fluxes by their respective charges gives opposite signs for the diffusion terms in their currents."
          ),
          tr(
            '把每种载流子的漂移和扩散贡献相加，代入电场与电势的关系，便得到硅内的两条漂移–扩散电流公式。第一项来自电场，第二项来自浓度分布不均。',
            "For each carrier, add drift and diffusion and substitute the electric field in terms of potential. The first term in each silicon current equation describes the response to the field. The second describes the response to the concentration gradient."
          ),
          tr(
            '爱因斯坦关系可由热平衡推出。此时准费米势处处相同。对平衡浓度的指数式求梯度，再代入零电子电流条件，约去公共因子可得 Dₙ＝μₙVₜ。空穴浓度随电势降低，代入空穴电流式后同样得到 Dₚ＝μₚVₜ。',
            "At thermal equilibrium the quasi-Fermi potentials are spatially constant. Differentiate the equilibrium electron concentration and impose zero electron current. Cancelling the common terms gives the Einstein relation Dₙ = μₙVₜ. The opposite dependence of hole concentration on potential gives Dₚ = μₚVₜ in the hole equation."
          ),
          tr(
            '把室温下的热电压乘以示例中的迁移率，就能算出程序使用的两个扩散系数。一平方厘米是万分之一平方米，所以写成国际单位时迁移率和扩散系数的数值都要除以一万。',
            "Multiplying the room-temperature thermal voltage by the example mobilities gives the two diffusion coefficients. To express either mobility or diffusivity in square meters instead of square centimeters, multiply its numerical value by 10⁻⁴."
          ),
          tr(
            '加偏压、准费米势随位置变化时，也可以对浓度求梯度。在温度和 nᵢ 都均匀的硅中，指数函数的导数等于它本身乘以指数的导数。两条公式都保留了准费米势随位置的变化。',
            "Under bias the quasi-Fermi potentials can vary with position. For uniform temperature and nᵢ, differentiating each concentration gives the concentration times the gradient of its exponent. Both gradients retain the spatial dependence of the quasi-Fermi potentials."
          ),
          tr(
            '用上一步的梯度替换漂移–扩散式中的浓度梯度，再用爱因斯坦关系替换 D。两处含静电势梯度的项恰好抵消，剩下的准费米势梯度决定净电流。',
            "Substitute these concentration gradients and the Einstein relations into the current equations. In each case the electrostatic-potential gradients cancel, leaving the corresponding quasi-Fermi potential gradient to drive the net current."
          ),
          tr(
            '源、漏 n 区与 p 型衬底接触后，电子从 n 区向 p 区扩散，空穴向反方向扩散，结附近有复合。留下的固定离子建立从 n 侧指向 p 侧的内建电场，使两种载流子的漂移各自抵消扩散。达到热平衡时仍有热运动，热产生与复合的平均速率相等，两个净电流分别为零。',
            "At the junctions between the n-type source or drain and the p-type substrate, electrons diffuse into the p region and holes into the n region. Carriers recombine near each junction. Exposed fixed ions create a built-in field pointing from the n side toward the p side. At equilibrium, drift balances diffusion for each species. Thermal motion continues and generation balances recombination, while both net currents vanish."
          )
        ],
        eqs: [
          tex`\begin{aligned}
            \mathbf E&=-\nabla\psi,\\
            \mathbf v_{n,\mathrm{dr}}&=-\mu_n\mathbf E,&
            \mathbf v_{p,\mathrm{dr}}&=+\mu_p\mathbf E .
          \end{aligned}`,
          tex`\begin{aligned}
            \mathbf J_{n,\mathrm{dr}}&=(-q)n(-\mu_n\mathbf E)=q\mu_n n\mathbf E,\\
            \mathbf J_{p,\mathrm{dr}}&=(+q)p(+\mu_p\mathbf E)=q\mu_p p\mathbf E .
          \end{aligned}`,
          tex`\begin{aligned}
            \boldsymbol\Gamma_{n,\mathrm{diff}}&=-D_n\nabla n,&
            \mathbf J_{n,\mathrm{diff}}&=(-q)\boldsymbol\Gamma_{n,\mathrm{diff}}=qD_n\nabla n,\\
            \boldsymbol\Gamma_{p,\mathrm{diff}}&=-D_p\nabla p,&
            \mathbf J_{p,\mathrm{diff}}&=(+q)\boldsymbol\Gamma_{p,\mathrm{diff}}=-qD_p\nabla p .
          \end{aligned}`,
          tex`\boxed{\begin{aligned}
            \mathbf J_n&=-q\mu_n n\nabla\psi+qD_n\nabla n,\\
            \mathbf J_p&=-q\mu_p p\nabla\psi-qD_p\nabla p .
          \end{aligned}}`,
          tex`\begin{aligned}
            \nabla n_{\rm eq}&=(n_{\rm eq}/V_T)\nabla\psi,&
            \nabla p_{\rm eq}&=-(p_{\rm eq}/V_T)\nabla\psi,\\
            \mathbf 0&=q n_{\rm eq}(-\mu_n+D_n/V_T)\nabla\psi,& D_n&=\mu_n V_T,\\
            \mathbf 0&=q p_{\rm eq}(-\mu_p+D_p/V_T)\nabla\psi,& D_p&=\mu_p V_T .
          \end{aligned}`,
          tex`\begin{aligned}
            \mu_n&=1000\,\mathrm{cm^2/(V\,s)},& D_n&\approx25.85\,\mathrm{cm^2/s},\\
            \mu_p&=450\,\mathrm{cm^2/(V\,s)},& D_p&\approx11.63\,\mathrm{cm^2/s}.
          \end{aligned}`,
          tex`\begin{aligned}
            \nabla n&=\frac{n}{V_T}(\nabla\psi-\nabla\psi_n),\\
            \nabla p&=\frac{p}{V_T}(\nabla\psi_p-\nabla\psi).
          \end{aligned}`,
          tex`\begin{aligned}
            \mathbf J_n&=-q\mu_n n\nabla\psi+q\mu_n n(\nabla\psi-\nabla\psi_n)\\
                       &=-q\mu_n n\nabla\psi_n,\\
            \mathbf J_p&=-q\mu_p p\nabla\psi-q\mu_p p(\nabla\psi_p-\nabla\psi)\\
                       &=-q\mu_p p\nabla\psi_p .
          \end{aligned}`,
          tex`\psi_n=\psi_p=\mathrm{const}\quad\Longrightarrow\quad
            \mathbf J_n=\mathbf J_p=\mathbf 0 .`
        ]
      }
    ],
    flux: [
      {
        title: tr(
          '控制体四条边的通量平衡',
          "Flux balance on the four faces of a cell"
        ),
        notes: [
          tr(
            '取剖面内的区域 Ωₚ，沿垂直剖面方向延伸一个器件宽度 W，得到三维控制体。面积微元 dA 对应的体积为 W dA，乘以该处浓度，再把各小块加起来，就得到控制体内的电子总数 Nₙ 或空穴总数 Nₚ。',
            "Extend a cross-sectional region Ωₚ through the device width W to form a three-dimensional control volume. An area element dA contributes volume W dA. Integrating the carrier concentration over the volume gives the total number of electrons Nₙ or holes Nₚ."
          ),
          tr(
            '控制体内粒子数的增加率等于每秒流入数减流出数，再加上每秒在其中净产生的粒子数。c 代表 n 或 p，带帽的 ν 是指向控制体外部的单位法向量。Γ 与它的点积取出向外的通量分量，因此前面要带负号。沿封闭边界逐段乘以边长 dℓ 并求和，便得到每单位宽度的净流出率。G、R 是单位体积每秒产生、复合的电子–空穴对数。',
            "The particle count increases by inflow minus outflow plus net generation. Here c is n or p, and ν with a hat is the outward unit normal. Its dot product with Γ gives outward flux, so the balance subtracts this term. Integration around the boundary gives net outflow per unit width. G and R are electron–hole generation and recombination rates per unit volume."
          ),
          tr(
            '散度定理把边界上的净流出换成控制体内的散度积分。散度就是极小盒的净流出量除以盒的体积。粒子数守恒对任意控制体都成立，所以连续区域内被积式必须处处为零，整理即得局部连续性方程。',
            "The divergence theorem converts net outward particle flux into a volume integral of its divergence. Divergence is the local net outward flux per unit volume. Conservation holds for every control volume, so the integrand must vanish at every smooth point, giving the local continuity equation."
          ),
          tr(
            '同样的向外粒子流，电子携带负电、空穴携带正电。用电流密度替换粒子通量，电子连续性方程前出现正号，空穴方程前出现负号。',
            "For the same outward particle flow, electrons carry negative charge and holes positive charge. Expressing their particle fluxes in terms of conventional current introduces a positive divergence term in the electron equation and a negative one in the hole equation."
          ),
          tr(
            'C++ 求给定直流偏压下的稳态，格内平均浓度不随时间变化。输运模型还取体内净产生率为零，因而每种电流的散度都为零。',
            "The C++ solver computes the steady state at a specified DC bias, so mean cell concentrations are constant in time. With zero net bulk generation in the transport model, the electron and hole current densities each have zero divergence."
          ),
          tr(
            '把散度为零积分到一个矩形格。L 是边长，f 表示东、西、北、南中的一条边。该边平均向外电流密度乘边长，得到每单位器件宽度的带符号电流。四个数相加为零，表示流出总量等于流入总量。',
            "Integrate the zero divergence over a rectangular cell. Multiplying the mean outward current density on face f by its length L gives signed current per unit device width. Summing the east, west, north and south contributions gives zero, so total outflow equals total inflow."
          ),
          tr(
            '以一个矩形控制体为例，取穿出各边的常规电流为正。西边流入 3 μA，南边流入 4 μA，东边流出 2 μA，北边流出 5 μA。总流入和总流出均为 7 μA，格内粒子数保持稳定。',
            "Take outward conventional current as positive. If 3 µA enters at the west and 4 µA at the south, while 2 µA leaves at the east and 5 µA at the north, both totals are 7 µA. The cell’s particle count stays constant."
          )
        ],
        eqs: [
          tex`N_n(t)=W\!\int_{\Omega_P} n\,\mathrm dA,\qquad
              N_p(t)=W\!\int_{\Omega_P} p\,\mathrm dA`,
          tex`c\in\{n,p\},\qquad
            \frac{1}{W}\frac{\mathrm dN_c}{\mathrm dt}
            =-\oint_{\partial\Omega_P}\boldsymbol\Gamma_c\cdot\hat{\boldsymbol\nu}\,\mathrm d\ell
              +\int_{\Omega_P}(G-R)\,\mathrm dA`,
          tex`\begin{aligned}
            \oint_{\partial\Omega_P}\boldsymbol\Gamma_c\cdot\hat{\boldsymbol\nu}\,\mathrm d\ell
               &=\int_{\Omega_P}\nabla\!\cdot\boldsymbol\Gamma_c\,\mathrm dA,\\
            \int_{\Omega_P}\left(\frac{\partial c}{\partial t}+\nabla\!\cdot\boldsymbol\Gamma_c-G+R\right)\mathrm dA&=0
              \quad(\forall\,\Omega_P),\\
            \frac{\partial c}{\partial t}&=-\nabla\!\cdot\boldsymbol\Gamma_c+G-R .
          \end{aligned}`,
          tex`\begin{aligned}
            \mathbf J_n&=-q\boldsymbol\Gamma_n,&
            \frac{\partial n}{\partial t}&=+\frac1q\nabla\!\cdot\mathbf J_n+G-R,\\
            \mathbf J_p&=+q\boldsymbol\Gamma_p,&
            \frac{\partial p}{\partial t}&=-\frac1q\nabla\!\cdot\mathbf J_p+G-R .
          \end{aligned}`,
          tex`\frac{\partial n}{\partial t}=\frac{\partial p}{\partial t}=0,\quad G-R=0
            \quad\Longrightarrow\quad\boxed{\nabla\!\cdot\mathbf J_n=\nabla\!\cdot\mathbf J_p=0}`,
          tex`\begin{aligned}
            J_{c,f}&=\frac1{L_f}\int_f \mathbf J_c\cdot\hat{\boldsymbol\nu}_f\,\mathrm d\ell,\\
            0&=\int_{\Omega_P}\nabla\!\cdot\mathbf J_c\,\mathrm dA
              =\oint_{\partial\Omega_P}\mathbf J_c\cdot\hat{\boldsymbol\nu}\,\mathrm d\ell\\
             &=J_{c,E}L_E+J_{c,W}L_W+J_{c,N}L_N+J_{c,S}L_S .
          \end{aligned}`,
          tex`\begin{aligned}
            I_f&=W L_fJ_{c,f},\\
            (I_W,I_E,I_N,I_S)&=(-3,\,2,\,5,\,-4)\,\mu\mathrm A,\\
            \sum_f I_f&=(-3+2+5-4)\,\mu\mathrm A=0 .
          \end{aligned}`
        ]
      },
      {
        title: tr(
          '两格之间的线性电势',
          "Linear potential between neighboring cells"
        ),
        notes: [
          tr(
            '取相邻硅格 P、j。用 s 表示从 P 中心沿连线量出的距离，d 为两中心间距，正方向从 P 指向 j。下面的 J 都是沿此方向的常规电流密度分量。',
            "Take two neighboring silicon cells P and j. The coordinate s measures distance from the center of P toward j, and d is their center-to-center separation. Each J below denotes the component of conventional current density in that direction."
          ),
          tr(
            '知道两个端点的电势后，先在这一小段内用直线连接它们。斜率就是电势差除以距离。再除以热电压，得到无量纲电势差 Δu 和单位长度上的变化率 a。每条网格边都单独作这个局部近似。',
            "Interpolate the two endpoint potentials linearly along the segment. The potential slope equals their difference divided by the distance. Dividing the potential difference by the thermal voltage gives Δu, and its change per unit length is a. Apply this approximation separately at each face."
          ),
          tr(
            '由两格中心的三个势先算出两端浓度。在这一小段上，把各自的电流密度和扩散系数视为常数，利用两端浓度解一维的漂移–扩散方程。这样得到的边电流用于上一章的四边求和，这种离散方法称为 Scharfetter–Gummel 格式。',
            "Calculate the endpoint concentrations from the three potentials in each cell. Treat each current density and diffusion coefficient as constant along the segment, then solve the one-dimensional drift–diffusion equation between those endpoints. The resulting face currents enter the four-face balance. This is the Scharfetter–Gummel discretization."
          )
        ],
        eqs: [
          tex`P:\ s=0,\qquad j:\ s=d_{Pj},\qquad d=d_{Pj}>0`,
          tex`\begin{aligned}
            \psi(s)&=\psi_P+\frac{s}{d}(\psi_j-\psi_P),\\
            \frac{\mathrm d\psi}{\mathrm ds}&=\frac{\psi_j-\psi_P}{d},\\
            \Delta u&=\frac{\psi_j-\psi_P}{V_T},\qquad a=\frac{\Delta u}{d}.
          \end{aligned}`,
          tex`\begin{aligned}
            n(0)&=n_P,&n(d)&=n_j,&J_n(s)&=J_{n,Pj},\\
            p(0)&=p_P,&p(d)&=p_j,&J_p(s)&=J_{p,Pj}.
          \end{aligned}`
        ]
      },
      {
        title: tr(
          '电子的 Scharfetter–Gummel 通量',
          "Scharfetter–Gummel electron flux"
        ),
        notes: [
          tr(
            '沿 s 轴写电子的漂移–扩散电流。用 μₙ＝Dₙ/Vₜ 替换迁移率，再代入恒定的电势斜率。浓度沿线段的变化率 dn/ds 给出扩散贡献，含 a 的一项给出漂移贡献。',
            "Project the electron drift–diffusion current along s. Substitute μₙ = Dₙ/Vₜ and the constant potential slope. The concentration derivative dn/ds gives the diffusion contribution, and the term containing a gives drift."
          ),
          tr(
            '两端浓度已知，目标是求常数 J。把方程两边乘以积分因子 exp(−as)，乘积求导法则恰好把左边的两项合并为一个完整导数。',
            "Both endpoint concentrations are known. To find the constant current density J, multiply the equation by the integrating factor exp(−as). The product rule combines the two terms on the left into one derivative."
          ),
          tr(
            '从 P 的 s＝0 一直积分到 j 的 s＝d。左边的导数积分后只剩两端值的差，右边的指数积分给出 (1−exp(−ad))/a。先取 a 非零，零电场的情况稍后取极限。',
            "Integrate along the segment with s = 0 at P and s = d at j. Integrating the derivative on the left gives the difference of its endpoint values. The exponential on the right integrates to (1−exp(−ad))/a for nonzero a. The zero-field case follows by taking the limit."
          ),
          tr(
            '把 J 单独留在等号一边，把 ad 写成 Δu，然后给分子、分母同时乘 exp(Δu)。所得表达式用到了电势差、两端浓度和格距，已无网格线段内部的未知函数。',
            "Isolate J, substitute Δu for ad and multiply numerator and denominator by exp(Δu). This gives the current density in terms of the endpoint concentrations, potential difference and cell spacing."
          ),
          tr(
            '把重复出现的因子记作伯努利函数 B。x 很小时 exp(x) 约等于 1＋x，所以 B(0) 的极限为 1。将 −x 代入，再把分子、分母同时乘 exp(x)，即得到正负自变量间的关系。',
            "Write the repeated factor as the Bernoulli function B. For small x, exp(x) is approximately 1+x, giving B(0) = 1 by continuity. Substituting −x and multiplying numerator and denominator by exp(x) relates B(−x) to B(x)."
          ),
          tr(
            '用 B(Δu) 和 B(−Δu) 分别替换两端浓度的系数，即得电子的边电流。它同时包含扩散和漂移，正值表示常规电子电流沿 P 到 j，净电子运动方向与它相反。',
            "Using B(Δu) and B(−Δu) for the two coefficients gives the electron face current, including both drift and diffusion. Positive current points from P toward j, with net electron motion in the opposite direction."
          )
        ],
        eqs: [
          tex`\begin{aligned}
            J_{n,Pj}
              &=qD_n\frac{\mathrm dn}{\mathrm ds}-q\mu_n n\frac{\mathrm d\psi}{\mathrm ds}\\
              &=qD_n\left(\frac{\mathrm dn}{\mathrm ds}-an\right).
          \end{aligned}`,
          tex`\begin{aligned}
            \frac{\mathrm dn}{\mathrm ds}-an&=\frac{J_{n,Pj}}{qD_n},\\
            \frac{\mathrm d}{\mathrm ds}\big(ne^{-as}\big)
              &=e^{-as}\frac{\mathrm dn}{\mathrm ds}-ane^{-as}
               =\frac{J_{n,Pj}}{qD_n}e^{-as}.
          \end{aligned}`,
          tex`\begin{aligned}
            n_j e^{-ad}-n_P
              &=\frac{J_{n,Pj}}{qD_n}\int_0^d e^{-as}\,\mathrm ds\\
              &=\frac{J_{n,Pj}}{qD_n}\frac{1-e^{-ad}}{a}\quad(a\ne0).
          \end{aligned}`,
          tex`\begin{aligned}
            J_{n,Pj}
              &=\frac{qD_n}{d}\frac{\Delta u\,(n_j e^{-\Delta u}-n_P)}{1-e^{-\Delta u}}\\
              &=\frac{qD_n}{d}\frac{\Delta u\,(n_j-n_P e^{\Delta u})}{e^{\Delta u}-1}.
          \end{aligned}`,
          tex`B(x)=\frac{x}{e^x-1}\ (x\ne0),\quad B(0)=1,\quad B(-x)=e^xB(x)`,
          tex`\boxed{J_{n,Pj}=\frac{qD_n}{d}\big[n_j B(\Delta u)-n_P B(-\Delta u)\big]}`
        ]
      },
      {
        title: tr(
          '空穴的 Scharfetter–Gummel 通量',
          "Scharfetter–Gummel hole flux"
        ),
        notes: [
          tr(
            '取同一条有向线段，把空穴电流投影到 s 轴。空穴扩散电流前带负号，提取 −qDₚ 后，微分方程括号里的两项之间变为加号。',
            "Project the hole current onto the same oriented segment. Hole diffusion has a minus sign in the conventional current. Factoring out −qDₚ leaves a sum of two terms in parentheses."
          ),
          tr(
            '为了把 dp/ds＋ap 合并成一个导数，给方程两边乘 exp(as)。乘积求导时指数的导数提供正的 a，右边的电流项保留负号。',
            "Multiply by exp(as) so the product rule combines dp/ds + ap into one derivative. Differentiating the exponential supplies the positive a. The current term on the right keeps its minus sign."
          ),
          tr(
            '两端积分，左边代入 p(0) 和 p(d)，右边算出指数函数从 0 到 d 的积分。把 J 单独列出，再以 Δu 替换 ad，就得到含两端浓度的表达式。',
            "Integrate over the segment. Substitute p(0) and p(d) on the left and integrate the exponential between 0 and d on the right. Solving for J and replacing ad with Δu gives the expression in terms of the endpoint concentrations."
          ),
          tr(
            '把相同的指数因子写成伯努利函数。靠 P 端的空穴浓度乘 B(Δu)，靠 j 端的浓度乘 B(−Δu)。正值表示空穴净运动和常规电流都朝向 j。',
            "Write the exponential factors with the Bernoulli function. The hole concentration at P is weighted by B(Δu) and that at j by B(−Δu). A positive result means both net hole motion and conventional hole current point toward j."
          ),
          tr(
            '取两格静电势相同的情形，两个伯努利权重都等于 1，只剩浓度差引起的扩散电流。例如 nⱼ 大于 nₚ，电子从 j 向 P 扩散，常规电子电流从 P 指向 j，代入电子公式也得到正值。',
            "When the cell potentials are equal, both Bernoulli weights are one, leaving only diffusion. For example, if the electron density at j exceeds that at P, electrons diffuse toward P and conventional electron current points toward j, as the electron formula predicts."
          )
        ],
        eqs: [
          tex`\begin{aligned}
            J_{p,Pj}
              &=-qD_p\frac{\mathrm dp}{\mathrm ds}-q\mu_p p\frac{\mathrm d\psi}{\mathrm ds}\\
              &=-qD_p\left(\frac{\mathrm dp}{\mathrm ds}+ap\right).
          \end{aligned}`,
          tex`\begin{aligned}
            \frac{\mathrm dp}{\mathrm ds}+ap&=-\frac{J_{p,Pj}}{qD_p},\\
            \frac{\mathrm d}{\mathrm ds}(p e^{as})
              &= e^{as}\frac{\mathrm dp}{\mathrm ds}+ap e^{as}
               =-\frac{J_{p,Pj}}{qD_p}e^{as}.
          \end{aligned}`,
          tex`\begin{aligned}
            p_j e^{ad}-p_P
              &=-\frac{J_{p,Pj}}{qD_p}\int_0^d e^{as}\,\mathrm ds\\
              &=-\frac{J_{p,Pj}}{qD_p}\frac{e^{ad}-1}{a}\quad(a\ne0),\\
            J_{p,Pj}
              &=\frac{qD_p}{d}\frac{\Delta u\,(p_P-p_j e^{\Delta u})}{e^{\Delta u}-1}.
          \end{aligned}`,
          tex`\boxed{J_{p,Pj}=\frac{qD_p}{d}\big[p_P B(\Delta u)-p_j B(-\Delta u)\big]}`,
          tex`\Delta u=0\quad\Longrightarrow\quad
            \begin{cases}
              J_{n,Pj}=qD_n(n_j-n_P)/d,\\
              J_{p,Pj}=-qD_p(p_j-p_P)/d .
            \end{cases}`
        ]
      },
      {
        title: tr(
          '近热平衡时的通量计算',
          "Evaluating flux near thermal equilibrium"
        ),
        notes: [
          tr(
            'δₙ 和 δₚ 依次是沿 P 到 j 的无量纲电子、空穴准费米势差。将两格的浓度指数式相除，公共的 nᵢ 消去，浓度比便可由两个势差求出。',
            "The differences δₙ and δₚ are the changes in dimensionless electron and hole quasi-Fermi potential along P toward j. Dividing the endpoint concentrations cancels the common nᵢ, leaving ratios that depend only on potential differences."
          ),
          tr(
            '将浓度比与伯努利函数的正负自变量关系相乘。两项大小十分接近时，直接做减法容易丢失微小电流，因此代码调用 expm1(x)，直接求 exp(x)−1。',
            "Combine the concentration ratios with the relation between B(−x) and B(x). Close to equilibrium, subtracting two nearly equal terms can lose precision in a small current. The code evaluates exp(x)−1 directly using expm1(x)."
          ),
          tr(
            '把电子边电流括号里较大的那一项提出来。若 δₙ 非负，提出 P 端项。若 δₙ 为负，提出 j 端项并改变符号。两种写法完全等价，传入 expm1 的数都小于或等于零。',
            "Factor out the larger term in the electron face-current expression. For nonnegative δₙ, use the term at P. For negative δₙ, use the term at j and reverse the sign. Both expressions give the same current and keep the argument of expm1 nonpositive."
          ),
          tr(
            '对空穴作同样的因式分解。δₚ 非负时提出 j 端项，δₚ 为负时提出 P 端项。C++ 中的两条符号分支来自这一步代数变形。',
            "Apply the same factorization to the hole current. Use the term at j for nonnegative δₚ and the term at P for negative δₚ. This gives the two branches in the C++ implementation."
          ),
          tr(
            '热平衡时，两端的电子准费米势相等，空穴准费米势也相等。两个 expm1 的输入均为零，因此这条边的电子电流和空穴电流均为零。',
            "At thermal equilibrium each quasi-Fermi potential has the same value at both endpoints. Both expm1 arguments are zero, so the electron and hole currents across the face vanish."
          ),
          tr(
            '将电流密度乘实际边长 L 得到每单位宽度的边电流，再除以正的元电荷 q，得到 C++ 存储的有向量 F。正负号沿用常规电流的方向。把相邻两格的次序交换后同一条边变号，因此对所有格求和时，内部边的贡献相互抵消。',
            "Multiplying current density by the face length L gives face current per unit width. Dividing by the positive elementary charge q gives the signed quantity F stored by the solver, with the sign convention of conventional current. Exchanging the cells reverses the sign, so interior faces cancel when summed over the mesh."
          )
        ],
        eqs: [
          tex`\begin{aligned}
            \delta_n&=u_{n,j}-u_{n,P},&
            \frac{n_j}{n_P}&=e^{\Delta u-\delta_n},\\
            \delta_p&=u_{p,j}-u_{p,P},&
            \frac{p_j}{p_P}&=e^{\delta_p-\Delta u}.
          \end{aligned}`,
          tex`\begin{aligned}
            n_j B(\Delta u)&=n_P B(-\Delta u)e^{-\delta_n},\\
            p_j B(-\Delta u)&=p_P B(\Delta u)e^{\delta_p},\\
            M(x)&=\operatorname{expm1}(x)=e^x-1 .
          \end{aligned}`,
          tex`\frac{d J_{n,Pj}}{qD_n}=
            \begin{cases}
              n_P B(-\Delta u)M(-\delta_n),&\delta_n\ge0,\\
              -n_j B(\Delta u)M(\delta_n),&\delta_n<0 ,
            \end{cases}`,
          tex`\frac{d J_{p,Pj}}{qD_p}=
            \begin{cases}
              p_j B(-\Delta u)M(-\delta_p),&\delta_p\ge0,\\
              -p_P B(\Delta u)M(\delta_p),&\delta_p<0 .
            \end{cases}`,
          tex`\delta_n=\delta_p=0\quad\Longrightarrow\quad
            M(0)=0\quad\Longrightarrow\quad J_{n,Pj}=J_{p,Pj}=0 .`,
          tex`F_{c,Pj}=\frac{L_{Pj}}{q}J_{c,Pj},\qquad
            F_{c,jP}=-F_{c,Pj},\qquad c\in\{n,p\} .`
        ]
      }
    ]
  };
})();
