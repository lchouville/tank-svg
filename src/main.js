import { buildModel, dot, circle } from './engine/models.js';
import { build, view } from './engine/render.js';
import { initMenu } from './menu.js';
import { INFO, FAMILY, slug, single, nation, NATION_WORDS, ORDER, fullName, armament, plain } from './data/tanks.js';
import { fillSheet } from './sheet.js';

const cache={};
let key='willie',male=false,model;
function load(){
  const id=single(key)?key:key+(male?'M':'F');
  model=cache[id]||(cache[id]={faces:buildModel(key,male)});
}
load();

let tree,built=-1;
function rebuild(t){
  if(t===built)return;built=t;
  tree=build(model.faces.map(f=>{
    const pts=f.pts.map(p=>p.map((v,i)=>v+f.move[i]*t));
    return{...f,pts,d:dot(f.n,pts[0])};
  }));
}

const svg=document.getElementById('s'),NS='http://www.w3.org/2000/svg';
const world=svg.appendChild(document.createElementNS(NS,'g'));
let yaw=35,pitch=20,zoom=1,spinning=false,pending=false;
let explode=0,sheet=false,pan=[0,0];
function bounds(t){
  const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  for(const f of model.faces)for(const p of f.pts)p.forEach((v,i)=>{const q=v+f.move[i]*t;lo[i]=Math.min(lo[i],q);hi[i]=Math.max(hi[i],q)});
  return{lo,hi};
}
function render(){
  pending=false;
  const W=svg.clientWidth,H=svg.clientHeight;
  if(!W||!H)return;
  let out='';
  if(sheet){
    // Mise en page d'un plan : côté, dessus, puis avant et arrière
    rebuild(0);
    const {lo,hi}=bounds(0),G=100;
    const lx=hi[0]-lo[0],ly=hi[1]-lo[1],zh=Math.max(hi[2],-lo[2]),mx=(lo[0]+hi[0])/2;
    const col=Math.max(zh+40,lx/4),width=Math.max(lx,2*(col+zh))+60,height=2*ly+2*zh+3*G;
    const k=Math.min(W/width,H/(height+80))*zoom;
    const X=x=>W/2+pan[0]+(x-mx)*k,Y=y=>H/2+pan[1]+(y+20-height/2)*k;
    const topY=ly+G+zh,endY=ly+2*zh+2*G+hi[1];
    for(const [name,a,p,x,y,tx,ty] of [
      ['Côté',0,0,0,hi[1],mx,ly+G*.6],
      ['Dessus',0,90,0,topY,mx,topY+zh+G*.6],
      ['Avant',90,0,mx-col,endY,mx-col,height-G*.4],
      ['Arrière',-90,0,mx+col,endY,mx+col,height-G*.4]]){
      out+=view(a,p,k,X(x),Y(y),tree,key);
      out+='<text x="'+X(tx)+'" y="'+Y(ty)+'" text-anchor="middle" style="fill:var(--muted);font-size:12px">'+name+'</text>';
    }
  }else{
    rebuild(explode);
    const {lo,hi}=bounds(explode),c=lo.map((v,i)=>(v+hi[i])/2),lx=hi[0]-lo[0];
    const k=Math.min(W/(lx*1.12+60),H/(Math.max(lx*.4+420,(hi[1]-lo[1])*1.15+(hi[2]-lo[2])*.35)+250*explode))*zoom;
    const a=yaw*Math.PI/180,p=pitch*Math.PI/180;
    const sx=Math.cos(a)*c[0],sy=Math.sin(a)*Math.sin(p)*c[0]+Math.cos(p)*c[1];
    const ox=W/2-sx*k,oy=H/2+sy*k;
    if(pitch>2){
      // Ombre au sol
      const base=bounds(0),mx=(base.lo[0]+base.hi[0])/2,rx=(base.hi[0]-base.lo[0])*.56,rz=Math.max(base.hi[2],-base.lo[2])*1.15,gy=base.lo[1]-6;
      const ring=circle(1,40,(u,v)=>{const q=[mx+u*rx,gy,v*rz];return(ox+(Math.cos(a)*q[0]+Math.sin(a)*q[2])*k).toFixed(1)+' '+(oy-(Math.sin(a)*Math.sin(p)*q[0]+Math.cos(p)*q[1]-Math.cos(a)*Math.sin(p)*q[2])*k).toFixed(1)});
      out='<path d="M'+ring.join('L')+'Z" fill="#000" opacity=".16"/>';
    }
    out+=view(yaw,pitch,k,ox,oy,tree,key);
  }
  world.innerHTML=out;
}
const draw=()=>{if(!pending){pending=true;requestAnimationFrame(render)}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const setZoom=z=>{zoom=clamp(z,.4,5);draw()};
const spinBtn=document.getElementById('spin'),sheetBtn=document.getElementById('sheet'),slider=document.getElementById('explode');
function setSheet(on){sheet=on;pan=[0,0];zoom=1;sheetBtn.setAttribute('aria-pressed',on);if(on){setSpin(false);slider.value=0;explode=0}draw()}
sheetBtn.onclick=()=>setSheet(!sheet);
slider.oninput=()=>{if(sheet)setSheet(false);explode=slider.value/100;draw()};
function setSpin(on){if(on&&sheet)setSheet(false);spinning=on;spinBtn.setAttribute('aria-pressed',on);if(on)requestAnimationFrame(tick)}
function tick(){if(!spinning)return;yaw+=.4;render();requestAnimationFrame(tick)}
spinBtn.onclick=()=>setSpin(!spinning);
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{setSpin(false);if(sheet)setSheet(false);[yaw,pitch]=b.dataset.v.split(',').map(Number);draw()});
document.getElementById('plus').onclick=()=>setZoom(zoom*1.25);
document.getElementById('minus').onclick=()=>setZoom(zoom/1.25);
const ptr=new Map();
svg.onpointerdown=e=>{setSpin(false);svg.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])};
svg.onpointermove=e=>{
  const old=ptr.get(e.pointerId);if(!old)return;
  const other=[...ptr].find(([id])=>id!==e.pointerId);
  ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(other){
    const o=other[1],d0=Math.hypot(old[0]-o[0],old[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);
    if(d0>0)setZoom(zoom*d1/d0);
  }else if(sheet){
    pan[0]+=e.clientX-old[0];pan[1]+=e.clientY-old[1];draw();
  }else{
    yaw+=(e.clientX-old[0])*.5;pitch=clamp(pitch+(e.clientY-old[1])*.5,-90,90);draw();
  }
};
svg.onpointerup=svg.onpointercancel=e=>ptr.delete(e.pointerId);
svg.addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.001))},{passive:false});
svg.onkeydown=e=>{
  const m={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];
  if(m&&!sheet){e.preventDefault();yaw+=m[0];pitch=clamp(pitch+m[1],-90,90);draw()}
};
addEventListener('resize',draw);
const input=document.getElementById('search'),list=document.getElementById('list');
const VERSIONS=Object.keys(INFO).flatMap(m=>(single(m)?[false]:[true,false]).map(male=>{
  const name=fullName(m,male),arms=armament(m,male);
  return{m,male,name,arms,words:plain(name+' '+INFO[m][2]+' '+NATION_WORDS[nation(m)]+' '+arms.replace(/\d+/g,'')).split(/[^a-z0-9*]+/).filter(Boolean)};
}));
// Les numéros (chiffres ou romains) doivent correspondre exactement, le reste par début de mot
const matches=(v,q)=>plain(q).split(/[^a-z0-9*]+/).filter(Boolean).every(t=>
  /^([ivx]+|\d)\*?$/.test(t)?v.words.some(w=>w===t||w===t+'*'):v.words.some(w=>w.startsWith(t)));
VERSIONS.sort((a,b)=>ORDER.indexOf(nation(a.m))-ORDER.indexOf(nation(b.m)));
const current=()=>VERSIONS.find(v=>v.m===key&&(single(key)||v.male===male));
let found=[],active=0;
function fill(q){
  found=VERSIONS.filter(v=>matches(v,q));
  active=Math.max(0,found.indexOf(current()));
  let group='';
  list.innerHTML=found.length?found.map((v,i)=>{
    const n=nation(v.m),head=n===group?'':'<li class="group" role="presentation">'+n+'</li>';group=n;
    return head+'<li id="o'+i+'" role="option" data-i="'+i+'" aria-selected="'+(v===current())+'">'+v.name+'<small>'+v.arms+'</small></li>';
  }).join(''):'<li class="none">Aucune version ne correspond.</li>';
  mark();
}
function mark(){
  list.querySelectorAll('[data-i]').forEach(li=>li.classList.toggle('active',+li.dataset.i===active));
  const el=list.querySelector('.active');
  if(el){input.setAttribute('aria-activedescendant',el.id);if(active===0)list.scrollTop=0;else el.scrollIntoView({block:'nearest'})}
  else input.removeAttribute('aria-activedescendant');
}
function open(q){list.hidden=false;input.setAttribute('aria-expanded','true');fill(q)}
function close(){list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');input.value=current().name}
function choose(i){const v=found[i];if(!v)return;history.replaceState(null,'','#'+slug(v));route();close();input.blur()}
input.onfocus=()=>{input.select();open('')};
input.onclick=()=>{if(list.hidden){input.select();open('')}};
input.oninput=()=>{open(input.value);active=0;mark()};
input.onblur=close;
input.onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    if(list.hidden)return open('');
    if(found.length){active=(active+(e.key==='ArrowDown'?1:-1)+found.length)%found.length;mark()}
  }else if(e.key==='Enter'){e.preventDefault();if(!list.hidden)choose(active)}
  else if(e.key==='Escape'){e.preventDefault();close()}
};
list.onmousedown=e=>e.preventDefault();
list.onclick=e=>{const li=e.target.closest('[data-i]');if(li)choose(+li.dataset.i)};
const toggle=document.getElementById('toggle');
toggle.onmousedown=e=>e.preventDefault();
toggle.onclick=()=>{if(list.hidden){if(document.activeElement===input)open('');else input.focus()}else input.blur()};
function show(){
  load();built=-1;pan=[0,0];zoom=1;
  const title=fullName(key,male);
  document.getElementById('name').textContent=title;
  document.getElementById('arms').textContent=nation(key)+' · '+armament(key,male);
  input.value=title;
  svg.setAttribute('aria-label','Modèle 3D : '+title);
  fillSheet(document.querySelector('#info dl'),current());
  document.getElementById('info').hidden=false;
  document.getElementById('back').href='#famille/'+(FAMILY[key]||key);
  document.title=title;
  draw();
}

const menu=document.getElementById('menu'),viewer=document.getElementById('viewer');
const family=document.getElementById('family'),arsenal=document.getElementById('arsenal'),scroll=new Map();
let familyId;
const showFamily=initMenu(VERSIONS,matches);
function route(){
  const v=VERSIONS.find(v=>'#'+slug(v)===location.hash);
  const onArsenal=location.hash==='#armes';
  const id=location.hash.startsWith('#famille/')?location.hash.slice(9):location.hash.startsWith('#armes/')?location.hash.slice(1):'';
  for(const page of [menu,family,arsenal])if(!page.hidden)scroll.set(page,page.scrollTop);
  if(id&&id!==familyId&&showFamily(id)){familyId=id;scroll.delete(family)}
  const onFamily=!v&&!!id&&id===familyId;
  viewer.hidden=!v;family.hidden=!onFamily;arsenal.hidden=!onArsenal;menu.hidden=!!v||onFamily||onArsenal;
  for(const page of [menu,family,arsenal])if(!page.hidden)page.scrollTop=scroll.get(page)||0;
  if(v){key=v.m;male=v.male;show();return}
  setSpin(false);
  document.title=onFamily?family.querySelector('h1').textContent:onArsenal?'Armement':'Encyclopédie des blindés';
}
addEventListener('hashchange',route);
route();
