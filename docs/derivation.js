'use strict';
(() => {
  const chapters = [
    {id:'poisson', title:tr('空间电荷与泊松方程', "Space charge and Poisson’s equation"), short:tr('电荷', "Charge"), steps:poissonMath.physics,
      lead:tr('给定栅极电压后，硅表面和衬底内部的电势通常不同。要确定电势随位置的变化，先计算单位体积内的净电荷，再由高斯定律建立电荷密度与电势之间的关系。', "Under gate bias, the electrostatic potential at the silicon surface generally differs from that in the bulk. The local net charge per unit volume determines the spatial variation of the potential through Gauss’s law.")},
    {id:'transport', title:tr('载流子与漂移扩散', "Carriers and drift–diffusion transport"), short:tr('输运', "Carriers"), steps:transportMath.carriers,
      lead:tr('泊松方程中的电子浓度和空穴浓度随偏压变化。本节先由能级和温度求两种载流子的浓度，再分别计算电场引起的漂移电流和浓度梯度引起的扩散电流。', "The electron and hole densities in Poisson’s equation vary with bias. Carrier statistics relate each density to energy levels and temperature. The electric field drives drift current, while carrier-density gradients drive diffusion current.")},
    {id:'finite-volume', title:tr('有限体积离散', "Finite-volume discretization"), short:tr('体积法', "Mesh"), steps:poissonMath.fv,
      lead:tr('本例网格横向划 48 列，硅中纵向划 48 层，栅氧厚度方向划 6 层。网格线经过硅氧界面和源漏结边缘，靠近硅表面的 10 nm 内进一步细分，以分辨很薄的反型层。每个格心存一组未知量。对每个控制体内的泊松方程积分，可将电势的空间导数写成相邻格心电势之间的代数关系。', "The example mesh has 48 columns, with 48 layers in silicon and 6 through the gate oxide. Grid lines coincide with the silicon–oxide interface and the edges of the source and drain junctions. Finer spacing within 10 nm of the silicon surface resolves the thin inversion layer. Each cell center holds one set of unknowns. Integrating Poisson’s equation over each control volume relates its center potential to those of the neighboring cells.")},
    {id:'continuity', title:tr('电流连续性', "Current continuity"), short:tr('连续性', "Balance"), steps:transportMath.flux.slice(0,1),
      lead:tr('取同一个控制体，在一段时间内记录穿过各边的粒子数。粒子数的变化取决于边界的净流入，以及控制体内部的产生和复合。由此可分别建立电子和空穴的连续性方程。', "Over a fixed time interval, count the particles crossing the faces of a control volume. The change in the number of carriers equals the net inflow plus generation minus recombination within the cell. Applying this balance separately to electrons and holes gives the two continuity equations.")},
    {id:'face-current', title:tr('相邻网格的电流', "Current between adjacent cells"), short:tr('格间流', "Flux"), steps:transportMath.flux.slice(1),
      lead:tr('电流连续性给出了四条边上电流之和。为求其中一条边的电流，在两侧格心之间取一段直线，以两端的电势和载流子浓度作为边界值，沿该线段积分漂移扩散方程。', "Current continuity constrains the sum over the four faces. To find the current through a single face, integrate the drift–diffusion equation along the line joining the two cell centers, using their potentials and carrier densities as endpoint values.")},
    {id:'boundary', title:tr('接触与边界条件', "Contacts and boundary conditions"), short:tr('边界', "Contacts"), steps:solverMath.slice(0,2),
      lead:tr('器件边缘的控制体可能与电极相接，也可能与绝缘表面相邻。前者由端电压确定接触条件，后者由法向通量确定边界条件。下面依次写出源、漏、衬底和栅极的处理方法。', "A boundary cell can meet an electrode or an insulating surface. Terminal voltages set the electrode potentials, while specified normal fluxes define the insulating boundaries. The source, drain, body and gate each have their own contact conditions.")},
    {id:'newton', title:tr('自洽求解', "Self-consistent solution"), short:tr('迭代', "Newton"), steps:solverMath.slice(2,5),
      lead:tr('给定各格心电势和准费米势的初值，可求得载流子浓度和各边通量。将这些量代回离散方程，等号两侧的差称为残差。程序根据残差逐步修正各格心的三个势。', "A trial electrostatic potential and two quasi-Fermi potentials at each cell center determine the carrier concentrations and face fluxes. Substituting these values into each discrete equation gives a residual, the difference between its two sides. The solver updates the three potentials to reduce the residuals.")},
    {id:'drain-current', title:tr('漏极电流的计算', "Drain current"), short:tr('漏极', "Drain"), steps:solverMath.slice(5)},
    {id:'readout', title:tr('器件特性的提取', "Extracting device characteristics"), short:tr('读数', "Metrics"), steps:deviceLesson.readout}
  ];
  const nav=document.querySelector('.chapter-nav');
  const content=document.querySelector('.chapters');
  function add(parent, tag, className, label) {
    const node=document.createElement(tag);
    if(className) node.className=className;
    if(label) node.textContent=label;
    parent.appendChild(node);
    return node;
  }
  for(const chapter of chapters) {
    const link=add(nav,'a','',chapter.title);
    link.href='#'+chapter.id;
    const section=add(content,'section','math-chapter');
    section.id=chapter.id;
    add(section,'h3','',chapter.title);
    if(chapter.lead) add(section,'p','chapter-lead',chapter.lead);
    for(const step of chapter.steps){
      const group=add(section,'div','math-step');
      if(step.lead) add(group,'p','step-lead',step.lead);
      if(step.table) {
        const table=add(add(group,'div','table-scroll'),'table','reading-table');
        table.setAttribute('aria-label',tr('栅下同一网格与漏极在两个工作点的计算结果', "Local quantities beneath the gate and total drain current at two operating points"));
        const header=add(add(table,'thead'),'tr');
        for(const label of step.table[0]) add(header,'th','',label).scope='col';
        const body=add(table,'tbody');
        for(const values of step.table.slice(1)) {
          const tr=add(body,'tr');
          for(const value of values) add(tr,'td','',value);
        }
      }
      for(const [index,latex] of step.eqs.entries()){
        let row=group;
        if(step.stencil && index===0){
          row=add(group,'div','stencil-row');
          const grid=add(row,'img','stencil-grid');
          grid.alt=tr('中心格 P 与北 N、东 E、南 S、西 W 四个相邻网格共边', "Cell P shares faces with its north, east, south and west neighbors, N, E, S and W.");
          grid.src='stencil.svg';
        }
        const box=add(row,'div','formula');
        katex.render(latex,box,{displayMode:true,throwOnError:true,strict:'ignore'});
        add(group,'p','formula-note',step.notes[index]);
      }
    }
  }
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const titles = links.map(link => link.textContent);
  const shortTitles = chapters.map(chapter => chapter.short);
  const englishRailTitles = ['Space charge', 'Transport', 'Finite volume', 'Continuity',
    'Face current', 'Boundaries', 'Newton solver', 'Drain current', 'Device metrics'];
  const narrow = matchMedia('(max-width:540px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const labels = links.map((link, i) => {
    link.setAttribute('aria-label', titles[i]);
    link.title = titles[i];
    link.textContent = '';
    add(link, 'span', 'wheel-number', String(i + 1).padStart(2, '0')).ariaHidden = 'true';
    return add(link, 'span', 'wheel-title', titles[i]);
  });
  let active = -1, position = 0, animation = 0, lastTime = 0;
  let focusAfterJump = null;
  let inset = 0, rx = 0, ry = 0;
  function drawWheel() {
    links.forEach((link, i) => {
      const distance = i - position;
      const away = Math.abs(distance);
      const shown = away < 3.45;
      link.style.visibility = shown ? 'visible' : 'hidden';
      if (!shown) return;
      const angle = distance * .41;
      const x = inset - rx * (1 - Math.cos(angle));
      const y = ry * Math.sin(angle);
      const opacity = Math.max(0, 1 - .15 * away) * Math.min(1, (3.45 - away) / .5);
      link.style.opacity = opacity;
      link.style.transform = 'translate(' + x + 'px,calc(-50% + ' + y + 'px)) scale(' + (1 - .055 * away) + ')';
      link.style.zIndex = String(10 - Math.round(away));
      if(focusAfterJump === link && away < .5){
        link.focus({preventScroll:true});
        focusAfterJump = null;
      }
    });
  }
  function measureWheel() {
    const compact = narrow.matches;
    inset = compact ? 5 : 14;
    rx = compact ? 7 : 22;
    ry = nav.clientHeight * .45;
    nav.style.setProperty('--inset', inset + 'px');
    nav.style.setProperty('--rx', rx + 'px');
    nav.style.setProperty('--ry', ry + 'px');
    nav.style.setProperty('--arc-right', (inset + (compact ? (nav.clientWidth - inset)/2 : 12)) + 'px');
    labels.forEach((label,i) => label.textContent = compact ? shortTitles[i] : tr(titles[i], englishRailTitles[i]));
    drawWheel();
  }
  function spin(now) {
    animation = 0;
    const dt = lastTime ? Math.min(50, now - lastTime) : 16;
    lastTime = now;
    position += (active - position) * (1 - Math.exp(-dt / 72));
    if (Math.abs(active - position) < .003 || reduceMotion.matches) position = active;
    drawWheel();
    if (position !== active) animation = requestAnimationFrame(spin);
  }
  function activate(index) {
    if(index === active) return;
    const first = active === -1;
    active = index;
    links.forEach((link, i) => {
      link.tabIndex = i === index ? 0 : -1;
      if(i === index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if(first || reduceMotion.matches){position = index;drawWheel();}
    else if(!animation){lastTime=0;animation=requestAnimationFrame(spin);}
  }
  function trackPage() {
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .3);
    activate(bottom ? sections.length - 1 : Math.max(0,index));
  }
  let queued = false;
  function queueTrack(){
    if(queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false;trackPage(); });
  }
  function jump(index, keyboard = false) {
    if (index < 0 || index >= links.length) return;
    focusAfterJump = keyboard ? links[index] : null;
    links[index].click();
    if(keyboard && index === active && position === active){
      links[index].focus({preventScroll:true});
      focusAfterJump = null;
    }
  }
  nav.addEventListener('keydown', e => {
    const index = {ArrowUp:active-1,ArrowDown:active+1,Home:0,End:links.length-1}[e.key];
    if(index === undefined) return;
    e.preventDefault();
    jump(index,true);
  });
  // Trackpad inertia belongs to one gesture. It must not skip several chapters.
  let lastWheel = -Infinity, accumulated = 0, stepped = false;
  nav.addEventListener('wheel', e => {
    if(e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    const now = performance.now();
    if(now - lastWheel > 160){accumulated = 0;stepped = false;}
    lastWheel = now;
    const next = active + Math.sign(e.deltaY);
    if(!stepped && (next < 0 || next >= links.length)) return;
    e.preventDefault();
    if(stepped) return;
    accumulated += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    if(Math.abs(accumulated) >= 22){stepped = true;jump(next);}
  }, {passive:false});
  addEventListener('scroll',queueTrack,{passive:true});
  addEventListener('resize',queueTrack);
  new ResizeObserver(measureWheel).observe(nav);
  narrow.addEventListener('change',measureWheel);
  reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){position=active;drawWheel();}});
  measureWheel();
  trackPage();
  if (location.hash === '#device') history.replaceState(null, '', '#poisson');
  if (['#finite-volume-demo', '#continuity-demo'].includes(location.hash)) {
    history.replaceState(null, '', location.hash.slice(0, -5));
  }
  if(location.hash && document.getElementById(location.hash.slice(1))) {
    document.fonts.ready.then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();
