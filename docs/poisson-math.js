'use strict';

window.poissonMath = {
  physics: [
    {
      title: tr(
        '半导体的空间电荷',
        "Space charge in a semiconductor"
      ),
      notes: [
        tr(
          'q 是一个电子所带电荷的大小，单位是库仑（C）。取一块长方体硅，体积 ΔV 等于三个方向的边长之积。',
          "The elementary charge q is the magnitude of the charge on one electron, measured in coulombs (C). A rectangular piece of silicon with side lengths Δx, Δy and Δz has volume ΔV."
        ),
        tr(
          '浓度表示单位体积内的粒子数。n 是可移动电子的浓度，p 是空穴的浓度。价键中缺少一个电子，就对应一个空穴。施主给出电子后成为正离子，受主接收电子后成为负离子。两类离子固定在晶格上。N 的上标标记电性，各浓度都取非负数。',
          "A concentration counts particles per unit volume. Here n counts mobile electrons and p counts holes. A missing electron in a bond leaves a hole. Donors become positively charged when they give up electrons, and acceptors become negatively charged when they capture electrons. Both ions occupy fixed lattice sites. The superscripts on N denote charge. All four concentrations are nonnegative."
        ),
        tr(
          '把每一类的浓度乘以体积，得到个数，再乘以单个粒子的带符号电荷。电子和电离受主各带 −q，空穴和电离施主各计 +q。',
          "Multiply each concentration by the volume to count the particles, then by the signed charge per particle. An electron or an ionized acceptor contributes −q. A hole or an ionized donor contributes +q."
        ),
        tr(
          '将四类电荷相加，再除以小块的体积，就得到净电荷密度 ρ。当正、负电荷量相等时，净电荷密度 ρ 为零。',
          "Adding all four charges and dividing by the volume gives the net charge density ρ. Equal amounts of positive and negative charge give ρ = 0."
        ),
        tr(
          '本模型假定杂质完全电离。Nᴅ、Nᴀ 分别是施主和受主浓度，两者之差 C 叫净掺杂浓度。C 在 N 型源漏区为正，在仅掺受主的 P 型衬底为负。',
          "The model assumes complete ionization. The donor concentration Nᴅ minus the acceptor concentration Nᴀ gives the net doping C. It is positive in the n-type source and drain and negative in the acceptor-doped p-type substrate."
        ),
        tr(
          '求解器在每个硅格子把可动净电荷 q(p−n) 与固定电荷 qC 相加。举例说，若原本电中性的 P 型硅少了一些空穴，固定受主仍在，ρ 就变为负值。',
          "In each silicon cell, the solver adds the mobile charge density q(p−n) to the fixed charge density qC. Removing holes from initially neutral p-type silicon leaves ionized acceptors behind, making ρ negative."
        )
      ],
      eqs: [
        String.raw`q=1.602176634\times10^{-19}\,\mathrm C,\qquad \Delta V=\Delta x\,\Delta y\,\Delta z`,
        String.raw`\begin{aligned}
          n&=\frac{\text{${tr('电子数', "number of electrons")}}}{\Delta V},&
          p&=\frac{\text{${tr('空穴数', "number of holes")}}}{\Delta V},\\
          N_D^+&=\frac{\text{${tr('电离施主数', "ionized donors")}}}{\Delta V},&
          N_A^-&=\frac{\text{${tr('电离受主数', "ionized acceptors")}}}{\Delta V}.
        \end{aligned}`,
        String.raw`\begin{aligned}
          \Delta Q_n&=(-q)n\,\Delta V,& \Delta Q_p&=(+q)p\,\Delta V,\\
          \Delta Q_D&=(+q)N_D^+\,\Delta V,& \Delta Q_A&=(-q)N_A^-\,\Delta V.
        \end{aligned}`,
        String.raw`\begin{aligned}
          \Delta Q&=\Delta Q_n+\Delta Q_p+\Delta Q_D+\Delta Q_A\\
          &=q(-n+p+N_D^+-N_A^-)\,\Delta V,\\
          \rho&=\frac{\Delta Q}{\Delta V}=q(p-n+N_D^+-N_A^-).
        \end{aligned}`,
        String.raw`N_D^+=N_D,\quad N_A^-=N_A,\quad C=N_D-N_A`,
        String.raw`\boxed{\rho=q(p-n+C)}\qquad [\rho]=\mathrm{C\,m^{-3}}`
      ]
    },
    {
      title: tr(
        '高斯定律与电势',
        "Gauss’s law and electrostatic potential"
      ),
      notes: [
        tr(
          'Ω 是任取的一块材料，边界记为 ∂Ω。积分相当于把材料切成很多小块，每块的电荷是密度乘体积，再把电荷全部相加。边界上的小面有面积 dA，用垂直于小面并指向区域外部的单位向量表示其方向。',
          "Choose any volume Ω with boundary ∂Ω. Integrating the charge density over the volume gives its total charge. Each small surface element has area dA and an outward unit normal."
        ),
        tr(
          '麦克斯韦方程中的高斯定律把内部电荷和边界联系起来。D 是电位移，单位为库仑每平方米。它把材料极化的影响包含在内。点乘只取垂直穿过小面的分量。沿整个封闭面求和时，向外为正、向内为负，所得净通量等于内部自由电荷。',
          "Gauss’s law relates the enclosed free charge to the flux of the electric displacement D, measured in C/m². D accounts for polarization in the material. Its dot product with the outward normal gives the component crossing each surface element. Summing over the closed surface counts outward flux as positive and inward flux as negative."
        ),
        tr(
          '取一个小长方体，先计算左右两个面的通量。两面的外法向相反，因此净向外通量等于右面与左面的 Dₓ 之差乘以面面积。再除以体积就只剩差值除以 Δx。让间距趋于零，得到偏导数，即固定另外两个坐标时 Dₓ 沿 x 的局部变化率。',
          "Consider the left and right faces of a small box. Their outward normals point in opposite directions. The net outward flux is the difference between the right and left values of Dₓ multiplied by the face area. Dividing by the volume leaves a difference quotient. As Δx tends to zero, it gives the partial derivative of Dₓ with respect to x at fixed y and z."
        ),
        tr(
          '前后两面、上下两面同理。把三个方向的变化率相加得到散度，记作 ∇·D。其数值表示该点附近电位移的净向外通量与体积之比的极限。',
          "Apply the same calculation to the other two pairs of faces. Adding the three derivatives gives the divergence ∇·D, the limiting net outward displacement flux per unit volume at a point."
        ),
        tr(
          '把每个小体积的散度乘体积再相加，内部公共面的两次通量方向相反，逐对抵消，只剩外边界。这就是散度定理。再用高斯定律，把剩下的通量换成内部总电荷。',
          "Sum the divergence times the volume over all the small boxes. The flux on each internal face cancels with the flux on its neighbor, leaving just the outer boundary. This is the divergence theorem. Gauss’s law equates the remaining flux to the enclosed charge."
        ),
        tr(
          '这项等式对任意小体积都成立，因此在材料内部各点，电位移的散度等于当地的电荷密度。遇到有材料突变的界面，直接使用上面的积分形式。',
          "The equality holds for every small volume, so the divergence of D equals the local charge density in each material. At an abrupt material interface, apply the integral form."
        ),
        tr(
          '法拉第电磁感应定律说，随时间变化的磁感应强度 B 会产生环绕的电场。∇×E 表示电场在一点附近沿小闭合回路的环流强度。本题计算直流稳态，磁通量不随时间变化，因此闭合回路上的电场积分为零。',
          "Faraday’s law relates the circulation of the electric field to a changing magnetic flux. The curl ∇×E measures local circulation per unit area. In DC steady state the magnetic flux is constant, so the electric-field integral around a closed path is zero."
        ),
        tr(
          '闭合回路积分为零，从 A 到 B 沿不同路径得到相同的电势差。沿电场方向走，单位正电荷的电势能降低，所以积分前有负号。将一小段位移分别投影到 x、y、z 三个方向，就得到电势微小变化的两种写法。',
          "The potential difference between A and B is therefore independent of the path. A positive charge loses potential energy as it moves along the field, which gives the minus sign. Resolving a small displacement along x, y and z gives the two expressions for dψ."
        ),
        tr(
          '逐项比较 dx、dy、dz 的系数，得到电场 E 等于电势 ψ 的负梯度。梯度把三个方向的电势变化率排成一个向量，负号使电场指向电势下降的方向。在线性、各向同性的硅和氧化层中，D 等于介电常数 ε 乘 E。ε₀ 是真空介电常数，εᵣ 是相对介电常数。',
          "Matching the coefficients of dx, dy and dz gives E = −∇ψ. The gradient contains the three spatial derivatives of potential, so the electric field points downhill in potential. In linear, isotropic silicon and oxide, D = εE. The permittivity ε is the vacuum permittivity ε₀ times the relative permittivity εᵣ."
        )
      ],
      eqs: [
        String.raw`Q_{\Omega}=\iiint_\Omega\rho\,\mathrm dV,\qquad \mathrm d\mathbf A=\hat{\mathbf n}_{\rm out}\,\mathrm dA`,
        String.raw`\underbrace{\oiint_{\partial\Omega}\mathbf D\cdot\mathrm d\mathbf A}_{\text{${tr('净向外电位移通量', "net outward displacement flux")}}}=Q_{\Omega}`,
        String.raw`\begin{aligned}
          \Delta V&=\Delta x\,\Delta y\,\Delta z,\quad A_x=\Delta y\,\Delta z,\\
          \Delta\Phi_x&=\big[D_x(x+\Delta x)-D_x(x)\big]A_x,\\
          \lim_{\Delta x\to0}\frac{\Delta\Phi_x}{\Delta V}
          &=\lim_{\Delta x\to0}\frac{D_x(x+\Delta x)-D_x(x)}{\Delta x}
          =\frac{\partial D_x}{\partial x}.
        \end{aligned}`,
        String.raw`\nabla\cdot\mathbf D
          =\frac{\partial D_x}{\partial x}+\frac{\partial D_y}{\partial y}+\frac{\partial D_z}{\partial z}`,
        String.raw`\begin{aligned}
          \iiint_\Omega\nabla\!\cdot\!\mathbf D\,\mathrm dV
          &=\oiint_{\partial\Omega}\mathbf D\cdot\mathrm d\mathbf A\\
          &=\iiint_\Omega\rho\,\mathrm dV.
        \end{aligned}`,
        String.raw`\forall\,\Omega:\quad \iiint_\Omega(\nabla\!\cdot\!\mathbf D-\rho)\,\mathrm dV=0
        \quad\Longrightarrow\quad \nabla\!\cdot\!\mathbf D=\rho.`,
        String.raw`\nabla\!\times\!\mathbf E=-\frac{\partial\mathbf B}{\partial t},\qquad
        \frac{\partial\mathbf B}{\partial t}=0\quad\Longrightarrow\quad\nabla\!\times\!\mathbf E=0.`,
        String.raw`\begin{aligned}
          \psi(B)-\psi(A)&=-\int_A^B\mathbf E\cdot\mathrm d\boldsymbol\ell,\\
          \mathrm d\psi&=-E_x\,\mathrm dx-E_y\,\mathrm dy-E_z\,\mathrm dz,\\
          \mathrm d\psi&=\frac{\partial\psi}{\partial x}\,\mathrm dx+
          \frac{\partial\psi}{\partial y}\,\mathrm dy+\frac{\partial\psi}{\partial z}\,\mathrm dz.
        \end{aligned}`,
        String.raw`\boxed{\mathbf E=-\nabla\psi},\qquad
        \mathbf D=\varepsilon\mathbf E=-\varepsilon\nabla\psi,\qquad \varepsilon=\varepsilon_0\varepsilon_r`
      ]
    },
    {
      title: tr(
        '二维泊松方程',
        "The two-dimensional Poisson equation"
      ),
      notes: [
        tr(
          '用电势表达的 D 替换高斯定律中的 D，就得到泊松方程。给定内部电荷和接触边界电势，这个方程确定电势如何分布。硅中的 ρ 又随载流子浓度变化，因此后面还要与输运方程一起求解。',
          "Substituting D = −ε∇ψ into Gauss’s law gives Poisson’s equation. Given the charge and the boundary conditions, it determines the electrostatic potential. In silicon, the charge also depends on carrier concentrations, so the DC solver couples this equation to the transport equations."
        ),
        tr(
          '本模型沿源到漏取 x，从硅表面向下取 y，垂直剖面的器件宽度方向为 z。假设结构、电极电压和各物理量沿 z 均匀，沿该方向的电势变化率就是零。',
          "The x axis points along the channel toward the drain, y points into the silicon, and z runs across the device width, perpendicular to the cross-section. The structure, terminal biases and physical fields are uniform along z, so the potential derivative in that direction vanishes."
        ),
        tr(
          '把散度和梯度按 x、y 分量展开。先求各方向的电势变化率，再乘当地的 ε，最后求这一乘积沿同方向的变化率。这样写，硅和氧化层可以使用各自的介电常数。',
          "Expand the gradient and divergence along x and y. In each direction, multiply the potential gradient by the local permittivity before differentiating the product. Silicon and oxide can then have different permittivities."
        ),
        tr(
          '当前器件取硅的相对介电常数 11.7、二氧化硅 3.9。电位移相同时，介电常数越小，所需电场越强。这会影响外加栅压在两种材料中怎样分配。',
          "In this example the relative permittivities are 11.7 for silicon and 3.9 for silicon dioxide. For the same displacement, a lower permittivity requires a stronger electric field. This affects how the applied gate voltage divides between the two materials."
        ),
        tr(
          '在每种均匀材料内部，ε 是常数，可以移到导数外。二阶导数度量电势曲线弯曲的程度。硅内的弯曲由净电荷决定。模型令氧化层的体电荷为零，所以它满足拉普拉斯方程。氧化层内的电场由边界电势决定。',
          "Inside each uniform material, ε is constant. The second derivatives measure the curvature of the potential. In silicon the net charge sets this curvature. The model assigns zero volume charge to the oxide, where the potential obeys Laplace’s equation and the boundary potentials determine the field."
        )
      ],
      eqs: [
        String.raw`\nabla\!\cdot\!\mathbf D=\rho\quad\Longrightarrow\quad
          -\nabla\!\cdot\!(\varepsilon\nabla\psi)=\rho`,
        String.raw`\frac{\partial\psi}{\partial z}=0,\qquad
          \nabla\psi=\left(\frac{\partial\psi}{\partial x},\frac{\partial\psi}{\partial y},0\right)`,
        String.raw`\frac{\partial}{\partial x}\!\left(\varepsilon\frac{\partial\psi}{\partial x}\right)+
          \frac{\partial}{\partial y}\!\left(\varepsilon\frac{\partial\psi}{\partial y}\right)=-\rho`,
        String.raw`\varepsilon_{\rm Si}=11.7\varepsilon_0,\qquad
          \varepsilon_{\rm ox}=3.9\varepsilon_0`,
        String.raw`\begin{aligned}
          \text{${tr('硅区内部', "in silicon")}}\quad
          \frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}
          &=-\frac{q}{\varepsilon_{\rm Si}}(p-n+C),\\[4pt]
          \text{${tr('氧化层内部', "in the oxide")}}\quad
          \frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}
          &=0.
        \end{aligned}`
      ]
    }
  ],
  fv: [
    {
      title: tr(
        '控制体上的高斯定律',
        "Gauss’s law on a control volume"
      ),
      notes: [
        tr(
          '程序把二维截面划成小矩形，网格线经过材料界面和掺杂区边缘。任选中心记为 P 的一格作为控制体 Ωₚ。格宽乘格高为面积 Aₚ，ρₚ 表示格内平均电荷密度。离散时用格心的载流子浓度和本格净掺杂近似这个平均量。',
          "The rectangular mesh follows material interfaces and doping boundaries. Select a cell Ωₚ with center P. Its width times its height gives its area Aₚ. The discretization approximates the average charge density ρₚ using the carrier concentrations at the center and the cell’s net doping."
        ),
        tr(
          '把三维小盒子沿 z 的宽度约去，得到每单位器件宽度的关系。左侧 ρₚAₚ 是格内每米宽度所含电荷。由散度定理，它等于穿过矩形边界的净向外电位移通量。积分中的 dℓ 表示边上的一小段长度。',
          "Divide the three-dimensional balance by the device width along z. The product ρₚAₚ gives the charge per unit width. By the divergence theorem it equals the net outward displacement flux through the rectangle’s boundary per unit width. The line element dℓ measures length along an edge."
        ),
        tr(
          'f 表示矩形的一条边。边通量只计通过这条边的电位移通量，先取朝边外的分量，再沿边长相加。单位为库仑每米。载流子运动产生的电流用另一物理量 J 表示，单位是安培每平方米。',
          "For each face f, integrate the outward normal component of D along the edge. The displacement flux per unit device width has units of C/m. Carrier current density J has units of A/m²."
        ),
        tr(
          '把东 E、西 W、北 N、南 S 四条边的带符号通量相加，必须得到格内电荷。若 P 格带正净电荷，向外通量的总量大于向内通量的总量。',
          "The signed fluxes through the east, west, north and south faces must sum to the cell charge per unit width. A cell with positive net charge has more outward than inward displacement flux."
        )
      ],
      eqs: [
        String.raw`A_P=\Delta x_P\Delta y_P,\qquad
          \rho_P=\frac{1}{A_P}\iint_{\Omega_P}\rho\,\mathrm dA`,
        String.raw`\begin{aligned}
          \rho_P A_P
          &=\iint_{\Omega_P}\rho\,\mathrm dA\\
          &=\iint_{\Omega_P}\nabla\!\cdot\!\mathbf D\,\mathrm dA\\
          &=\oint_{\partial\Omega_P}\mathbf D\cdot\hat{\mathbf n}_{\rm out}\,\mathrm d\ell.
        \end{aligned}`,
        String.raw`F_{P,f}=\int_f\mathbf D\cdot\hat{\mathbf n}_{\rm out}\,\mathrm d\ell,\qquad
          [F_{P,f}]=\mathrm{C/m}`,
        String.raw`\boxed{F_{P,E}+F_{P,W}+F_{P,N}+F_{P,S}=\rho_PA_P}`
      ]
    },
    {
      title: tr(
        '相邻网格与介质界面',
        "Adjacent cells and dielectric interfaces"
      ),
      notes: [
        tr(
          '取相邻两格，从 P 格心沿垂直公共边的方向走到 j 格心。先走 dₚ 到公共边 f，再走 dⱼ 到另一格心。两段半格距离之和是格心距，L（下标 f）是公共边长。非均匀网格中两段距离可以不同。',
          "Follow the normal to the shared face from cell center P to neighboring center j. The distances to the face are dₚ and dⱼ, and their sum is the center-to-center distance. L with subscript f denotes the face length. On a nonuniform mesh, the two distances can differ."
        ),
        tr(
          '公共边上电势连续，记作该边的电势 ψ（下标 f）。用跨越界面的极薄盒子应用高斯定律，可得两侧电位移法向分量之差等于面电荷密度 σ（下标 f）。本模型取界面面电荷密度为零，两侧电位移的法向分量相等。两个分量都以从 P 指向 j 为正。',
          "The potential is continuous at the face, with value ψf. Applying Gauss’s law to a thin box straddling the interface relates the jump in normal displacement to the interface charge density σf. This model sets σf to zero. The normal displacement is therefore continuous, using the direction from P toward j on both sides."
        ),
        tr(
          '用两端电势差除以距离，近似每段半格内的法向电势斜率。乘以负的介电常数，就得到法向电位移。两段共享同一个法向电位移，但使用各自材料的 ε，所以斜率可以不同。',
          "Approximate the normal potential gradient on each side by a potential difference divided by its distance to the face. Multiplication by the negative local permittivity gives normal displacement. The two sides have equal normal displacement, but different permittivities can give different potential slopes."
        ),
        tr(
          '把上一式分别乘以两段半格的距离，再除以各自的介电常数，得到两段电压降。将它们相加，中间未知的界面电势正好消掉，只剩两个格心的电势差。',
          "Multiplying the common normal displacement by each distance and dividing by the corresponding permittivity gives the two voltage drops. Adding them eliminates the unknown interface potential and leaves the difference between the cell-center potentials."
        ),
        tr(
          '将总电势差的系数整理，并乘公共边长，得到这条边的权重 w。边越长，通量越大。在同样的格心距下，低介电常数那段越厚，通量越小。这个权重同时适用于硅与硅、硅与氧化层的公共边。',
          "Collect the coefficient relating flux to the potential difference and include the face length to obtain the weight w. A longer face carries more flux. At a fixed center-to-center distance and potential difference, a thicker layer of lower permittivity reduces the flux. The same weight applies at silicon–silicon and silicon–oxide faces."
        ),
        tr(
          '现在只要知道两格的电势，就能算出由 P 向 j 的通量。反过来从 j 计算同一条边，电势差交换顺序，通量正好反号，这保证了公共边的通量守恒。',
          "The two cell potentials now determine the flux from P toward j. Evaluating the same face from j reverses the potential difference and the flux, so the shared face conserves flux exactly."
        ),
        tr(
          '若一条边直接接理想电极，已知量是边上的接触电势，距离只取 P 到边的半格。其余规定电绝缘的外边界取法向电位移为零。',
          "At an ideal electrode, use the prescribed contact potential at the face and the center-to-face distance. At the remaining insulating outer boundaries, set the normal displacement to zero."
        )
      ],
      eqs: [
        String.raw`P\ \xrightarrow{\ d_P\ }\ f\ \xrightarrow{\ d_j\ }\ j,\qquad
          d_{Pj}=d_P+d_j,\qquad L_f=|f|`,
        String.raw`\psi_{f,P}=\psi_{f,j}=\psi_f,\qquad
          D_{j,\perp}-D_{P,\perp}=\sigma_f=0`,
        String.raw`\begin{aligned}
          D_{f,\perp}&=D_{P,\perp}=D_{j,\perp},\\
          D_{f,\perp}&=-\varepsilon_P\frac{\psi_f-\psi_P}{d_P}
          =-\varepsilon_j\frac{\psi_j-\psi_f}{d_j}.
        \end{aligned}`,
        String.raw`\begin{aligned}
          \psi_P-\psi_f&=D_{f,\perp}\,d_P/\varepsilon_P,\\
          \psi_f-\psi_j&=D_{f,\perp}\,d_j/\varepsilon_j,\\
          \psi_P-\psi_j&=D_{f,\perp}(d_P/\varepsilon_P+d_j/\varepsilon_j).
        \end{aligned}`,
        String.raw`\boxed{w_{Pj}=\frac{L_f}{d_P/\varepsilon_P+d_j/\varepsilon_j}}`,
        String.raw`F_{P,f}=D_{f,\perp}L_f=w_{Pj}(\psi_P-\psi_j)`,
        String.raw`\begin{aligned}
          \text{${tr('定势接触', "fixed-potential contact")}}\quad F_{P,f}&=\frac{\varepsilon_PL_f}{d_P}(\psi_P-\psi_{\rm contact}),\\
          \text{${tr('零通量边界', "zero-flux boundary")}}\quad F_{P,f}&=0.
        \end{aligned}`
      ]
    },
    {
      title: tr(
        '均匀网格的五点公式',
        "The five-point stencil on a uniform grid"
      ),
      stencil: true,
      notes: [
        tr(
          '图中 P 是中心格，N、E、S、W 与它各共享一条边。先取容易手算的情形，五格为同一种材料，每一格宽 Δx、高 Δy。程序在非均匀网格上使用前面的通用权重。',
          "Cell P shares a face with each of N, E, S and W. For this example all five cells have the same permittivity, width Δx and height Δy. The solver uses the general face weights on a nonuniform mesh."
        ),
        tr(
          '东西公共边长 Δy，两格中心相距 Δx。南北公共边长 Δx，格心距是 Δy。代入权重公式，同一方向的两条边具有相同的权重。',
          "The east and west faces have length Δy and center spacing Δx. The north and south faces have length Δx and center spacing Δy. Each pair therefore shares a common weight."
        ),
        tr(
          '先把东、西两边的通量相加，P 格的电势出现两次，得到 2ψₚ−ψᴇ−ψᴡ。再对南、北两边做同样的事。这样就把四条边归为两个坐标方向。',
          "Adding the east and west fluxes counts the potential at P twice, giving 2ψₚ−ψᴇ−ψᴡ. The north and south fluxes give a second pair of terms along y."
        ),
        tr(
          '将这两组通量之和设为 ρₚAₚ，再除以 −εΔxΔy，就得到两个二阶差商。格心两侧的电势若恰好落在一条直线上，该方向的差商为零。这就是格点上电势弯曲程度的近似。',
          "Set the sum of these fluxes equal to ρₚAₚ and divide by −εΔxΔy. The two resulting second differences approximate the curvature along x and y. A linear potential profile along either axis gives zero curvature along that axis."
        ),
        tr(
          '求和符号表示逐个遍历与 P 共边的相邻格，把含 ψₚ 的项提到同一侧，再除以总权重，就得到格心电势。给定电荷时可据此逐格更新。在耦合直流求解中，每轮迭代都按当前的载流子浓度更新 ρₚ。',
          "The sum runs over the face neighbors of P. Collect the terms containing ψₚ and divide by the sum of the weights to obtain the center potential. For a prescribed charge this gives a cell-by-cell update. In a coupled DC solve, each iteration recalculates ρₚ using the current carrier concentrations."
        ),
        tr(
          '取正方形格，四个权重相等。若 P 格电中性，格心电势就是四邻的平均值。若带正净电荷，格心电势会比这个平均值高。h 是正方形边长。',
          "For a square cell of side h, all four weights are equal. A neutral cell takes the mean potential of its four neighbors. A positive net charge raises the center potential above that mean."
        ),
        tr(
          '以均匀材料中的中性正方形控制体为例。东侧 0.4 V、西侧 0 V、南北各 0.2 V。中心为 0.2 V，东西两边的通量大小相等、符号相反，南北通量各为零，四边之和恰等于格内净电荷。',
          "For a neutral square cell in a uniform material, take 0.4 V on the east, 0 V on the west and 0.2 V on both the north and south. The center potential is 0.2 V. The east and west fluxes cancel, and the north and south fluxes vanish. Their sum equals the zero enclosed charge."
        ),
        tr(
          '主程序先用一个独立静电算例检查网格。令体电荷为零，栅极给 1 V，其他电极给 0 V。按加权平均式逐格计算，刚更新的邻格电势立即参与下一格计算，称为高斯–赛德尔迭代。扫完一遍所有格子后检查最大的电势改变量，满足式中条件就输出 potential.csv。后面的器件平衡态会另行联立求解。',
          "The example first checks the mesh with a separate electrostatic calculation. It uses zero volume charge, 1 V at the gate and 0 V at the other contacts. A Gauss–Seidel sweep updates each cell using the most recent neighbor potentials. When the largest potential change in a sweep meets the tolerance below, the program writes potential.csv. The equilibrium device calculation then solves the coupled equations."
        )
      ],
      eqs: [
        String.raw`A_P=\Delta x\Delta y,\quad \varepsilon_j=\varepsilon_P=\varepsilon`,
        String.raw`\begin{aligned}
          w_{PE}=w_{PW}&=\frac{\Delta y}{(\Delta x/2+\Delta x/2)/\varepsilon}
          =\varepsilon\frac{\Delta y}{\Delta x},\\
          w_{PN}=w_{PS}&=\frac{\Delta x}{(\Delta y/2+\Delta y/2)/\varepsilon}
          =\varepsilon\frac{\Delta x}{\Delta y}.
        \end{aligned}`,
        String.raw`\begin{aligned}
          F_{P,E}+F_{P,W}&=\varepsilon\frac{\Delta y}{\Delta x}(2\psi_P-\psi_E-\psi_W),\\
          F_{P,N}+F_{P,S}&=\varepsilon\frac{\Delta x}{\Delta y}(2\psi_P-\psi_N-\psi_S).
        \end{aligned}`,
        String.raw`\frac{\psi_E-2\psi_P+\psi_W}{\Delta x^2}
          +\frac{\psi_N-2\psi_P+\psi_S}{\Delta y^2}
          =-\frac{\rho_P}{\varepsilon}`,
        String.raw`\begin{aligned}
          \sum_jw_{Pj}(\psi_P-\psi_j)&=\rho_PA_P,\\
          \psi_P\sum_jw_{Pj}&=\rho_PA_P+\sum_jw_{Pj}\psi_j,\\
          \psi_P&=\frac{\rho_PA_P+\sum_jw_{Pj}\psi_j}{\sum_jw_{Pj}}.
        \end{aligned}`,
        String.raw`\Delta x=\Delta y=h\quad\Longrightarrow\quad
          \psi_P=\frac{\psi_E+\psi_W+\psi_N+\psi_S}{4}+\frac{\rho_Ph^2}{4\varepsilon}.`,
        String.raw`\begin{aligned}
          \rho_P&=0,\quad \psi_P=\tfrac14(0.4+0+0.2+0.2)\,\mathrm V=0.2\,\mathrm V,\\
          F_{P,E}&=-\varepsilon(0.2\,\mathrm V),\qquad F_{P,W}=+\varepsilon(0.2\,\mathrm V),\\
          F_{P,N}&=F_{P,S}=0,\qquad \sum_f F_{P,f}=0.
        \end{aligned}`,
        String.raw`\rho=0,\qquad \max_P|\psi_P^{(k+1)}-\psi_P^{(k)}|<10^{-10}\,\mathrm V.`
      ]
    }
  ]
};
