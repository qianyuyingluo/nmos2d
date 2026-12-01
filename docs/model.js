'use strict';
const el = id => document.getElementById(id);
const model = el('device-model');
const canvas = model.querySelector('canvas'), ctx = canvas.getContext('2d');
const gate = el('vg'), drain = el('vd'), modes = [...model.querySelectorAll('[data-v]')];
const modelTabs = [...model.querySelectorAll('[data-model]')];
const annotations = {
  length: [
    ['source_length_um', tr('源长', "Source length"), '1.0 μm'],
    ['gate_length_um', tr('栅长', "Gate length"), '1.5 μm'],
    ['drain_length_um', tr('漏长', "Drain length"), '1.0 μm'],
    ['width_um', tr('器件宽度', "Width"), '1.0 μm'],
  ],
  depth: [
    ['source_junction_depth_um', tr('源结深', "Source junction depth"), '0.2 μm'],
    ['drain_junction_depth_um', tr('漏结深', "Drain junction depth"), '0.2 μm'],
    ['silicon_depth_um', tr('硅区深度', "Silicon depth"), '1.0 μm'],
    ['oxide_thickness_nm', tr('栅氧厚度', "Oxide thickness"), '10 nm'],
  ],
  doping: [
    ['source_doping_cm3', tr('源区施主', "Source donors"), '10¹⁸ cm⁻³'],
    ['substrate_doping_cm3', tr('衬底受主', "Substrate acceptors"), '10¹⁶ cm⁻³'],
    ['drain_doping_cm3', tr('漏区施主', "Drain donors"), '10¹⁸ cm⁻³'],
  ],
};
let modelGroup = 'length';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running = !reduced.matches, time = 0, flow = 0, last = 0, frame = 0;
const ink = '#263e58', outline = '#71849a';
function path(points, fill, stroke = outline, width = 1.2) {
  ctx.beginPath(); points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  if(fill){ctx.closePath(); ctx.fillStyle=fill; ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
}
function text(x,y,label,size=17,color=ink,weight=500){
  ctx.font=weight+' '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(label,x,y);
}
// An oblique section: the top and right faces represent the out-of-plane width.
const x0=80,x1=250,x2=505,x3=675, surface=190, bottom=333, dx=46,dy=-30;
function slab(a,b,top,base,colors,showRight=true){
  path([[a,top],[b,top],[b+dx,top+dy],[a+dx,top+dy]],colors[0]);
  if(showRight)path([[b,top],[b+dx,top+dy],[b+dx,base+dy],[b,base]],colors[1]);
  path([[a,top],[b,top],[b,base],[a,base]],colors[2]);
}
const calloutColor = '#245bb6';
function calloutLine(points) {
  path(points, null, calloutColor, 1.4);
}
function bracket(xa, ya, xb, yb) {
  const length = Math.hypot(xb - xa, yb - ya);
  const tickX = 4 * (yb - ya) / length, tickY = 4 * (xa - xb) / length;
  calloutLine([[xa, ya], [xb, yb]]);
  for (const [x, y] of [[xa, ya], [xb, yb]]) {
    calloutLine([[x - tickX, y - tickY], [x + tickX, y + tickY]]);
  }
}
function parameterLabel(index, x, y) {
  const [name, label, value] = annotations[modelGroup][index];
  const compact = canvas.clientWidth < 600;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (compact) {
    text(x, y, label, 24, calloutColor, 650);
    return;
  }
  ctx.font = '600 13px Consolas, monospace';
  ctx.fillStyle = calloutColor;
  ctx.fillText(name, x, y);
  text(x, y + 20, value, 15, ink);
}
function drawParameters() {
  if (modelGroup === 'length') {
    for (const [i, a, b] of [[0, x0, x1], [1, x1, x2], [2, x2, x3]]) {
      bracket(a, 365, b, 365);
      parameterLabel(i, (a + b) / 2, 385);
    }
    bracket(x3 + 13, surface - 8, x3 + dx + 13, surface + dy - 8);
    calloutLine([[x3 + dx + 13, surface + dy - 8], [747, 139], [747, 124]]);
    parameterLabel(3, 727, 85);
  } else if (modelGroup === 'depth') {
    bracket(73, surface, 73, surface + 29);
    calloutLine([[73, surface + 14.5], [52, surface + 14.5], [52, 350], [150, 350], [150, 362]]);
    parameterLabel(0, 150, 380);
    bracket(645, surface, 645, surface + 29);
    calloutLine([[645, surface + 14.5], [625, surface + 14.5], [596, 242], [596, 350], [430, 350], [430, 362]]);
    parameterLabel(1, 430, 380);
    bracket(747, surface + dy, 747, bottom + dy);
    calloutLine([[747, (bottom + surface) / 2 + dy], [765, (bottom + surface) / 2 + dy], [765, 358], [682, 358], [682, 367]]);
    parameterLabel(2, 682, 380);
    bracket(499, surface - 9, 499, surface);
    calloutLine([[499, surface - 4.5], [531, 158], [531, 68], [477, 53]]);
    parameterLabel(3, 457, 18);
  } else {
    for (const [i, x] of [[0, 158], [1, 379], [2, 590]]) {
      const startY = i === 1 ? bottom - 20 : surface + 25;
      calloutLine([[x, startY], [x, 355]]);
      parameterLabel(i, x, 380);
    }
  }
}
function setModelGroup(group) {
  modelGroup = group;
  modelTabs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.model === group)));
  const values = annotations[group].map(([name, label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const parameter = document.createElement('code');
    const description = document.createElement('dd');
    term.append(label, ' ');
    parameter.textContent = name;
    term.append(parameter);
    description.textContent = value;
    row.append(term, description);
    return row;
  });
  el('model-values').replaceChildren(...values);
  draw();
}
function contact(x,y,name,value){
  path([[x,y],[x,y-32]],null,ink,1.5);
  ctx.beginPath();ctx.arc(x,y-32,3.4,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();
  text(x,y-67,name,19,ink,650);text(x,y-45,value,14,'#536c87');
}
function particle(x,y,hole,small=false){
  const r=small?2.7:4;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=hole?'#fff6e9':'#206ad8';ctx.fill();
  ctx.strokeStyle=hole?'#b57541':'#165ab8';ctx.lineWidth=.9;ctx.stroke();
  ctx.strokeStyle=hole?'#a76837':'white';ctx.beginPath();ctx.moveTo(x-r*.52,y);ctx.lineTo(x+r*.52,y);
  if(hole){ctx.moveTo(x,y-r*.52);ctx.lineTo(x,y+r*.52);}ctx.stroke();
}
function noise(i){const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n);}
function draw(){
  const width=canvas.clientWidth;if(!width)return;
  const scale=Math.min(devicePixelRatio||1,3)*width/800;
  const w=Math.round(800*scale),h=Math.round(425*scale);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.setTransform(w/800,0,0,h/425,0,0);ctx.clearRect(0,0,800,425);
  const g=Number(gate.value),d=Number(drain.value);
  // Normalized visual occupation, not a computed carrier concentration.
  const inversion=Math.max(0,Math.min(1,(g-.38)/1.02));
  slab(x0,x3,surface,bottom,['#f2e5d8','#decbbd','#f4e8dc']);
  slab(x0,x1,surface,surface+29,['#bce0ea','#96b8ca','#c3dfeb'],false);
  slab(x2,x3,surface,surface+29,['#bce0ea','#96b8ca','#c3dfeb']);
  if(inversion){ctx.fillStyle='rgba(44,125,218,'+(.12+inversion*.26)+')';ctx.fillRect(x1,surface,x2-x1,4+5*inversion);}
  slab(x1,x2,surface-9,surface,['#ffe9b1','#cfac60','#ffd888']);
  slab(x1,x2,surface-20,surface-9,['#5b82b0','#375272','#446789']);
  for(let i=0;i<36;i++){
    const a=i%2?x0:x2,b=i%2?x1:x3;
    particle(a+6+noise(i+8)*(b-a-12)+2*Math.sin(time*1.7+i),surface+6+noise(i+91)*16+Math.cos(time+i),false,true);
  }
  for(let i=0;i<70;i++){
    const x=x0+8+noise(i+151)*(x3-x0-16);
    const under=x>x1&&x<x2;
    const low=under?surface+9+g*18:surface+35;
    const y=low+noise(i+201)*(bottom-low-8);
    particle(x+2*Math.sin(time*1.1+i),y+1.7*Math.cos(time+i),true,true);
  }
  // Each visible marker represents a population. Its speed is in display units.
  for(let i=0;i<Math.round(inversion*28);i++){
    const frac=(noise(i+601)+flow)%1;
    particle(x1-12+frac*(x2-x1+24),surface+3+noise(i+701)*4+Math.sin(time+i)*.55,false);
  }
  const compact = width < 600;
  for (const [x, label] of [[165,tr('n⁺ 源区', "n⁺ source")],[590,tr('n⁺ 漏区', "n⁺ drain")]]) {
    ctx.fillStyle='#c3dfeb';ctx.fillRect(x - 54, surface + 2, 108, 24);
    text(x,surface+14,label,compact ? 23 : 16,ink,600);
  }
  ctx.fillStyle='#f4e8dc';ctx.fillRect(292,265,176,28);text(380,279,tr('p 型硅衬底', "p-type Si substrate"),19,ink,600);
  contact(183,surface-15,tr('S  源极', "S · Source"),'0 V');
  contact(400,surface-35,tr('G  栅极', "G · Gate"),g.toFixed(2)+' V');
  contact(606,surface-15,tr('D  漏极', "D · Drain"),d.toFixed(2)+' V');
  path([[x0,bottom],[x3,bottom]],null,'#485767',3);
  path([[x3-38,bottom],[x3-38,bottom+17],[x3-14,bottom+17]],null,ink);
  text(x3+18,bottom+17,'B · 0 V',14);
  drawParameters();
}
let diagramVisible=true;
function tick(now){
  const dt=last?Math.min((now-last)/1000,.05):0;last=now;
  time+=dt;flow=(flow+dt*.38*Math.sqrt(Number(drain.value)))%1;
  draw();frame=requestAnimationFrame(tick);
}
function update(){
  el('og').textContent=Number(gate.value).toFixed(2)+' V';el('od').textContent=Number(drain.value).toFixed(2)+' V';
  modes.forEach(b=>{const [g,d]=b.dataset.v.split(',').map(Number);b.setAttribute('aria-pressed',g===+gate.value&&d===+drain.value);});
  el('status').textContent=running?tr('运行中', "Running"):tr('已暂停', "Paused");el('status').classList.toggle('paused',!running);
  el('play').textContent=running?tr('Ⅱ　暂停', "Ⅱ Pause"):tr('▷　运行', "▷ Play");cancelAnimationFrame(frame);last=0;draw();
  if(running&&diagramVisible&&!document.hidden)frame=requestAnimationFrame(tick);
}
for(const input of [gate,drain])input.addEventListener('input',update);
modes.forEach(b=>b.onclick=()=>{[gate.value,drain.value]=b.dataset.v.split(',');update();});
el('play').onclick=()=>{running=!running;update();};
el('reset').onclick=()=>{gate.value=1.4;drain.value=.1;time=flow=0;running=!reduced.matches;update();};
reduced.addEventListener('change',()=>{if(reduced.matches)running=false;update();});
document.addEventListener('visibilitychange',update);
new IntersectionObserver(([entry])=>{
  diagramVisible=entry.isIntersecting;
  update();
}).observe(canvas);
modelTabs.forEach(button => button.addEventListener('click', () => setModelGroup(button.dataset.model)));
new ResizeObserver(draw).observe(canvas);
setModelGroup(modelGroup);
update();
