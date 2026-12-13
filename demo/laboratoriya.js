const byId = id => document.getElementById(id);
const canvas = byId('lab');
const ctx = canvas.getContext('2d');
const graph = byId('graph');
const graphContext = graph.getContext('2d');
const duration = 24;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, fraction) => a + (b - a) * fraction;
const mix = (a, b, fraction) => a.map((value, index) => lerp(value, b[index], fraction));
const phases = [
  ['Tayyor', 'Kamerada vodorod va kislorod molekulalari mavjud.'],
  ['Qizish', 'Bir lahzada ~2800 °C. Gaz juda oz (0.12 g) bo‘lgani uchun shisha atigi ~40 °C gacha isiydi.'],
  ['Sovish', 'Hosil bo‘lgan suv bug‘i soviydi. Kamera harorati pasayadi.'],
  ['Natija', 'Suv bug‘ining bir qismi kamerada tomchi bo‘lib kondensatsiyalanadi.']
];
const steps = [...document.querySelectorAll('[data-time]')];
let time = 0;
let playing = false;
let yaw = 0.35;
let pitch = 0.24;
let distance = 3.8;
let looking = false;
let heading = 0;
let tilt = 0;
let pointer = null;
let previousFrame = 0;
let gasLayer=true;
let draggingSpark=false;
// Replaced at the end of the file (safety UI, glass chip, info card) once every helper exists.
let onReadings=()=>{};
byId('gas-layer').onclick=()=>{
  gasLayer=!gasLayer;
  byId('gas-key').hidden=!gasLayer;
  refreshAtoms();
  byId('gas-layer').setAttribute('aria-pressed',String(gasLayer));
};
let flatView = true;
let showDiagram = true;

function refreshAtoms() {
  const progress = clamp((time-4)/4,0,1);
  const start = [[185,110],[225,110],[45,110],[79,110],[331,110],[365,110]];
  const end = [[110,95],[300,95],[76,124],[144,124],[266,124],[334,124]];
  const points = start.map((point,i)=>mix(point,end[i],progress));
  function bonds(pairs,opacity) {
    return pairs.map(([a,b])=>`<line x1="${points[a][0]}" y1="${points[a][1]}" x2="${points[b][0]}" y2="${points[b][1]}" stroke="#dbedf6" stroke-width="6" opacity="${opacity}"/>`).join('');
  }
  const atoms = points.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="${i<2?18:14}" fill="${i<2?'#ff8880':'#deedff'}"/><text y="5" fill="#132533" font-weight="700">${i<2?'O':'H'}</text></g>`).join('');
  const title = progress===0?'2H₂ + O₂':progress===1?'2H₂O':'Bog‘lar qayta tuzilmoqda';
  const diagram = `<svg viewBox="0 0 410 180" role="img" aria-label="${title}" text-anchor="middle" font-family="system-ui"><text x="205" y="42" font-size="23" fill="#80ecd3">${title}</text>${bonds([[0,1],[2,3],[4,5]],clamp(1-2*progress,0,1))}${bonds([[0,2],[0,3],[1,4],[1,5]],clamp(2*progress-1,0,1))}${atoms}<text x="205" y="166" fill="#c9dbe7">H · vodorod　　 O · kislorod</text></svg>`;
  const description = time<4?'Ikki H₂ molekulasida jami 4 ta vodorod atomi, O₂ molekulasida esa 2 ta kislorod atomi bor.':time<8?'H₂ va O₂ dagi bog‘lar uziladi. Har bir O atomiga ikkita H atomi bog‘lana boshlaydi.':'Ikkita H–O–H molekulasi hosil bo‘ldi. Jami 4 ta H va 2 ta O atomi saqlandi.';
  const overlay=byId('photo-atoms');
  overlay.hidden=!fourView || !gasLayer;
  if(!overlay.hidden) overlay.innerHTML=`<svg viewBox="0 70 410 90" aria-label="${title}" text-anchor="middle">${bonds([[0,1],[2,3],[4,5]],clamp(1-2*progress,0,1))}${bonds([[0,2],[0,3],[1,4],[1,5]],clamp(2*progress-1,0,1))}${atoms}</svg>`;
  if(flatView) byId('scheme').innerHTML=diagram;
  byId('atom-panel').innerHTML=(showDiagram?diagram:'')+'<p>'+description+'</p>';
}
let photoView=false;
let fourView=false;
// Photoreal WebGL flask (kolba3d.js + vendor/three.min.js). Falls back to the 2D canvas room.
let use3D=false;
let lab3dTried=false;
function enable3D(on) {
  if(on && !lab3dTried){
    lab3dTried=true;
    try{use3D=!!(window.Lab3D && window.Lab3D.init(document.querySelector('.viewport')));}catch(error){use3D=false;console.warn(error);}
  }
  const active=on && use3D;
  if(window.Lab3D && lab3dTried && use3D) window.Lab3D.setVisible(active);
  return active;
}
let spatial3D=false;
function switchView(flat,photo=false,four=false) {
  fourView=four;
  byId('four-tab').setAttribute('aria-pressed',String(four));
  photoView=photo || four;
  flatView=flat;
  byId('photo-tab').setAttribute('aria-pressed',String(photo));
  byId('photo-scene').hidden=!photoView;
  byId('gas-key').hidden=photo || flat || !gasLayer;
  byId('spark').hidden=flat || time>=4;
  byId('spark-target').hidden=true;
  for(const element of [canvas,document.querySelector('.view-tools'),byId('camera-tip'),byId('camera-angle')]) element.hidden=flat || photoView;
  const toolRow=document.querySelector('.view-tools');
  toolRow.hidden=flat || photo;
  for(const button of toolRow.querySelectorAll('button')) button.hidden=four && button.id!=='gas-layer';
  byId('scheme').hidden=!flat;
  byId('flat').setAttribute('aria-pressed',String(flat));
  byId('spatial').setAttribute('aria-pressed',String(!flat && !photo && !four));
  spatial3D=enable3D(!flat && !photo && !four);
  if(spatial3D){
    canvas.hidden=true;
    for(const id of ['look','zoom-in','zoom-out']) byId(id).hidden=true;
    byId('camera-angle').textContent='360° · shisha kolba';
    byId('camera-tip').textContent='Kolbani tortib aylantiring · G‘ildirak bilan yaqinlashing · Bosib urib ko‘ring';
  }
  refreshAtoms();
}
byId('flat').onclick=()=>switchView(true);
byId('spatial').onclick=()=>switchView(false);
byId('photo-tab').onclick=()=>switchView(false,true);
byId('four-tab').onclick=()=>switchView(false,false,true);
for(const [id,diagram] of [['diagram-tab',true],['text-tab',false]]) byId(id).onclick=()=>{
  showDiagram=diagram;
  byId('diagram-tab').setAttribute('aria-pressed',String(diagram));
  byId('text-tab').setAttribute('aria-pressed',String(!diagram));
  refreshAtoms();
};
switchView(false,false,true);

// Real energy budget: 0.00688 mol H₂ × 241.8 kJ/mol ≈ 1.66 kJ (+≈0.3 kJ when the vapour
// condenses). A ~110 g borosilicate flask (≈ 91 J/K) can only warm by ~18–20 K, while the
// tiny amount of gas flashes to ~2800 °C for an instant and then cools within seconds.
const ROOM_T = 22, FLASH_T = 2800, IGNITE_T = 4, FLASH_END = 4.35;
function wallTemperatureAt(t) {
  if (t < IGNITE_T) return ROOM_T;
  const s = t - IGNITE_T;
  // Fast uptake from the hot gas (τ 1.6 s), slow loss to room air (τ 30 s): peak ≈ 40.5 °C near 8 s.
  return ROOM_T + 23 * (1 - Math.exp(-s / 1.6)) * Math.exp(-s / 30);
}
function temperatureAt(t) {
  if (t < IGNITE_T) return ROOM_T;
  if (t < FLASH_END) {
    const u = (t - IGNITE_T) / (FLASH_END - IGNITE_T);
    return lerp(ROOM_T, FLASH_T, u * u * (3 - 2 * u));
  }
  const wall = wallTemperatureAt(t);
  return wall + (FLASH_T - wall) * Math.exp(-(t - FLASH_END) / 2.3);
}
// One decimal for small values, whole degrees once the number has three digits or more.
function formatTemp(value) {
  return value >= 100 ? value.toFixed(0) : value.toFixed(1);
}

function prepare(surface, context) {
  const {width, height} = surface.getBoundingClientRect();
  const density = Math.min(window.devicePixelRatio || 1, 2);
  const actualWidth = Math.max(1, Math.round(width * density));
  const actualHeight = Math.max(1, Math.round(height * density));
  if (surface.width !== actualWidth || surface.height !== actualHeight) {
    surface.width = actualWidth;
    surface.height = actualHeight;
  }
  context.setTransform(density, 0, 0, density, 0, 0);
  context.clearRect(0, 0, width, height);
  return {width, height};
}

const room = [];
function box(x, y, z, w, h, d, color) {
  const a = [x-w/2,y,z-d/2], b = [x+w/2,y,z-d/2];
  const c = [x+w/2,y,z+d/2], e = [x-w/2,y,z+d/2];
  const top = point => [point[0],y+h,point[2]];
  const at = top(a), bt = top(b), ct = top(c), et = top(e);
  [[a,at,bt,b,.66],[b,bt,ct,c,.80],[c,ct,et,e,.90],[e,et,at,a,.74],[at,et,ct,bt,1]].forEach(
    ([p,q,r,s,light]) => room.push({points:[p,q,r,s],color:'rgb('+color.map(value => Math.round(value*light)).join(',')+')'})
  );
}

for (let x = -6; x < 6; x++) {
  for (let z = -6; z < 6; z++) {
    room.push({points:[[x,0,z],[x,0,z+1],[x+1,0,z+1],[x+1,0,z]],color:(x+z)%2 ? '#283a47' : '#253541',edge:'#3c4e5b'});
  }
}
for (const z of [-6,6]) {
  box(0,0,z,12,.32,.14,[82,120,131]);
  for (const x of [-4,0,4]) box(x,0,z,.19,2.45,.19,[85,115,129]);
  box(0,2.35,z,12,.10,.12,[106,163,169]);
}
for (const x of [-6,6]) {
  box(x,0,0,.14,.32,12,[82,120,131]);
  box(x,2.35,0,.12,.10,12,[106,163,169]);
  for (const z of [-4,0,4]) box(x,0,z,.19,2.45,.19,[85,115,129]);
}
box(-3.3,0,-4,2.9,1.02,1.0,[63,94,113]);
box(-3.3,1.02,-4,3.05,.12,1.1,[133,165,178]);
for (const x of [-4.1,-3.3,-2.5]) {
  box(x,.36,-3.48,.48,.05,.05,[151,190,203]);
  box(x,1.14,-4,.28,.33,.26,[64,154,150]);
}
box(3.8,0,-3.4,2.2,1.0,1.2,[66,102,119]);
box(3.8,1,-3.4,2.34,.10,1.3,[136,165,181]);
box(3.8,1.10,-3.4,.14,.29,.20,[98,128,140]);
box(3.8,1.39,-3.55,1.0,.56,.14,[44,109,110]);
box(-4.0,0,2.9,1.4,1.55,1.12,[60,95,118]);
for (const y of [.36,.79,1.19]) box(-4.0,y,3.48,.72,.06,.06,[147,172,185]);
for (const x of [-1.95,1.95]) {
  for (const z of [-.9,.9]) box(x,0,z,.18,1.17,.18,[110,142,157]);
}
box(0,1.12,0,4.34,.17,2.18,[146,175,185]);
// Revolved cross-section of the flask, including the curved shoulder and rolled lip.
const profile = [[1.30,.66],[1.35,.77],[1.43,.79],[1.55,.76],[2.26,.46],[2.48,.29],[2.57,.19],[2.85,.19],[2.86,.22],[2.91,.22],[2.92,.18]];
const circumference = 72;
const opticalBackdrop = document.createElement('canvas');
const backdropContext = opticalBackdrop.getContext('2d');
function surfacePoint(radius,height,angle) {
  return [radius*Math.cos(angle),height,radius*Math.sin(angle)];
}
for (const x of [-3,-1.5,0,1.5,3]) {
  box(x,1.65,-5.92,1.46,1.5,.07,[181,211,218]);
  box(x,2.38,-5.85,1.46,.035,.07,[100,129,140]);
}
function drawScene(animationTime) {
  const {width,height} = prepare(canvas,ctx);
  const gradient = ctx.createLinearGradient(0,0,0,height);
  gradient.addColorStop(0,'#bdd0d5');
  gradient.addColorStop(1,'#708794');
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,width,height);

  const radius = looking ? 3.5 : distance * Math.max(1, 600 / width);
  const cameraPitch = looking ? .12 : pitch;
  const eye = [radius*Math.sin(yaw)*Math.cos(cameraPitch),2.08+radius*Math.sin(cameraPitch),radius*Math.cos(yaw)*Math.cos(cameraPitch)];
  const viewYaw = yaw + (looking ? heading : 0);
  const viewPitch = looking ? tilt : pitch;
  const sx = Math.sin(viewYaw), cx = Math.cos(viewYaw);
  const sp = Math.sin(viewPitch), cp = Math.cos(viewPitch);
  const focal = height * .9;
  const queue = [];
  function cameraPoint([x,y,z]) {
    const dx=x-eye[0], dy=y-eye[1], dz=z-eye[2];
    const horizontal = sx*dx+cx*dz;
    return [cx*dx-sx*dz,cp*dy-sp*horizontal,-cp*horizontal-sp*dy];
  }
  function project([x,y,z]) {
    return [width/2+x*focal/z,height*(looking ? .50 : .55)-y*focal/z];
  }
  function polygon(points,color,edge) {
    const transformed = points.map(cameraPoint);
    const clipped = [];
    const near = .16;
    transformed.forEach((next,index) => {
      const current = transformed[(index+transformed.length-1)%transformed.length];
      if ((current[2]>=near) !== (next[2]>=near)) {
        clipped.push(mix(current,next,(near-current[2])/(next[2]-current[2])));
      }
      if (next[2]>=near) clipped.push(next);
    });
    if (clipped.length < 3) return;
    const vertices = clipped.map(project);
    queue.push({depth:clipped.reduce((sum,point)=>sum+point[2],0)/clipped.length,draw() {
      ctx.beginPath();
      vertices.forEach(([x,y],index)=>index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      ctx.closePath();
      ctx.fillStyle=color;
      ctx.fill();
      if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1;ctx.stroke();}
    }});
  }
  function sphere(position,radius,colors) {
    const point = cameraPoint(position);
    if (point[2] < .16) return;
    const [x,y] = project(point);
    const r = radius*focal/point[2];
    queue.push({depth:point[2],draw() {
      const paint=ctx.createRadialGradient(x-r*.34,y-r*.4,r*.04,x,y,r);
      colors.forEach((color,index)=>paint.addColorStop(index/(colors.length-1),color));
      ctx.fillStyle=paint;
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
    }});
  }

  room.forEach(({points,color,edge})=>polygon(points,color,edge));
  queue.sort((a,b)=>b.depth-a.depth).forEach(item=>item.draw());
  queue.length=0;
  // Project a soft contact shadow onto the actual plane of the workbench.
  const base=cameraPoint([0,1.30,0]);
  if(base[2]>.9 && !looking){
    const [x,y]=project(base);
    const u=project(cameraPoint([1,1.30,0]));
    const v=project(cameraPoint([0,1.30,1]));
    ctx.save();
    ctx.transform(u[0]-x,u[1]-y,v[0]-x,v[1]-y,x,y);
    ctx.scale(1.20,.85);
    const shadow=ctx.createRadialGradient(.08,.02,.13,.08,.02,1);
    shadow.addColorStop(0,'rgba(19,33,39,.53)');
    shadow.addColorStop(.56,'rgba(31,48,52,.31)');
    shadow.addColorStop(1,'rgba(31,48,52,0)');
    ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2.2,2.2);ctx.restore();
  }
  // Refract the room image inside the flask silhouette, before drawing reflections.
  const outline=profile.flatMap(([y,r])=>Array.from({length:24},(_,i)=>cameraPoint(surfacePoint(r,y,i*Math.PI/12))));
  if(outline.every(point=>point[2]>.2)){
    const hullHalf=ordered=>{
      const half=[];
      for(const p of ordered){
        while(half.length>=2){
          const a=half[half.length-2],b=half[half.length-1];
          if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
          half.pop();
        }
        half.push(p);
      }
      return half.slice(0,-1);
    };
    // Slice at each profile ring so that the narrow neck keeps its contour.
    if(opticalBackdrop.width!==canvas.width || opticalBackdrop.height!==canvas.height){
      opticalBackdrop.width=canvas.width;opticalBackdrop.height=canvas.height;
    }
    backdropContext.drawImage(canvas,0,0);
    const [cx,cy]=project(cameraPoint([0,2,0]));
    ctx.save();ctx.beginPath();
    for(let j=1;j<profile.length;j++){
      const slice=outline.slice((j-1)*24,(j+1)*24).map(project).sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
      const contour=hullHalf(slice).concat(hullHalf(slice.reverse()));
      contour.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    }
    ctx.clip();ctx.translate(cx,cy);ctx.scale(1.13,1.045);
    ctx.drawImage(opticalBackdrop,-cx,-cy,width,height);ctx.restore();
  }
  const cooling = clamp((time-13)/8,0,1);
  // Light and dark vertical reflections follow the glass as the camera turns.
  for(let sector=0;sector<circumference;sector++) {
    const angle=sector*2*Math.PI/circumference;
    const next=(sector+1)*2*Math.PI/circumference;
    const facing=Math.cos(angle+viewYaw-Math.PI/2);
    const rim=Math.pow(1-Math.abs(facing),3);
    const highlight=Math.pow(Math.max(0,Math.cos(angle+viewYaw+.42)),65);
    for(let j=1;j<profile.length;j++){
      const [low,r1]=profile[j-1], [high,r2]=profile[j];
      const opacity=.025+.48*rim+.60*highlight+(j>=8?.13:0)+cooling*.045;
      polygon([surfacePoint(r1,low,angle),surfacePoint(r1,low,next),surfacePoint(r2,high,next),surfacePoint(r2,high,angle)],'rgba(205,237,244,'+opacity+')');
    }
    if(cooling>0){
      const level=1.34+.09*cooling;
      polygon([[0,level,0],surfacePoint(.72,level,angle),surfacePoint(.72,level,next)],'rgba(136,201,211,'+(.45*cooling)+')');
      polygon([surfacePoint(.70,level,angle),surfacePoint(.70,level,next),surfacePoint(.735,level+.022,next),surfacePoint(.735,level+.022,angle)],'rgba(224,252,255,'+cooling*(.24+.50*highlight)+')');
    }
  }
  const glow=time>4 && time<8 ? Math.min(1,(time-4)*3,(8-time)*2) : 0;
  const target=byId('spark-target');
  const center=cameraPoint([0,1.95,0]);
  const [tx,ty]=center[2]>.2?project(center):[-100,-100];
  const available=time<4 && !looking && tx>20 && tx<width-20 && ty>20 && ty<height-20;
  target.hidden=!available;
  byId('spark').hidden=!available;
  target.style.left=tx+'px';target.style.top=ty+'px';
  if(gasLayer){
    const conversion=clamp((time-4)/4,0,1);
    const initial=[[-.10,2.18,.08],[.10,2.18,.08],[-.50,1.80,0],[-.35,1.80,0],[.35,1.83,0],[.50,1.83,0]];
    const final=[[-.28,2.00,0],[.28,2.00,0],[-.39,1.91,0],[-.17,1.91,0],[.17,1.91,0],[.39,1.91,0]];
    initial.forEach((start,i)=>{
      const pos=mix(start,final[i],conversion);
      pos[1]+=.025*Math.sin(time*2+(i<2?0:i<4?1:2))*(1-conversion);
      sphere(pos,i<2?.105:.078,i<2?['#fff1e9','#f58176','#a3393c']:['#f8ffff','#a9dcff','#5289ac']);
    });
  }
  if(glow>0) {
    const point=cameraPoint([0,1.85,0]);
    if(point[2]>.2){
      const [x,y]=project(point), size=.58*focal/point[2];
      queue.push({depth:point[2],draw(){
        const light=ctx.createRadialGradient(x,y,0,x,y,size);
        light.addColorStop(0,'rgba(215,239,255,'+glow*.8+')');
        light.addColorStop(.45,'rgba(128,192,255,'+glow*.45+')');
        light.addColorStop(1,'rgba(80,160,255,0)');
        ctx.fillStyle=light;ctx.fillRect(x-size,y-size,size*2,size*2);
        ctx.save();
        ctx.globalAlpha=glow;
        const flicker=Math.sin(time*16)*size*.10;
        const flame=ctx.createLinearGradient(x,y+size*.32,x,y-size*.72);
        flame.addColorStop(0,'#298bdc');flame.addColorStop(.48,'#a6eaff');flame.addColorStop(1,'rgba(210,244,255,.22)');
        ctx.fillStyle=flame;ctx.beginPath();ctx.moveTo(x,y+size*.35);
        ctx.bezierCurveTo(x-size*.45,y+size*.25,x-size*.25,y-size*.14,x+flicker,y-size*.74);
        ctx.bezierCurveTo(x+size*.08,y-size*.28,x+size*.50,y+size*.20,x,y+size*.35);
        ctx.fill();ctx.restore();
      }});
    }
  }
  for(let index=0;index<95 && cooling>0;index++){
    const growth=clamp(cooling*1.6-(index%13)/20,0,1);
    if(!growth)continue;
    const y=1.56+((index*37)%95)/140-.09*growth;
    const radius=.76-(y-1.55)*.30/.71;
    sphere(surfacePoint(radius,y,index*2.39996),(.011+(index%5)*.004)*growth,['#fbffff','#b6d5dc','#527782']);
  }
  queue.sort((a,b)=>b.depth-a.depth).forEach(item=>item.draw());
}

// Sample times for the graph: coarse everywhere, fine around the ignition spike.
const graphSamples=[];
for(let i=0;i<16;i++) graphSamples.push(i*.25);                 // 0 … 3.75 s
for(let i=0;i<50;i++) graphSamples.push(IGNITE_T+i*.02);        // 4.00 … 4.98 s
graphSamples.push(FLASH_END);                                    // exact peak
for(let i=0;i<=(duration-5)*4;i++) graphSamples.push(5+i*.25);  // 5 … 24 s
graphSamples.sort((a,b)=>a-b);
const GAS_COLOR='#77e9d1', WALL_COLOR='#f8c06a';
function drawGraph() {
  const {width,height} = prepare(graph,graphContext);
  const left=34, right=width-30, bottom=height-21, top=12;
  const px = t => lerp(left,right,t/duration);
  // Dual scale: gas on the left (0–3000 °C), glass on the right (0–60 °C).
  const gasY = temp => lerp(bottom,top,clamp(temp,0,3000)/3000);
  const wallY = temp => lerp(bottom,top,clamp(temp,0,60)/60);
  graphContext.font='11px system-ui';
  graphContext.strokeStyle='#354657';
  graphContext.lineWidth=1;
  [[0,0],[1500,30],[3000,60]].forEach(([gasTick,wallTick])=>{
    const y=gasY(gasTick);
    graphContext.beginPath();
    graphContext.moveTo(left,y);graphContext.lineTo(right,y);graphContext.stroke();
    graphContext.textAlign='left';
    graphContext.fillStyle=GAS_COLOR;
    graphContext.fillText(gasTick,2,y+4);
    graphContext.textAlign='right';
    graphContext.fillStyle=WALL_COLOR;
    graphContext.fillText(wallTick,width-3,y+4);
  });
  graphContext.textAlign='left';
  graphContext.fillStyle='#a5b6c7';
  graphContext.fillText('0 s',left,bottom+16);
  graphContext.fillText('24 s',right-20,bottom+16);
  const trace = (end,color,read,toY) => {
    graphContext.beginPath();
    graphContext.moveTo(px(0),toY(read(0)));
    for(const t of graphSamples){
      if(t<=0)continue;
      if(t>=end)break;
      graphContext.lineTo(px(t),toY(read(t)));
    }
    graphContext.lineTo(px(end),toY(read(end)));
    graphContext.strokeStyle=color;graphContext.lineWidth=2;graphContext.stroke();
  };
  trace(duration,'#5b7385',temperatureAt,gasY);
  trace(time,GAS_COLOR,temperatureAt,gasY);
  trace(time,WALL_COLOR,wallTemperatureAt,wallY);
  for(const [color,y] of [[GAS_COLOR,gasY(temperatureAt(time))],[WALL_COLOR,wallY(wallTemperatureAt(time))]]){
    graphContext.fillStyle=color;
    graphContext.beginPath();graphContext.arc(px(time),y,4,0,Math.PI*2);graphContext.fill();
  }
}

function updateReadings() {
  byId('observation').textContent=time<4?'Boshlang‘ich tarkib • Kolbada vodorod (H₂) va kislorod (O₂) gazlari bor. Suv hali hosil bo‘lmagan.':time<8?'Qizish joyi • Uchqun tekkan zahoti gaz bir lahzada ~2800 °C gacha qiziydi va ko‘kish alanga chaqnaydi. Vodorod va kislorod birikib suv bug‘ini hosil qiladi. Ajralgan 1.7 kJ issiqlik shishaga o‘tadi.':time<13?'Mahsulot • Suvdagi H atomlari vodorod gazidan, O atomi kislorod gazidan kelgan. Yangi hosil bo‘lgan suv bug‘ holatida.':'Sovish • Suv bug‘i shisha devorida tomchilarga aylanadi. Shisha to‘plagan issiqligini atrofga beradi.';
  const phase = time<4 ? 0 : time<10 ? 1 : time<21 ? 2 : 3;
  const hasWater = time >= 8;
  byId('phase').textContent=phases[phase][0];
  byId('phase-description').textContent=phases[phase][1];
  byId('temperature').value=formatTemp(temperatureAt(time));
  byId('wall-temperature').value=formatTemp(wallTemperatureAt(time));
  byId('elapsed').textContent=Math.floor(time)+' / '+duration+' s';
  byId('timeline').value=time;
  byId('hydrogen').textContent=hasWater ? '0 H₂' : '2 H₂';
  byId('oxygen').textContent=hasWater ? '0 O₂' : '1 O₂';
  byId('water').textContent=hasWater ? '2 H₂O' : '0 H₂O';
  byId('result-note').textContent=time>=21 ? 'Kamera ichida suv tomchilari ko‘rinadi.' :
    hasWater ? 'Suv dastlab bug‘ holatida hosil bo‘ladi.' : 'Suv hosil bo‘lganda hisoblagich yangilanadi.';
  steps.forEach((step,index)=>step.setAttribute('aria-current',index===phase?'step':'false'));
  drawGraph();
  refreshAtoms();
  onReadings();
}

function setPlaying(value) {
  playing=value;
  byId('play').textContent=value?'Ⅱ Pauza':time>=duration?'▶ Yana boshlash':time>0?'▶ Davom ettirish':'▶ Reaksiyani boshlash';
}
function seek(value) {
  time=clamp(value,0,duration);
  setPlaying(false);
  updateReadings();
}
function frame(now) {
  if (playing) {
    const before=time;
    time=Math.min(duration,time+Math.min((now-previousFrame)/1000,.08)*Number(byId('speed').value));
    if (time===duration) setPlaying(false);
    updateReadings();
    if(before<4 && time>=4) boom();
  }
  previousFrame=now;
  if(photoView) renderPhoto();
  else if(spatial3D) render3D(now);
  else if(!flatView) drawScene(time*1000);
  requestAnimationFrame(frame);
}

function render3D(now) {
  window.Lab3D.render(now);
  const target=byId('spark-target');
  const point=time<4 ? window.Lab3D.centerScreen() : null;
  const box=document.querySelector('.viewport').getBoundingClientRect();
  const available=!!point && point.x>20 && point.x<box.width-20 && point.y>20 && point.y<box.height-20;
  target.hidden=!available;
  byId('spark').hidden=!available;
  if(available){target.style.left=point.x+'px';target.style.top=point.y+'px';}
}
function updateCamera() {
  if(spatial3D) return;
  const angle = ((Math.round((yaw+(looking?heading:0))*180/Math.PI)%360)+360)%360;
  byId('camera-angle').textContent='360° · '+angle+'°';
  byId('look').setAttribute('aria-pressed',String(looking));
  byId('look').textContent=looking?'Stolni aylanish':'Atrofga qarash';
  byId('camera-tip').textContent=looking?'Atrofga qarash uchun sahnani torting':'Sahnani tortib aylantiring · G‘ildirak bilan yaqinlashing';
}
function rotate(horizontal,vertical) {
  if(looking){heading-=horizontal;tilt=clamp(tilt+vertical,-1.12,1.12);}
  else{yaw-=horizontal;pitch=clamp(pitch+vertical,.12,1.22);}
  updateCamera();
}
function zoom(delta) {
  if(looking){looking=false;updateCamera();}
  distance=clamp(distance+delta,3.5,11);
}
canvas.addEventListener('pointerdown',event=>{
  if(pointer!==null || (event.pointerType==='mouse' && event.button!==0))return;
  pointer=event.pointerId;
  canvas.setPointerCapture(pointer);
});
let lastX=0,lastY=0;
canvas.addEventListener('pointerdown',event=>{if(pointer===event.pointerId){lastX=event.clientX;lastY=event.clientY;}});
canvas.addEventListener('pointermove',event=>{
  if(pointer!==event.pointerId)return;
  rotate((event.clientX-lastX)*.009,(event.clientY-lastY)*.007);
  lastX=event.clientX;lastY=event.clientY;
});
canvas.addEventListener('lostpointercapture',()=>{pointer=null;});
canvas.addEventListener('wheel',event=>{event.preventDefault();zoom(Math.sign(event.deltaY)*.45);},{passive:false});
canvas.addEventListener('keydown',event=>{
  const actions={ArrowLeft:()=>rotate(.13,0),ArrowRight:()=>rotate(-.13,0),ArrowUp:()=>rotate(0,.10),ArrowDown:()=>rotate(0,-.10),'+':()=>zoom(-.7),'-':()=>zoom(.7)};
  if(actions[event.key]){event.preventDefault();actions[event.key]();}
});
byId('look').onclick=()=>{looking=!looking;heading=looking?Math.PI*.60:0;tilt=0;updateCamera();};
byId('reset-camera').onclick=()=>{if(spatial3D){window.Lab3D.reset();return;}yaw=.35;pitch=.24;distance=3.8;looking=false;heading=0;tilt=0;updateCamera();};
byId('zoom-in').onclick=()=>zoom(-.7);
byId('zoom-out').onclick=()=>zoom(.7);
byId('play').onclick=()=>{
  if(!playing && !gearReady()){requireGear();return;}
  if(time>=duration) seek(0);
  setPlaying(!playing);
};
const spark=byId('spark');
function ignite(){
  if(!gearReady()){requireGear();return;}
  if(!flatView && time<4){seek(4.15);setPlaying(true);boom();}
}
spark.onclick=event=>{if(event.detail===0)ignite();};
function releaseSpark(event){
  if(!draggingSpark)return;
  draggingSpark=false;
  const rect=byId('spark-target').getBoundingClientRect();
  const hit=Math.hypot(event.clientX-rect.left-rect.width/2,event.clientY-rect.top-rect.height/2)<42;
  const tap=Math.hypot(event.clientX-dragStart.x,event.clientY-dragStart.y)<7;
  spark.style.transform='';
  if(event.type==='pointerup' && (hit || tap))ignite();
}
let dragStart={x:0,y:0};
spark.onpointerdown=event=>{
  if(!event.isPrimary)return;
  dragStart={x:event.clientX,y:event.clientY};
  draggingSpark=true;spark.setPointerCapture(event.pointerId);
};
spark.onpointermove=event=>{
  if(draggingSpark)spark.style.transform='translate('+(event.clientX-dragStart.x)+'px,'+(event.clientY-dragStart.y)+'px)';
};
spark.onpointerup=releaseSpark;
spark.onpointercancel=releaseSpark;
byId('restart').onclick=()=>seek(0);
byId('timeline').oninput=event=>seek(Number(event.target.value));
steps.forEach(step=>{step.onclick=()=>seek(Number(step.dataset.time));});
new ResizeObserver(drawGraph).observe(graph);
updateCamera();
updateReadings();
requestAnimationFrame(frame);
const drops=Array.from({length:85},(_,i)=>{
  const bead=document.createElement('i');
  const startY=36+(i*43)%38;
  const x=49.7+Math.sin(i*93.17)*((startY-25)*.19+3);
  const birth=13+(i*31%85)/14;
  const size=.24+(i%7)*.06;
  bead.style.width=size+'%';
  bead.style.aspectRatio='.8';
  byId('photo-drops').append(bead);
  return {bead,startY,x,birth,travel:1.45+(i%9)*.19,size};
});
let impact=-Infinity;
let direction=1;
const vessel=document.querySelector('.vessel');
byId('tap-flask').onclick=event=>{
  const bounds=byId('tap-flask').getBoundingClientRect();
  direction=event.detail && event.clientX<bounds.left+bounds.width/2 ? 1 : -1;
  impact=performance.now();
  tapFeedback(event);
};
let lastPhotoTime=-1;
function renderPhoto(){
  const target=byId('spark-target');
  target.hidden=time>=4;target.style.left='50%';target.style.top='62%';
  byId('spark').hidden=time>=4;
  const age=(performance.now()-impact)/1000;
  const rock=age<1.4 ? direction*1.45*Math.sin(age*25)*Math.exp(-5*age) : 0;
  const wave=age<3.8 ? direction*7*Math.sin(age*11)*Math.exp(-1.5*age) : 0;
  vessel.style.transform='rotate('+rock+'deg)';
  byId('photo-water').style.transform='rotate('+wave+'deg)';
  if(time===lastPhotoTime)return;
  lastPhotoTime=time;
  const heat=time>=4 && time<8 ? Math.min(1,(time-4)*4,(8-time)*2) : 0;
  const flame=byId('photo-flame');
  flame.style.opacity=heat;
  flame.style.transform='skewX('+Math.sin(time*18)*7+'deg) scaleY('+(1+.09*Math.sin(time*23))+')';
  let pooled=0;
  let total=0;
  for(const {bead,startY,x,birth,travel,size} of drops){
    const elapsed=time-birth;
    const slide=clamp((elapsed-.65)/travel,0,1);
    const arrival=clamp((elapsed-.65-travel)/.28,0,1);
    const weight=size**3;
    total+=weight;
    pooled+=weight*arrival;
    const y=lerp(startY,86,slide*slide);
    bead.style.top=y+'%';
    bead.style.left=(x+(x-49.7)*slide*.13)+'%';
    bead.style.opacity=clamp(elapsed/.45,0,1)*(1-arrival);
    bead.style.transform='scaleY('+(1+.55*Math.sin(slide*Math.PI))+')';
  }
  const fill=pooled/total;
  const water=byId('photo-water');
  water.style.opacity=Math.min(1,fill*7);
  water.style.width=(25*Math.sqrt(fill))+'%';
  water.style.left=(49.7-12.5*Math.sqrt(fill))+'%';
  water.style.height=(1.3+4.3*fill)+'%';
}

// ---------------------------------------------------------------------------
// Real-lab layer: protective gear, glass sounds, water readings, safety notes.
// ---------------------------------------------------------------------------

// Realistic amounts for a 250 mL flask filled 2:1 with H₂:O₂ at 22 °C and 1 atm.
const FLASK_ML=250, H2_ML=FLASK_ML*2/3, O2_ML=FLASK_ML/3;
const H2_MOL=101325*H2_ML*1e-6/(8.314*295.15);   // ≈ 0.00688 mol
const WATER_G=H2_MOL*18.015;                      // ≈ 0.124 g ≈ 0.124 mL of water
// Share of the water that stays as vapour at 22 °C (saturation pressure ≈ 2640 Pa).
const VAPOR_LEFT=2640*FLASK_ML*1e-6/(8.314*295.15)*18.015/WATER_G; // ≈ 0.039

const viewport=document.querySelector('.viewport');
const entry=byId('entry');
const infoCard=byId('info-card');
const setText=(id,text)=>{const element=byId(id);if(element)element.textContent=text;};
function setShown(element,visible){
  if(!element)return;
  element.hidden=!visible;
  element.style.display=visible?'':'none';
}
function restartClass(element,name){
  if(!element)return;
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}
const phaseAt=t=>t<4?0:t<10?1:t<21?2:3;

// Same weighting as the bead loop in renderPhoto, as a pure function of time.
function pooledFraction(t){
  let pooled=0,total=0;
  for(const {birth,travel,size} of drops){
    const arrival=clamp((t-birth-.65-travel)/.28,0,1);
    const weight=size**3;
    total+=weight;
    pooled+=weight*arrival;
  }
  return total ? pooled/total : 0;
}
// Water (in mL ≈ g) and remaining gases inside the flask at time t.
function contentsAt(t){
  const c=clamp((t-4)/4,0,1);
  const water=WATER_G*c;
  const maxLiquid=1-VAPOR_LEFT;
  const cool=clamp((t-13)/8,0,1);
  const pooled=water*pooledFraction(t)*maxLiquid;
  const liquid=Math.max(water*cool*maxLiquid,pooled);
  return {c,water,liquid,pooled,walls:liquid-pooled,vapor:water-liquid,h2:H2_ML*(1-c),o2:O2_ML*(1-c)};
}

const safety=[
  {level:'O‘rta xavf',cls:'mid',title:'1-bosqich · Tayyorlanish',
    short:'Himoya vositalarini kiying, kolbada yoriq yo‘qligini tekshiring, yaqinida olov va uchqun bo‘lmasin.',
    toast:'himoya vositalari kiyilganini va kolba butunligini tekshiring.',
    items:[
      '<b>Ko‘zoynak, xalat, qo‘lqop</b> — tajriba tugaguncha yechmang.',
      '<b>Kolbani tekshiring:</b> yorug‘likka tutib qarang yoki sekin urib ko‘ring. Tiniq “ting” — shisha butun, bo‘g‘iq ovoz — yoriq bor. Yoriq kolba ishlatilmaydi.',
      '<b>H₂ + O₂ aralashmasi portlovchi</b> (“qaldiroq gaz”). Yaqinida ochiq olov yoki elektr uchquni bo‘lmasin.',
      '<b>Faqat kichik hajm</b> (250 mL gacha) bilan va himoya ekrani ortida ishlang.',
      '<b>Xona shamollatilgan bo‘lsin.</b> O‘t o‘chirgich, aptechka va ko‘z yuvish joyini oldindan bilib qo‘ying.'
    ]},
  {level:'Yuqori xavf',cls:'high',title:'2-bosqich · Reaksiya va qizish',
    short:'Uchqunni masofadan bering, kolbaga engashmang va tegmang — kuchli “paq” ovozi chiqadi.',
    toast:'kolbaga tegmang, kamida 1 metr uzoqda turing.',
    items:[
      '<b>Uchqunni masofadan bering</b> — uzun cho‘p yoki pyezo-o‘toldirgich bilan. Kolba bo‘g‘ziga qaramang, ustiga engashmang.',
      '<b>Bir lahzada gaz ~2800 °C gacha qiziydi</b> — alanga deyarli ko‘rinmaydi, shuning uchun “hech narsa bo‘lmadi” deb yaqinlashmang.',
      '<b>Kuchli “paq” ovozi chiqadi.</b> Yoningizdagilarni oldindan ogohlantiring.',
      '<b>Reaksiya paytida kolbaga tegmang</b>, uni silkitmang va joyidan siljitmang.',
      '<b>Kolba yorilsa</b> — qimirlamang, o‘qituvchini chaqiring. Shisha siniqlarini qo‘l bilan yig‘mang.'
    ]},
  {level:'O‘rta xavf',cls:'mid',title:'3-bosqich · Sovish',
    short:'Shisha hozir {wall} °C. Issiq shisha sovuqdan farq qilmaydi — qisqich bilan oling, sovuq suv bilan sovitmang.',
    toast:'shisha iliq — qo‘lda emas, qisqich bilan oling.',
    items:[
      '<b>Shisha iliq: <span class="live-wall"></span> °C.</b> Issiq shisha ko‘rinishidan sovuq shishaga o‘xshaydi — qo‘lda emas, qisqich yoki issiqbardosh qo‘lqop bilan oling.',
      '<b>Issiq kolbani</b> sovuq yoki ho‘l yuzaga qo‘ymang, ustiga sovuq suv quymang — keskin sovishdan shisha yoriladi.',
      '<b>Kolba o‘zi sekin sovisin.</b> Devordagi tomchilar — hosil bo‘lgan suv, ularni artmang.'
    ]},
  {level:'Past xavf',cls:'low',title:'4-bosqich · Natija',
    short:'Shisha {wall} °C gacha sovidi. Suvni tatib ko‘rmang, ishdan keyin qo‘lingizni yuving.',
    toast:'suvni tatib ko‘rmang, ish joyini tartibga keltiring.',
    items:[
      '<b>Ushlashdan oldin</b> shisha haroratini tekshiring: 35 °C dan past bo‘lsin (hozir <span class="live-wall"></span> °C).',
      '<b>Laboratoriyada hosil bo‘lgan suvni ichmang</b> va tatib ko‘rmang — idishda boshqa moddalar qoldig‘i bo‘lishi mumkin.',
      '<b>Kolbani yuvib</b>, joyiga qo‘ying, stolni artib tozalang.',
      '<b>Qo‘lqopni yechib</b>, qo‘lingizni sovunlab yuving.'
    ]}
];

// ---- Toasts, ripples, flash ----
let toastTimer=0;
function showToast(text,kind='ok'){
  const toast=byId('toast');
  if(!toast)return;
  toast.textContent=text;
  toast.className='show '+kind;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),3600);
}
function ripple(event,element){
  if(!viewport)return;
  const area=viewport.getBoundingClientRect();
  let x,y;
  if(event && event.detail!==0 && typeof event.clientX==='number'){x=event.clientX;y=event.clientY;}
  else{
    const bounds=element.getBoundingClientRect();
    x=bounds.left+bounds.width/2;y=bounds.top+bounds.height/2;
  }
  const ring=document.createElement('span');
  ring.className='ripple';
  ring.style.left=(x-area.left)+'px';
  ring.style.top=(y-area.top)+'px';
  viewport.append(ring);
  setTimeout(()=>ring.remove(),650);
}

// ---- Sound (Web Audio, created lazily on the first user gesture) ----
const soundButton=byId('sound');
let soundOn=!soundButton || soundButton.getAttribute('aria-pressed')!=='false';
let audio=null;
function audioContext(){
  if(!soundOn)return null;
  if(!audio){
    const AudioEngine=window.AudioContext || window.webkitAudioContext;
    if(!AudioEngine)return null;
    audio=new AudioEngine();
  }
  if(audio.state==='suspended')audio.resume();
  return audio;
}
// Glass "ting": a few inharmonic partials; water inside lowers the pitch a little.
function clink(strength=1){
  const engine=audioContext();
  if(!engine)return;
  const now=engine.currentTime;
  const base=1320-contentsAt(time).liquid*600;
  const master=engine.createGain();
  master.gain.value=.22*strength;
  master.connect(engine.destination);
  for(const [ratio,amp,decay] of [[1,1,1.6],[2.32,.5,1.0],[4.25,.28,.6],[6.6,.12,.35]]){
    const tone=engine.createOscillator();
    const envelope=engine.createGain();
    tone.type='sine';
    tone.frequency.value=base*ratio;
    envelope.gain.setValueAtTime(0,now);
    envelope.gain.linearRampToValueAtTime(amp,now+.004);
    envelope.gain.exponentialRampToValueAtTime(.0001,now+.004+decay);
    tone.connect(envelope).connect(master);
    tone.start(now);
    tone.stop(now+decay+.05);
  }
}
// Ignition "pop": decaying filtered noise plus a low thump, then the glass rings.
function boomSound(){
  const engine=audioContext();
  if(!engine)return;
  const now=engine.currentTime;
  const rate=engine.sampleRate;
  const length=Math.floor(rate*.9);
  const buffer=engine.createBuffer(1,length,rate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<length;i++) data[i]=(Math.random()*2-1)*Math.exp(-i/rate/.12);
  const noise=engine.createBufferSource();
  noise.buffer=buffer;
  const filter=engine.createBiquadFilter();
  filter.type='lowpass';
  filter.frequency.setValueAtTime(2600,now);
  filter.frequency.exponentialRampToValueAtTime(180,now+.9);
  const noiseGain=engine.createGain();
  noiseGain.gain.value=.35;
  noise.connect(filter).connect(noiseGain).connect(engine.destination);
  noise.start(now);
  const thump=engine.createOscillator();
  thump.type='sine';
  thump.frequency.setValueAtTime(120,now);
  thump.frequency.exponentialRampToValueAtTime(40,now+.4);
  const thumpGain=engine.createGain();
  thumpGain.gain.setValueAtTime(0,now);
  thumpGain.gain.linearRampToValueAtTime(.45,now+.004);
  thumpGain.gain.exponentialRampToValueAtTime(.0001,now+.4);
  thump.connect(thumpGain).connect(engine.destination);
  thump.start(now);
  thump.stop(now+.45);
  setTimeout(()=>clink(.5),60);
}
function boom(){
  boomSound();
  restartClass(byId('flash'),'on');
  restartClass(viewport,'shake');
  showToast('💥 PAQ! Vodorod kislorod bilan bir zumda birikdi. Kolbaga yaqinlashmang!','danger');
}
if(soundButton) soundButton.onclick=()=>{
  soundOn=!soundOn;
  soundButton.setAttribute('aria-pressed',String(soundOn));
  soundButton.textContent=soundOn?'🔊':'🔇';
  if(!soundOn && audio) audio.suspend();
};

// ---- Tapping the flask ----
const taps=[];
function tapFeedback(event){
  ripple(event,byId('tap-flask'));
  const hint=byId('hint-tap');
  if(hint) hint.classList.add('gone');
  const now=performance.now();
  taps.push(now);
  while(taps.length && now-taps[0]>2500) taps.shift();
  const wall=wallTemperatureAt(time);
  if(time>=4 && time<10){
    clink(.6);
    showToast('⚠ Reaksiya ketmoqda! Hozir kolbaga tegmang — uzoqroq turing.','danger');
    return;
  }
  clink(1);
  if(wall>=35) showToast(`🔥 Ting! Shisha iliq — ${wall.toFixed(0)} °C. Issiq shisha ko‘rinishidan sovuq shishadan farq qilmaydi — qisqich bilan oling.`,'warn');
  else if(taps.length>=4) showToast('Kolbani bunchalik ko‘p urmang — shisha idish yorilishi mumkin.','warn');
  else if(time<4) showToast('Ting! Tiniq ovoz — shishada yoriq yo‘q. Kolba tajribaga yaroqli.','ok');
  else {
    const pooled=contentsAt(time).pooled;
    showToast(pooled>.01
      ? `Ting! Shisha ${wall.toFixed(0)} °C. Tubidagi ${pooled.toFixed(3)} mL suv chayqaldi.`
      : `Ting! Shisha ${wall.toFixed(0)} °C. Devordagi tomchilar silkindi.`,'ok');
  }
}

// ---- "What is inside?" card ----
function renderInfo(){
  const k=contentsAt(time);
  const gas=temperatureAt(time);
  const wall=wallTemperatureAt(time);
  setText('info-state',
    time<4 ? 'Gaz aralashmasi · suv hali yo‘q' :
    time<8 ? 'Reaksiya ketmoqda · suv bug‘i hosil bo‘lmoqda' :
    k.liquid<.004 ? 'Suv bug‘i holatida · ko‘zga ko‘rinmaydi' :
    k.vapor>k.water*.06 ? 'Bug‘ sovib tomchilarga aylanmoqda' :
    'Suyuq suv tomchilari');
  const waterTemp=k.water<=0 ? null : k.liquid>.004 ? wall : gas;
  const rows=[
    ['Suv (jami)',`${k.water.toFixed(3)} mL`],
    ['Tubida / devorda',`${k.pooled.toFixed(3)} / ${k.walls.toFixed(3)} mL`],
    ['Bug‘ holatida',`${k.vapor.toFixed(3)} mL`],
    ['Suv harorati',waterTemp===null ? '—' : `${formatTemp(waterTemp)} °C`],
    ['Gaz harorati',`${formatTemp(gas)} °C`],
    ['Ajralgan issiqlik',`${(H2_MOL*241.8*k.c).toFixed(2)} kJ`],
    ['Vodorod H₂',`${k.h2.toFixed(0)} mL`],
    ['Kislorod O₂',`${k.o2.toFixed(0)} mL`]
  ];
  const list=byId('info-list');
  if(list) list.innerHTML=rows.map(([term,value])=>`<div><dt>${term}</dt><dd>${value}</dd></div>`).join('');
  const tube=byId('tube-fill');
  if(tube) tube.style.height=clamp(k.liquid/.15,0,1)*100+'%';
  // Log scale (1 … 3000 °C) so that both 40 °C glass and the 2800 °C flash stay readable.
  const thermo=byId('thermo-fill');
  const shown=waterTemp===null ? gas : waterTemp;
  if(thermo) thermo.style.height=clamp(Math.log10(Math.max(shown,1))/Math.log10(3000),0,1)*100+'%';
  setText('info-compare',k.water<=0
    ? 'Kolba hajmi 250 mL: unda 167 mL vodorod va 83 mL kislorod bor. Reaksiyani boshlang — suv shu gazlardan hosil bo‘ladi.'
    : `Bu ≈ ${(k.water/.05).toFixed(1)} tomizgich tomchisi, choy qoshig‘ining (5 mL) taxminan 1/${Math.round(5/k.water)} qismi. Gazlar massasi ${WATER_G.toFixed(3)} g edi — hosil bo‘lgan suv ham shuncha: massa saqlanadi, hajm esa ~2000 marta kichrayadi.`);
}
const infoClose=byId('info-close');
let infoOpener=null;
// Give focus back to whoever opened a panel, unless the user has already moved on elsewhere.
function returnFocus(panel,opener){
  const active=document.activeElement;
  const lost=!active || active===document.body || (panel && panel.contains(active));
  if(lost && opener && opener.isConnected && typeof opener.focus==='function') opener.focus({preventScroll:true});
}
function openInfo(event){
  if(!infoCard)return;
  const opener=event && event.currentTarget;
  if(opener && opener!==window && !infoCard.contains(opener)) infoOpener=opener;
  setShown(infoCard,true);
  renderInfo();
  if(viewport){
    const area=viewport.getBoundingClientRect();
    infoCard.style.right='auto';
    infoCard.style.bottom='auto';
    const width=infoCard.offsetWidth, height=infoCard.offsetHeight;
    infoCard.style.left=clamp(area.width-width-10,8,Math.max(8,area.width-width-8))+'px';
    infoCard.style.top=clamp(48,8,Math.max(8,area.height-height-8))+'px';
  }
  // Keyboard activation (Enter/Space) reports detail 0: move focus into the card.
  if(event && event.detail===0 && infoClose) infoClose.focus({preventScroll:true});
}
function closeInfo(){
  if(!infoCard || infoCard.hidden)return;
  setShown(infoCard,false);
  returnFocus(infoCard,infoOpener);
  infoOpener=null;
}
if(infoClose) infoClose.onclick=closeInfo;
const waterHit=byId('water-hit');
if(waterHit) waterHit.onclick=event=>{
  ripple(event,waterHit);
  const hint=byId('hint-water');
  if(hint) hint.classList.add('gone');
  impact=performance.now();
  clink(.4);
  openInfo(event);
};
const insideButton=byId('inside-btn');
if(insideButton) insideButton.onclick=openInfo;

// ---- Protective gear (remembered for this browser tab via sessionStorage) ----
const gear=new Set();
const GEAR_KEY='lab-gear';
function gearReady(){return gear.size===3;}
function saveGear(){
  try{sessionStorage.setItem(GEAR_KEY,JSON.stringify([...gear]));}catch(error){}
}
function loadGear(){
  try{
    const saved=JSON.parse(sessionStorage.getItem(GEAR_KEY));
    return Array.isArray(saved) ? saved : null;
  }catch(error){return null;}
}
function updateGear(){
  const ready=gearReady();
  const enter=byId('enter');
  if(enter){
    enter.disabled=!ready;
    enter.textContent=ready ? 'Stolga yaqinlashish →' : `Yana ${3-gear.size} ta vosita kiying`;
  }
  document.querySelectorAll('#ppe-badge i[data-for]').forEach(icon=>icon.classList.toggle('on',gear.has(icon.dataset.for)));
  if(viewport) viewport.classList.toggle('goggles',gear.has('goggles'));
  if(ready) setText('entry-msg','');
}
let entryOpener=null;
// Show the gear dialog on demand (not used on page load, so focus/scroll are not stolen).
function showEntry(){
  if(!entry)return;
  const active=document.activeElement;
  if(active && active!==document.body && !entry.contains(active)) entryOpener=active;
  setShown(entry,true);
  const first=entry.querySelector('[data-gear]');
  if(first) first.focus({preventScroll:true});
}
function hideEntry(){
  if(!entry || entry.hidden)return;
  setShown(entry,false);
  returnFocus(entry,entryOpener);
  entryOpener=null;
}
function requireGear(){
  showEntry();
  setText('entry-msg','⚠ Himoya vositalarisiz tajribani boshlab bo‘lmaydi. Hammasini kiying.');
}
const gearButtons=[...document.querySelectorAll('[data-gear]')];
const savedGear=loadGear();
gearButtons.forEach(button=>{
  const item=button.dataset.gear;
  const worn=savedGear ? savedGear.includes(item) : button.getAttribute('aria-pressed')==='true';
  if(worn) gear.add(item);
  button.setAttribute('aria-pressed',String(worn));
  button.onclick=()=>{
    if(gear.has(item)) gear.delete(item); else gear.add(item);
    button.setAttribute('aria-pressed',String(gear.has(item)));
    clink(.25);
    updateGear();
    saveGear();
  };
});
const enterButton=byId('enter');
if(enterButton) enterButton.onclick=()=>{
  if(!gearReady())return;
  hideEntry();
  showToast('Himoya vositalari kiyildi. Endi kolbani sekin urib, butunligini tekshirib ko‘ring.','ok');
};
const ppeBadge=byId('ppe-badge');
if(ppeBadge) ppeBadge.onclick=showEntry;
updateGear();
// Everything was already worn earlier in this session: skip the gear dialog.
if(gearReady()) setShown(entry,false);
// Escape: the gear dialog closes only once all gear is worn; otherwise close the info card.
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  if(entry && !entry.hidden){
    if(gearReady()) hideEntry();
    return;
  }
  if(infoCard && !infoCard.hidden) closeInfo();
});

// ---- Live safety panel, glass chip, fog; runs after every updateReadings() ----
let lastPhase=-1;
onReadings=()=>{
  const phase=phaseAt(time);
  const rule=safety[phase];
  const wall=wallTemperatureAt(time);
  const banner=byId('safety-banner');
  if(phase!==lastPhase){
    const firstRun=lastPhase===-1;
    lastPhase=phase;
    if(banner) banner.className='safety-banner '+rule.cls;
    const danger=byId('danger');
    if(danger){danger.className='danger '+rule.cls;danger.textContent=rule.level;}
    setText('banner-level',rule.level);
    setText('safety-step',rule.title);
    const list=byId('safety-list');
    if(list) list.innerHTML=rule.items.map(item=>'<li>'+item+'</li>').join('');
    if(playing && !firstRun){
      restartClass(banner,'pulse');
      showToast('⚠ '+rule.title+': '+rule.toast,phase===1?'danger':'warn');
    }
  }
  setText('banner-text',rule.short.replace('{wall}',wall.toFixed(0)));
  document.querySelectorAll('.live-wall').forEach(span=>{span.textContent=wall.toFixed(0);});
  const chip=byId('glass-chip');
  if(chip){
    chip.className=wall>=38?'hot':wall>=30?'warm':'';
    chip.innerHTML=`Shisha <b>${wall.toFixed(1)} °C${wall>=38?' · ISSIQ':''}</b>Ichida ${temperatureAt(time).toFixed(0)} °C`;
  }
  const fog=byId('photo-fog');
  if(fog) fog.style.opacity=clamp((time-4)/2,0,1)*(1-clamp((time-12)/7,0,1))*.55;
  if(infoCard && !infoCard.hidden) renderInfo();
};
updateReadings();
