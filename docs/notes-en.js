const englishNotes = [
  {
    title: 'Charge density and Poisson’s equation',
    steps: [
      ['Electrons and ionized acceptors carry negative charge. Holes and ionized donors carry positive charge. For fully ionized dopants, the net charge density is',
        String.raw`\rho=q(p-n+N_D-N_A).`],
      ['Gauss’s law relates charge to electric displacement. Substituting the electrostatic potential gives Poisson’s equation.',
        String.raw`\nabla\cdot\mathbf D=\rho,\quad \mathbf D=\varepsilon\mathbf E,\quad \mathbf E=-\nabla\psi,\qquad \nabla\cdot(\varepsilon\nabla\psi)=-\rho.`],
      ['The gradient collects the spatial derivatives of a scalar. The divergence sums the normal derivatives of a vector. In two dimensions with uniform permittivity,',
        String.raw`\nabla\psi=(\partial_x\psi,\partial_y\psi,\partial_z\psi),\quad \nabla\cdot\mathbf A=\partial_x A_x+\partial_y A_y+\partial_z A_z,`,
        String.raw`\partial_{xx}\psi+\partial_{yy}\psi=-\frac{q}{\varepsilon}(p-n+N_D-N_A).`],
      ['A particle of charge Q has electrostatic energy Qψ. For an electron, the intrinsic energy level shifts by −qψ. With the same reference energy for both quasi-Fermi potentials,',
        String.raw`E_i=E_{i0}-q\psi,\quad \varphi_n=\frac{E_{i0}-E_{Fn}}{q},\quad \varphi_p=\frac{E_{i0}-E_{Fp}}{q}.`]
    ]
  },
  {
    title: 'Carrier concentrations and drift–diffusion currents',
    steps: [
      ['In a nondegenerate semiconductor, the electron and hole quasi-Fermi levels determine the carrier concentrations. The band sketch places the conduction band edge above the intrinsic level and the valence band edge below it.',
        String.raw`n=n_i\exp\!\left(\frac{E_{Fn}-E_i}{k_BT}\right),\qquad p=n_i\exp\!\left(\frac{E_i-E_{Fp}}{k_BT}\right).`],
      ['Substitute the energy levels from the preceding page. At 300 K the thermal voltage is approximately 25.852 mV.',
        String.raw`V_T=\frac{k_BT}{q},\qquad n=n_i e^{(\psi-\varphi_n)/V_T},\quad p=n_i e^{(\varphi_p-\psi)/V_T}.`],
      ['Current density equals carrier charge times number density times mean velocity. Electrons drift against the electric field and holes drift with it. Both drift currents point along the field.',
        String.raw`\mathbf J_{n,\mathrm{drift}}=qn\mu_n\mathbf E,\qquad \mathbf J_{p,\mathrm{drift}}=qp\mu_p\mathbf E.`],
      ['Fick’s law gives the diffusive particle flux down the concentration gradient. Multiply that flux by the signed carrier charge and add drift to obtain conventional current.',
        String.raw`\boldsymbol\Gamma_n=-D_n\nabla n,\quad\boldsymbol\Gamma_p=-D_p\nabla p,`,
        String.raw`\mathbf J_n=-q\mu_n n\nabla\psi+qD_n\nabla n,\qquad \mathbf J_p=-q\mu_p p\nabla\psi-qD_p\nabla p.`],
      ['The Einstein relations give the diffusion coefficients at the specified temperature.',
        String.raw`D_n=\mu_n V_T,\qquad D_p=\mu_p V_T.`]
    ]
  },
  {
    title: 'Continuity and the finite-volume balance',
    steps: [
      ['In a small region at steady state with no generation or recombination, the incoming and outgoing currents balance for each carrier.',
        String.raw`\nabla\cdot\mathbf J_n=0,\qquad \nabla\cdot\mathbf J_p=0.`],
      ['Substitute the drift–diffusion currents and solve the two continuity equations together with Poisson’s equation.',
        String.raw`\nabla\cdot(-\mu_n n\nabla\psi+D_n\nabla n)=0,\qquad \nabla\cdot(-\mu_p p\nabla\psi-D_p\nabla p)=0,`,
        String.raw`\nabla\cdot(\varepsilon\nabla\psi)=-q(p-n+N_D-N_A).`],
      ['Integrate Poisson’s equation over cell P. The divergence theorem turns the area integral into a flux integral around its boundary, with the unit normal pointing outward.',
        String.raw`\oint_{\partial\Omega_P}\varepsilon\nabla\psi\cdot\hat{\mathbf n}\,d\ell=-\int_{\Omega_P}\rho\,dA\approx-\rho_PA_P.`],
      ['For a face of length L shared by cells P and j, the two center-to-face distances and permittivities determine the face weight.',
        String.raw`\sum_j w_{Pj}(\psi_P-\psi_j)=\rho_PA_P,\qquad w_{Pj}=\frac{L_{Pj}}{d_P/\varepsilon_P+d_j/\varepsilon_j}.`]
    ]
  },
  {
    title: 'The five-point Poisson stencil',
    steps: [
      ['Split the boundary integral into the east, west, north and south faces of the rectangular cell. The west face has the opposite outward normal to the east face.',
        String.raw`F_E=\varepsilon\frac{\psi_E-\psi_P}{\Delta x}\Delta y,\quad F_W=-\varepsilon\frac{\psi_P-\psi_W}{\Delta x}\Delta y,`,
        String.raw`F_N=\varepsilon\frac{\psi_N-\psi_P}{\Delta y}\Delta x,\quad F_S=\varepsilon\frac{\psi_S-\psi_P}{\Delta y}\Delta x.`],
      ['On a uniform rectangular mesh with uniform permittivity, combine the four face fluxes. The cell area is Δx Δy.',
        String.raw`\varepsilon\frac{\Delta y}{\Delta x}(\psi_E+\psi_W-2\psi_P)+\varepsilon\frac{\Delta x}{\Delta y}(\psi_N+\psi_S-2\psi_P)=-\rho_P A_P.`],
      ['Collect the coefficients of the center potential and express its value in terms of the neighboring potentials and the cell charge.',
        String.raw`w_{PE}=w_{PW}=\varepsilon\frac{\Delta y}{\Delta x},\qquad w_{PN}=w_{PS}=\varepsilon\frac{\Delta x}{\Delta y},`,
        String.raw`\psi_P=\frac{\rho_P A_P+\sum_j w_{Pj}\psi_j}{\sum_j w_{Pj}}=\frac{\rho_P}{2\varepsilon(1/\Delta x^2+1/\Delta y^2)}+\frac{\sum_j w_{Pj}\psi_j}{\sum_j w_{Pj}}.`]
    ]
  },
  {
    title: 'Electron transport between adjacent cell centers',
    steps: [
      ['Integrate the electron continuity equation over the control volume. The four outward current densities, each multiplied by its face length, sum to zero per unit device width.',
        String.raw`\int_{\Omega_P}\nabla\cdot\mathbf J_n\,dA=\oint_{\partial\Omega_P}\mathbf J_n\cdot\hat{\mathbf n}\,d\ell=0,\qquad \sum_{f\in\{E,W,N,S\}} J_{n,f} L_f=0.`],
      ['The Scharfetter–Gummel discretization uses the potentials and carrier densities at cells i and j. Assume the potential varies linearly over their center spacing.',
        String.raw`\psi(x)=\psi_i+\frac{\psi_j-\psi_i}{d_{ij}}x,\quad \Delta u=\frac{\psi_j-\psi_i}{V_T},\quad a=\frac{\Delta u}{d_{ij}}.`],
      ['Along the link, use the Einstein relation to express mobility in terms of diffusivity. Treating the link current as constant gives a first-order linear equation for the electron density.',
        String.raw`J_n=qD_n\frac{dn}{dx}-q\mu_n n\frac{d\psi}{dx}=qD_n\!\left(\frac{dn}{dx}-\frac{n}{V_T}\frac{d\psi}{dx}\right),`,
        String.raw`\frac{dn}{dx}-an=\frac{J_n}{qD_n}.`]
    ]
  },
  {
    title: 'Integrating factor and the Bernoulli function',
    steps: [
      ['Multiply the electron equation by the integrating factor and integrate between the two cell centers, with d equal to their separation.',
        String.raw`\frac{d}{dx}(n e^{-ax})=\frac{J_n}{qD_n}e^{-ax},\qquad n_j e^{-ad}-n_i=\frac{J_n}{qD_n}\frac{1-e^{-ad}}{a}.`],
      ['Solve for the current, substitute ad = Δu and multiply the numerator and denominator by exp(Δu).',
        String.raw`J_n=\frac{qD_n}{d}\frac{\Delta u(n_je^{-\Delta u}-n_i)}{1-e^{-\Delta u}}=\frac{qD_n}{d}\frac{\Delta u(n_j-n_i e^{\Delta u})}{e^{\Delta u}-1}.`],
      ['Introduce the Bernoulli function and its limiting value at zero. Its two weights give the conventional electron and hole currents directed from i to j.',
        String.raw`B(x)=\frac{x}{e^x-1},\quad B(0)=1,\quad B(-x)=e^x B(x),`,
        String.raw`J_{n,ij}=\frac{qD_n}{d_{ij}}[n_j B(\Delta u)-n_i B(-\Delta u)],\qquad J_{p,ij}=\frac{qD_p}{d_{ij}}[p_i B(\Delta u)-p_j B(-\Delta u)].`]
    ]
  }
];
