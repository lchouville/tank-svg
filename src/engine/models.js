// Géométrie des modèles 3D (récupérée de l'artefact « Chars en 3D »).
import { EXTRA } from '../data/tanks.js';
import { loadout } from '../data/weapons.js';
import { ARMS3D } from '../data/arms3d.js';

const P=(x,y,z)=>[x-720,260-y,z];
const faces=[];
let move=[0,0,0];
const part=(x,y,z)=>{move=[x,y,z]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// Solide convexe : deux contours de même taille reliés par des faces latérales.
let piece=0;
function solid(A,B,color,o={}){
  const own=++piece; // pièce d'origine : le contour extérieur se trace autour d'elle, pas autour de chaque face
  const all=[...A,...B],c=[0,1,2].map(i=>all.reduce((s,p)=>s+p[i],0)/all.length);
  const add=(pts,col,edge)=>{
    let n=[0,0,0];
    pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],k=cross(p,q);n=n.map((v,j)=>v+k[j])});
    const l=Math.hypot(...n);if(l<1e-6)return;
    n=n.map(v=>v/l);
    if(dot(n,sub(pts[0],c))<0)n=n.map(v=>-v);
    faces.push({pts,n,d:dot(n,pts[0]),color:col,piece:own,move,track:o.cap===FRAME?(pts===A||pts===B?'cap':'pad'):o.cap===WOOD&&(pts===A||pts===B)?'spokes':'',edge:edge||pts.map(()=>true)});
  };
  A.forEach((p,i)=>{
    if(o.skip&&o.skip.includes(i))return;
    const j=(i+1)%A.length,q=[p,A[j],B[j],B[i]];
    const n=cross(sub(q[1],q[0]),sub(q[2],q[0])),l=Math.hypot(...n)||1;
    if(Math.abs(dot(n,sub(q[3],q[0])))/l<.1)add(q,color);
    else{add([q[0],q[1],q[2]],color,[true,true,false]);add([q[0],q[2],q[3]],color,[false,true,true])}
  });
  if(!o.noA)add(A,o.cap||color);
  if(!o.noB)add(B,o.cap||color);
}
const side=(prof,z0,z1,color,o)=>solid(prof.map(p=>P(...p,z0)),prof.map(p=>P(...p,z1)),color,o);
const box=(x0,x1,y0,y1,z0,z1,color)=>side([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z0,z1,color);

const HULL=[128,138,112],HULL2=[112,122,99],BELT=[82,85,86],FRAME=[134,140,128],WOOD=[140,122,94];

part(0,170,0);
// Superstructure : octogone vu de dessus (avant et milieu), puis caisson arrière
const plan=[[165,-133],[325,-187],[745,-187],[910,-133],[910,133],[745,187],[325,187],[165,133]];
solid(plan.map(([x,z])=>P(x,35,z)),plan.map(([x,z])=>P(x,215,z)),HULL,{skip:[3]});
solid([[910,-133],[1020,-133],[1020,133],[910,133]].map(([x,z])=>P(x,35,z)),
      [[910,-133],[1020,-133],[1020,133],[910,133]].map(([x,z])=>P(x,215,z)),HULL,{skip:[3]});
// Nez et caisse basse
part(-170,60,0);
side([[72,215],[165,135],[165,215]],-133,133,HULL);
part(0,0,0);
side([[72,215],[1020,215],[1020,300],[940,385],[220,385],[150,300]],-133,133,HULL2);
// Plaque circulaire du toit (emplacement de tourelle)
part(0,310,0);
const circle=(r,n,f)=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI;return f(r*Math.cos(a),r*Math.sin(a))});
solid(circle(151,32,(u,v)=>P(522+u,35,v)),circle(151,32,(u,v)=>P(522+u,17,v)),HULL);
// Chenilles
const track=[[80,292],[96,265],[132,252],[940,271],[970,295],[985,328],[976,355],[940,388],[850,421],[700,442],[550,453],[420,450],[300,436],[200,408],[135,370],[95,325]];
for(const s of [-1,1]){
  part(0,-30,s*240);
  side(track,s*165,s*253,BELT,{cap:FRAME});
  part(0,-15,s*115);
  box(260,850,285,360,Math.min(s*133,s*165),Math.max(s*133,s*165),HULL2);
}
// Train arrière : plateau, bras, essieu, roues
part(160,70,0);
box(1028,1215,226,266,-150,150,HULL2);
for(const s of [-1,1]){
  part(230,-40,s*50);
  side([[990,250],[1008,238],[1350,290],[1340,312]],s*100,s*122,WOOD);
  part(230,60,s*50);
  side([[1020,125],[1038,115],[1345,292],[1330,305]],s*70,s*86,WOOD);
  part(390,0,s*130);
  solid(circle(116,28,(u,v)=>P(1340+u,297+v,s*162)),circle(116,28,(u,v)=>P(1340+u,297+v,s*212)),BELT,{cap:WOOD});
  part(390,0,s*220);
  solid(circle(24,12,(u,v)=>P(1340+u,297+v,s*212)),circle(24,12,(u,v)=>P(1340+u,297+v,s*228)),BELT);
}
part(390,0,0);
box(1326,1354,283,311,-162,162,BELT);

// ---- Série des Mark : base relevée sur le plan du Mark V, puis variantes ----
const willie=faces.splice(0);
// Tourelle de Little Willie sur son emplacement, avec le canon de 2 livres prévu
part(0,480,0);
solid(circle(140,24,(u,v)=>P(522+u,17,v)),circle(128,24,(u,v)=>P(522+u,-95,v)),HULL);
const turretGun=(from,to,r)=>solid(circle(r,10,(u,v)=>P(from,-40+u,v)),circle(r,10,(u,v)=>P(to,-40+u,v)),BELT);
turretGun(400,372,28);turretGun(372,250,19);turretGun(250,235,13);turretGun(235,220,7); // pom-pom : gros manchon d'eau
const turret=faces.splice(0);

const rhomb=[[25,200],[40,170],[70,148],[120,135],[430,95],[730,93],[900,95],[1020,120],[1200,185],[1460,365],[1478,395],[1470,445],[1440,478],[1380,490],[1100,505],[750,508],[550,495],[420,465],[300,420],[150,320],[40,235]];
const GUN=[52,55,60];
// Tube le long d'un axe (0 = x, 2 = z)
function tube(x,y,z,axis,r,from,to,col){
  const ring=d=>circle(r,8,(u,v)=>axis===0?P(x+d,y+u,z+v):P(x+u,y+v,z+d));
  solid(ring(from),ring(to),col);
}
// Silhouettes des armes, d'après les plans : [début, fin (fraction de la longueur), rayon (en calibres du dessin)]
const fins=(from,n,step,r)=>Array.from({length:n},(_,i)=>[from+i*step,from+i*step+step*.5,r]);
const SHAPES={
  // mitrailleuses à eau : gros manchon, bouche courte
  vickers:[[.1,.8,1],[.8,.85,1.15],[.85,1,.35]],
  maxim1910:[[.1,.78,1.15],[.78,.84,.8],[.84,1,.35]],
  mg08:[[.1,.2,1.1],[.2,.74,.9],[.74,.8,1.1],[.8,1,.35]],
  revelli:[[.1,.72,.9],[.72,.77,1],[.77,1,.38]],
  mg0815:[[.1,.18,1],[.18,.72,.85],[.72,.78,1],[.78,1,.35]],
  marlin:[[.1,.72,.45],[.72,1,.62]],
  m1919:[[.1,.72,.8],[.72,.78,1],[.78,1,.4]],
  kspm14:[[.1,.66,1.05],[.66,.74,.8],[.74,.92,.35],[.92,1,.55]],
  // à air : manchon de la Lewis, ailettes des Hotchkiss
  lewis:[[.1,.84,.9],[.84,.93,.6],[.93,1,.7]],
  hotchkiss8:[[.1,1,.34],...fins(.26,6,.07,.95),[.94,1,.5]],
  hotchkiss303:[[.1,1,.32],...fins(.22,8,.05,.62),[.93,1,.48]],
  // canons
  sixLong:[[0,.45,1],[.45,.97,.65],[.97,1,.8]],
  kw77:[[0,.35,1.15],[.35,.94,.85],[.94,1,1]],
  trp16:[[0,.4,1.2],[.4,.93,.8],[.93,1,1.05]],
  sixShort:[[0,.5,1.05],[.5,.94,.75],[.94,1,.9]],
  sa18:[[0,.35,1.2],[.35,.9,.85],[.9,1,1]],
  bs75:[[0,.55,1.5],[.55,1,1.15]],
  mac31:[[.1,.6,.62],[.6,.95,.45],[.95,1,.9]],
  hps:[[0,.35,1.2],[.35,.9,.85],[.9,1,1]],
  fedorov:[[.1,.65,.55],[.65,1,.32]],
  dt:[[.1,.62,.55],[.62,.7,.8],[.7,.94,.4],[.94,1,.7]],
  c76:[[0,.45,1.2],[.45,.88,.9],[.88,1,1.3]],
  tr75:[[0,.5,1.15],[.5,1,.8]],
  c75:[[0,.55,1.1],[.55,.96,.7],[.96,1,.85]],
  c65:[[0,.45,1.15],[.45,1,.85]],
  tsar76:[[0,.4,1.15],[.4,.95,.9],[.95,1,1]],
  vt37:[[0,.4,.95],[.4,.46,1.1],[.46,.97,.6],[.97,1,.72]],
  nordenfelt57:[[0,.5,1.1],[.5,.93,.7],[.93,1,.9]],
  gpf194:[[0,.3,1.4],[.3,.65,1],[.65,1,.75]]
};
const RECUPERATOR=['c75','nordenfelt57','sixShort','tr75']; // cylindre de frein sous le tube
let ARMS={mg:'hotchkiss303',canon:'sixShort'};
// Cylindre à 8 pans entre deux points, en coordonnées du modèle
function rod(a,b,r,col){
  let d=sub(b,a);const l=Math.hypot(...d);d=d.map(v=>v/l);
  let u=cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]);const m=Math.hypot(...u);u=u.map(v=>v/m);
  const w=cross(d,u);
  const ring=p=>circle(1,8,(c,s)=>p.map((v,i)=>v+r*(c*u[i]+s*w[i])));
  solid(ring(a),ring(b),col);
}
// Arme depuis la rotule « base » vers la direction « dir » (repère du modèle), longueur L, calibre de dessin R
function weapon(id,base,dir,L,R){
  const l=Math.hypot(...dir),d=dir.map(v=>v/l),at=(t,dy=0)=>base.map((v,i)=>v+d[i]*L*t+(i===1?dy:0));
  rod(at(-.02),at(.12),R*1.7,BELT);                                  // rotule ou masque
  for(const [from,to,r] of SHAPES[id])rod(at(from),at(to),R*r,GUN);
  if(id==='lewis')rod(at(.22,R*.9),at(.22,R*1.6),R*1.7,BELT);       // chargeur tambour
  if(RECUPERATOR.includes(id))rod(at(.08,-R*1.15),at(.45,-R*1.15),R*.55,BELT);
}
// Arme entière entre sa bouche et son point le plus en arrière (repère du modèle, plan vertical)
function fullWeapon(id,muzzle,rear){
  const parts=ARMS3D[id],ends=parts.flatMap(([kind,a,b])=>kind==='t'?[b]:kind==='s'?[a[0],b[0]]:a.map(q=>q[0]));
  const d=sub(rear,muzzle),l=Math.hypot(...d),k=l/Math.max(...ends),u=d.map(v=>v/l),v=[-u[1],u[0],0].map(n=>u[0]<0?-n:n);
  const at=(x,y,z)=>muzzle.map((m,i)=>m+k*(x*u[i]+y*v[i]+(i===2?z:0)));
  const COL={steel:GUN,dark:BELT,wood:WOOD,brass:[176,142,70]};
  for(const [kind,a,b,c,y,z,m] of parts){
    if(kind==='t')rod(at(a,y,z),at(b,y,z),c*k,COL[m]);
    else if(kind==='s')rod(at(...a),at(...b),c*k,COL[c===undefined?'steel':y]);
    else solid(a.map(([x,h])=>at(x,h,c-b)),a.map(([x,h])=>at(x,h,c+b)),COL[y]);
  }
}
const AXIS=(axis,len)=>axis===0?[Math.sign(len),0,0]:[0,0,Math.sign(len)];
// Mitrailleuse et canon, en coordonnées « plan » : axis 0 = x, 2 = z ; le signe de len donne le sens
const gun=(x,y,z,axis,len)=>weapon(ARMS.mg,P(x,y,z),AXIS(axis,len),Math.abs(len),13);
const cannon=(x,y,z,len)=>weapon(ARMS.canon,P(x,y,z),[-1,0,0],len,17);
function buildMark(m,male){
  if(m==='mk4')return planMk4(male);
  const star=m==='mk5s',v=m==='mark5'||star,four=m==='mk4',early=!v&&!four;
  const L=star?330:0;                      // le V* est allongé de 6 pieds derrière les sponsons
  const X=x=>x>850?x+L:x;
  const prof=p=>p.map(([x,y])=>[X(x),y]);
  for(const s of [-1,1]){
    part(0,0,s*200);
    side(prof(rhomb),s*128,s*252,BELT,{cap:FRAME});
    part(0,0,s*290);
    if(v)box(X(1055),X(1200),272,412,s*252,s*257,BELT);          // persiennes
    if(star)box(905,1075,150,400,s*252,s*258,HULL2);             // porte pleine hauteur
    const sponson=(plan,y0,y1)=>solid(plan.map(([x,z])=>P(x,y0,s*z)),plan.map(([x,z])=>P(x,y1,s*z)),HULL);
    if(male){
      part(0,0,s*390);
      const plan=[[455,252],[850,252],[850,300],[775,372],[555,372],[455,305]];
      if(early)sponson(plan,135,415);
      else{
        sponson(plan,135,335);
        sponson2(plan,s);                                        // dessous biseauté
      }
      part(-210,0,s*430);cannon(485,238,s*318,early?270:150);
      part(0,0,s*560);gun(745,213,s*372,2,s*70);
    }else if(early){
      part(0,0,s*390);
      sponson([[465,252],[835,252],[835,300],[790,355],[510,355],[465,300]],135,415);
      part(0,0,s*560);gun(555,225,s*355,2,s*80);gun(745,225,s*355,2,s*80);
    }else{
      part(0,0,s*290);
      box(458,830,296,415,s*252,s*257,HULL2);                    // porte sous le sponson
      part(0,0,s*390);
      sponson([[470,252],[825,252],[825,275],[790,305],[505,305],[470,275]],135,292);
      part(-170,0,s*390);gun(470,213,s*278,0,-75);
      part(0,0,s*540);gun(765,213,s*305,2,s*75);
    }
    if(four||v){                                                 // rails de désembourbage
      part(0,300,s*110);
      const pts=[[130,128],[255,30],[730,8],[X(905),10],[X(1230),190]];
      pts.slice(1).forEach((b,i)=>{const a=pts[i];side([a,b,[b[0],b[1]+13],[a[0],a[1]+13]],s*128,s*142,WOOD)});
    }
    if(m==='mk1'){                                               // train de direction arrière
      part(330,-20,s*70);
      side([[1270,262],[1285,248],[1690,380],[1675,398]],s*45,s*65,WOOD);
      side([[1270,400],[1270,380],[1685,378],[1690,396]],s*45,s*65,WOOD);
      part(450,0,s*130);
      solid(circle(122,28,(u,w)=>P(1685+u,386+w,s*78)),circle(122,28,(u,w)=>P(1685+u,386+w,s*118)),BELT,{cap:WOOD});
      tube(1685,386,s*118,2,22,0,s*16,BELT);
    }
  }
  if(m==='mk1'){part(450,0,0);box(1672,1698,374,398,-78,78,BELT)}
  part(0,0,0);
  side(prof([[240,135],[430,100],[900,100],[1180,185],[1295,260],[1295,400],[1180,455],[450,455],[240,330]]),-128,128,HULL2);
  part(-70,200,0);
  side([[245,45],[395,45],[450,125],[245,150]],-122,122,HULL);
  part(-200,200,0);gun(245,125,37,0,-90);
  if(v){
    part(60,200,0);box(X(737),X(890),27,100,-90,90,HULL);
    part(130,60,0);gun(X(1250),232,12,0,100);
  }
  if(v||four){part(0,150,0);box(435,X(690),62,95,-58,-28,BELT)}  // échappement
  if(m==='mk2'||m==='mk3'){part(0,200,0);box(700,860,62,100,-65,65,HULL)} // trappe surélevée
  if(v||four){part(260,0,0);box(X(1295),X(1360),270,380,-105,105,HULL)}   // caisson / réservoir arrière
  return faces.splice(0);
}
// Dessous biseauté des sponsons mâles tardifs
function sponson2(plan,s){
  solid(plan.map(([x,z])=>P(x,335,s*z)),plan.map(([x,z])=>P(x,415,s*(252+(z-252)*.4))),HULL2);
}

// ---- Renault FT : cotes relevées sur le plan quatre vues (pixels de la vue de côté) ----
const FTK=2.15;
const C=(x,y,z)=>P(x*FTK,580-(335-y)*FTK,z*FTK);
const isFT=id=>id.startsWith('ft')||id.startsWith('m17'); // le M1917 est un FT construit sous licence
function hull2d(pts){
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const turn=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const half=list=>{const h=[];for(const p of list){while(h.length>1&&turn(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop();return h};
  return[...half(pts),...half([...pts].reverse())];
}
function buildFT(m){
  const prof=(p,z0,z1,col,o)=>solid(p.map(([x,y])=>C(x,y,z0)),p.map(([x,y])=>C(x,y,z1)),col,o);
  // Corps de révolution autour d'un axe vertical placé en x=cx
  const lathe=(cx,n,y0,r0,y1,r1,col,o)=>{
    const f=(r,y)=>circle(r,n,(u,v)=>[u,v]).map(([u,v])=>{const a=Math.PI/n,c=Math.cos(a),s=Math.sin(a);return C(cx+u*c-v*s,y,u*s+v*c)});
    solid(f(r0,y0),f(r1,y1),col,o);
  };
  const smooth=(from,all)=>{for(const f of faces.slice(from))if(f.pts.length===4)f.edge=f.edge.map((e,i)=>all?false:e&&i%2===0)};
  // Chenilles : grande roue folle haute à l'avant, barbotin plus petit à l'arrière
  const track=hull2d([[14,250],[17,226],[27,206],[43,192],[65,180],[95,173],[135,170],[300,190],[500,216],[522,229],[534,250],[535,282],[523,298],[500,311],[450,326],[400,334],[125,334],[85,327],[50,310],[25,290],[16,272]]);
  for(const s of [-1,1]){part(0,0,s*230);prof(track,s*72,s*123,BELT,{cap:FRAME})}
  // Caisse : sections successives (x, demi-largeur, haut, bas) relevées sur les vues de côté et de dessus
  const sec=[[43,23,218,228],[105,45,193,277],[168,62,168,277],[183,66,123,277],[205,70,123,277],[465,70,123,277],[515,68,141,277],[590,27,162,262]];
  const ring=([x,w,t,b])=>[C(x,t,-w),C(x,t,w),C(x,b,w),C(x,b,-w)];
  const us=m.startsWith('m17'),bs=m==='ft75c',tsf=m==='ftTSF'||m==='m17tsf';
  if(m==='m17a1')sec.splice(-2,2,[545,68,123,277],[595,68,141,277],[670,27,162,262]); // A1 : caisse allongée
  const tail=m==='m17a1'?80:0;
  part(0,0,0);
  for(let i=0;i<sec.length-1;i++)solid(ring(sec[i]),ring(sec[i+1]),i<2?HULL2:HULL,{noA:i>0,noB:i<sec.length-2});
  // Capot moteur en crête (la casemate du 75 BS le remplace)
  if(!bs){
  part(150,230,0);
  prof([[420,92],[455+tail,92],[465+tail,97],[465+tail,123],[420,123]],-25,25,HULL2);
  prof([[465+tail,97],[515+tail,121],[515+tail,141],[465+tail,123]],-25,25,HULL2);
  prof([[515+tail,121],[578+tail,150],[578+tail,158],[515+tail,141]],-25,25,HULL2);
  }
  // Coffre latéral et ses sangles
  if(!us&&!bs){
  part(80,60,360);
  prof([[349,123],[451,123],[451,167],[349,167]],70,100,HULL);
  for(const x of [367,419])prof([[x,121],[x+7,121],[x+7,171],[x,171]],100,102,BELT);
  }
  // Pot d'échappement : à droite sur le FT, à gauche sur le M1917
  const side=us?1:-1;
  part(120,60,side*360);
  const drum=(x0,x1,y,z,r,col)=>solid(circle(r,12,(u,v)=>[u,v]).map(([u,v])=>C(x0,y+u,z+v)),circle(r,12,(u,v)=>[u,v]).map(([u,v])=>C(x1,y+u,z+v)),col);
  drum(408+tail,512+tail,150,side*87,17,BELT);drum(512+tail,524+tail,147,side*87,7,GUN);
  // Cric posé sur le pont arrière
  const tx=tsf||m==='ft75'?382:352;
  if(us){part(0,60,300);prof([[196,150],[300,150],[300,155],[196,155]],70,76,BELT);prof([[286,144],[304,144],[304,161],[286,161]],70,79,GUN)} // barre à outil au flanc gauche
  if(!us&&!bs){
  part(80,380,120);
  prof([[tx,111],[455,111],[455,119],[tx,119]],31,37,WOOD);
  prof([[tx,102],[tx+12,102],[tx+12,123],[tx,123]],22,46,BELT);
  prof([[430,105],[442,105],[442,123],[430,123]],27,41,BELT);
  }
  // Queue de franchissement : deux flancs en treillis et patin relevé
  const tailFrom=faces.length;
  for(const s of [-1,1]){
    part(330,0,s*90);
    prof([[590,158],[700,184],[699,192],[590,169]],s*21,s*27,HULL2);
    prof([[588,256],[694,188],[702,196],[592,269]],s*21,s*27,HULL2);
    prof([[597,168],[609,171],[657,222],[647,228]],s*21,s*27,HULL2);
    prof([[694,188],[705,163],[714,163],[704,197]],s*21,s*27,BELT);
  }
  part(330,0,0);
  prof([[699,180],[708,174],[712,180],[703,188]],-40,40,BELT);
  prof([[645,222],[653,217],[657,223],[649,228]],-21,21,BELT);
  if(tail)for(const f of faces.slice(tailFrom)){f.pts=f.pts.map(([x,y,z])=>[x+tail*FTK,y,z]);f.d=dot(f.n,f.pts[0])}

  const gunType=m.endsWith('c')?'canon':m==='ftR'||m.endsWith('m')||m==='m17a1'||m==='ft31'?'mg':null;
  const gx=x=>x*FTK,gy=y=>580-(335-y)*FTK;
  if(bs){
    // Casemate fixe, relevée sur le plan 5 vues : sections [x, demi-largeur, haut, bas]
    const top=[[75,30,163,205],[105,42,108,193],[168,56,76,168],[183,60,71,123],[230,69,52,123],[309,69,25,123],[412,69,25,123],[465,69,57,123],[515,68,89,141],[576,45,129,160],[590,27,141,162]];
    part(0,340,0);
    for(let i=0;i<top.length-1;i++)solid(ring(top[i]),ring(top[i+1]),HULL,{noA:i>0,noB:i<top.length-2});
    part(120,420,0);prof([[414,18],[424,18],[584,126],[574,130]],-13,13,HULL2);        // volet arrière en long
    // Tourelleau d'observation
    part(0,620,0);
    lathe(362,12,25,37,-18,29,HULL);lathe(362,12,-18,34,-25,33,HULL2);lathe(362,12,-25,33,-34,15,HULL);
    // Rotule, canon et son frein au-dessus
    part(-230,200,0);drum(70,96,147,0,29,HULL2);drum(62,72,147,0,20,HULL2);
    part(-420,200,0);drum(32,70,136,0,6,GUN);
    weapon(ARMS.canon,P(gx(70),gy(153),0),[-1,0,0],gx(64),19);
  }else if(m==='ft75'){
    // Tourelle haute à pans, d'après le profil : rotule décalée à droite, frein de recul au-dessus
    const low=[[178,-35],[178,35],[215,80],[300,80],[316,50],[316,-50],[300,-80],[215,-80]];
    const high=[[205,-30],[205,30],[228,66],[296,66],[308,42],[308,-42],[296,-66],[228,-66]];
    part(0,230,0);lathe(250,24,123,72,118,72,HULL2);
    part(0,340,0);solid(low.map(([x,z])=>C(x,118,z)),high.map(([x,z])=>C(x,27,z)),HULL);
    part(0,560,0);lathe(268,12,27,24,20,20,HULL2);
    part(-280,340,0);drum(176,200,88,-18,23,HULL2);
    part(-420,340,0);drum(132,182,66,-18,7,GUN);
    weapon(ARMS.canon,P(gx(178),gy(90),-18*FTK),[-1,0,0],gx(50),19);
  }else if(tsf){
    const block=(x0,x1,y0,y1,z0,z1)=>{const q=[[x0,z0],[x0,z1],[x1,z1],[x1,z0]];solid(q.map(([x,z])=>C(x,y0,z)),q.map(([x,z])=>C(x,y1,z)),HULL)};
    const round=(r,y0,y1,col)=>solid(circle(r,16,(u,v)=>C(300+u,y0,42+v)),circle(r*.86,16,(u,v)=>C(300+u,y1,42+v)),col);
    part(0,340,0);block(188,356,123,60,-92,92);
    part(0,560,0);block(249,356,60,8,-8,92);round(38,8,-4,HULL);round(32,-4,-12,HULL2);
    prof([[340,8],[345,8],[345,-40],[340,-40]],39,45,BELT);
  }else{
    const round=m==='ftR',girod=m[2]==='G'||m==='ft31',n=round?20:girod?24:8,R=round?75:girod?76:80;
    part(0,230,0);lathe(258,24,123,76,118,76,HULL2);
    part(0,340,0);
    const cast=faces.length;
    if(girod){lathe(258,n,118,R,90,R-5,HULL,{noB:true});lathe(258,n,90,R-5,52,52,HULL)}
    else{lathe(258,n,118,R,64,R*.76,HULL,{noB:true});lathe(258,n,64,R*.76,50,R*.6,HULL,{noA:true})}
    if(round||girod)smooth(cast);
    // Tourelleau « champignon », décalé vers l'arrière
    part(0,560,0);
    lathe(277,16,girod?52:50,31,37,31,HULL2);
    const dome=faces.length;
    lathe(277,16,37,36,27,35,HULL,{noB:true});lathe(277,16,27,35,18,30,HULL,{noA:true,noB:true});lathe(277,16,18,30,12,16,HULL,{noA:true});
    smooth(dome,true);
    // Masque et armement
    const front=girod?186:182;
    part(-280,340,0);
    if(us){prof([[front-4,113],[front+10,68],[front+30,68],[front+30,113]],-27,27,HULL2);drum(front-12,front,92,0,24,HULL2)}
    else prof([[front-4,113],[front+10,68],[front+30,68],[front+30,113]],-31,31,HULL2);
    part(-480,340,0);
    const muzzle=us?front-8:front+4;
    if(gunType==='canon')cannon(gx(muzzle),gy(92),0,140);
    else if(gunType)gun(gx(muzzle),gy(92),0,0,-140);
    if(m==='ftProj'){
      // Mât en treillis posé sur la tourelle, sa tête (détail du profil), projecteur et coffre sur la queue
      const bar=(a,b,r=4)=>rod(C(...a),C(...b),r*FTK,BELT);
      const leg=(x,s,y)=>{const t=(50-y)/270;return[x+(x<255?8:-12)*t,y,s*(34-18*t)]};
      part(0,760,0);
      for(const x of [208,305])for(const s of [-1,1])bar(leg(x,s,50),leg(x,s,-220));
      for(const y of [-60,-140,-220])for(const s of [-1,1]){bar(leg(208,s,y),leg(305,s,y),2.5);bar(leg(208,-1,y),leg(208,1,y),2.5);bar(leg(305,-1,y),leg(305,1,y),2.5)}
      for(const s of [-1,1])for(const [a,b] of [[-60,-140],[-140,-220]]){bar(leg(208,s,a),leg(305,s,b),1.5);bar(leg(305,s,a),leg(208,s,b),1.5)}
      // Partie haute : le profil l'interrompt, sa hauteur réelle n'est donc pas connue
      const top=(side,s,t)=>[side<0?216+28*t:293-27*t,-220-180*t,s*(16-8*t)];
      for(const side of [-1,1])for(const s of [-1,1])bar(top(side,s,0),top(side,s,1),3.5);
      for(const t of [.5,1])for(const s of [-1,1]){bar(top(-1,s,t),top(1,s,t),2);bar(top(-1,-1,t),top(-1,1,t),2);bar(top(1,-1,t),top(1,1,t),2)}
      for(const s of [-1,1])for(const [a,b] of [[0,.5],[.5,1]]){bar(top(-1,s,a),top(1,s,b),1.5);bar(top(1,s,a),top(-1,s,b),1.5)}
      prof([[232,-400],[280,-400],[308,-416],[280,-432],[232,-432]],-14,14,HULL);
      bar([255,-432,0],[255,-448,0],4);
      prof([[218,-455],[290,-455],[290,-447],[218,-447]],-7,7,HULL2);
      part(420,260,0);
      prof([[605,150],[642,150],[642,172],[605,172]],-24,24,HULL2);
      solid(circle(26,14,(u,v)=>C(668+u,134+v,-20)),circle(26,14,(u,v)=>C(668+u,134+v,20)),HULL);
      bar([668,160,0],[650,172,0],5);
    }
  }
  return faces.splice(0);
}
// Train de roulement du FT dessiné sur le flanc de chaque chenille, relatif à son contour
function ftRunningGear(f,add,solidIdler){
  const xs=f.pts.map(p=>p[0]),ys=f.pts.map(p=>p[1]),z=f.pts[0][2];
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const at=([x,y])=>[x0+(x-14)/521*(x1-x0),y1-(y-170)/164*(y1-y0),z];
  const poly=(p,col,line=true)=>add(f,p.map(at),col,line);
  const disc=(x,y,r,col,n=16,line=true)=>poly(circle(r,n,(u,v)=>[x+u,y+v]),col,line);
  const cx=(x0+x1)/2,cy=(y0+y1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2;
  add(f,f.pts.map(p=>[cx+(p[0]-cx)*(hx-28)/hx,cy+(p[1]-cy)*(hy-28)/hy,z]),SLOT);
  poly([[140,196],[446,222],[446,258],[140,258]],HULL2,false);              // flanc de caisse vu à travers
  for(const x of [212,266,326,382])disc(x,196+(x-140)*.088,11,PAD,12);      // galets porteurs
  poly([[128,185],[444,212],[442,223],[128,197]],FRAME);                    // longeron supérieur
  for(let k=0;k<5;k++)poly([[150,200+k*8],[172,198+k*8],[172,202+k*8],[150,204+k*8]],METAL); // ressort
  poly([[180,197],[196,199],[196,258],[180,258]],FRAME);
  poly([[416,258],[430,218],[442,219],[446,262]],FRAME);
  for(const x of [138,167,250,280,323,353,394,423]){disc(x,311,12,METAL,12);disc(x,311,4,SLOT,8,false)} // bogies
  poly([[52,258],[398,257],[398,268],[381,281],[398,296],[404,303],[126,303],[58,276]],FRAME);        // flasque
  for(const x of [150,200,250,300,350])disc(x,297,2.5,SLOT,6,false);
  disc(86,246,60,METAL,26);disc(86,246,52,PAD,26);disc(86,246,34,METAL,18);    // roue folle
  if(!solidIdler)for(let k=0;k<8;k++){const a=k*Math.PI/4+.35;disc(86+43*Math.cos(a),246+43*Math.sin(a),6,SLOT,8)}
  disc(86,246,11,FRAME,10);disc(86,246,4,SLOT,8,false);
  poly([[86,241],[214,241],[214,249],[86,249]],FRAME);                          // tendeur
  poly(circle(1,28,(u,v)=>[u,v]).map(([u,v],i)=>[486+u*(i%2?36:44),261+v*(i%2?36:44)]),METAL); // barbotin
  disc(486,261,30,SLOT,20);
  for(let k=0;k<6;k++){const a=k*Math.PI/3,c=Math.cos(a),s=Math.sin(a);poly([[486-s*4,261+c*4],[486+c*32-s*3,261+s*32+c*3],[486+c*32+s*3,261+s*32-c*3],[486+s*4,261-c*4]],METAL,false)}
  disc(486,261,13,FRAME,12);disc(486,261,5,SLOT,8,false);
}

// ---- Modèles relevés sur plan : coordonnées en pixels du plan (x depuis l'avant, y vers le bas, z latéral) ----
function planKit(x0,len,ground){
  const K=1500/len,X=x=>(x-x0)*K,Y=y=>580-(ground-y)*K,Z=z=>z*K;
  const D=(x,y,z)=>P(X(x),Y(y),Z(z));
  const prof=(p,z0,z1,col,o)=>solid(p.map(([x,y])=>D(x,y,z0)),p.map(([x,y])=>D(x,y,z1)),col,o);
  const slab=(a,ya,b,yb,col,o)=>solid(a.map(([x,z])=>D(x,ya,z)),b.map(([x,z])=>D(x,yb,z)),col,o);
  const rect=(a,b,w,z=0)=>[[a,z-w],[b,z-w],[b,z+w],[a,z+w]];
  // Sections [x, demi-largeur basse, demi-largeur haute, haut, bas] reliées entre elles
  const loft=(sec,col)=>{
    const ring=([x,wb,wt,t,b])=>[D(x,t,-wt),D(x,t,wt),D(x,b,wb),D(x,b,-wb)];
    for(let i=0;i<sec.length-1;i++)solid(ring(sec[i]),ring(sec[i+1]),col,{noA:i>0,noB:i<sec.length-2});
  };
  const lathe=(cx,n,y0,r0,y1,r1,col,o)=>{
    const f=(r,y)=>circle(r,n,(u,v)=>[u,v]).map(([u,v])=>{const a=Math.PI/n,c=Math.cos(a),s=Math.sin(a);return D(cx+u*c-v*s,y,u*s+v*c)});
    solid(f(r0,y0),f(r1,y1),col,o);
  };
  // Cylindre entre deux points [x,y,z]
  const seg=(a,b,r,col)=>{
    let d=sub(b,a);const l=Math.hypot(...d);d=d.map(v=>v/l);
    let u=cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]);const m=Math.hypot(...u);u=u.map(v=>v/m);
    const w=cross(d,u);
    const ring=p=>circle(1,8,(c,s)=>D(...p.map((v,i)=>v+r*(c*u[i]+s*w[i]))));
    solid(ring(a),ring(b),col);
  };
  const gunTo=(a,b,r,canon=false)=>{const p=D(...a),d=sub(D(...b),p);weapon(canon?ARMS.canon:ARMS.mg,p,d,Math.hypot(...d),canon?r*K*1.05:r*K*1.9)};
  // Détail posé sur une face : mêmes coordonnées que la géométrie
  const mark=(stamp,dir,a,b,shape,color)=>{
    const s=shape.map(([u,v])=>[u*K,v*K]);
    if(dir[0]==='z')stamp(dir,X(a),Y(b),s,color);
    else if(dir[0]==='x')stamp(dir,Z(a),Y(b),s,color);
    else stamp(dir,X(a),Z(b),s,color);
  };
  return{prof,slab,rect,loft,lathe,seg,gunTo,mark,at:D,len:d=>d*K};
}
const SC=()=>planKit(3,322,227),AV=()=>planKit(43,440,207),M8=()=>planKit(7,313,132),
      M4=()=>planKit(44,302,101),KW=()=>planKit(8,420,115),LK=()=>planKit(237,428,230),FI=()=>planKit(112,1135,753);
const tracksOf=(k,shape,zin,zout,spread=230)=>{for(const s of [-1,1]){part(0,0,s*spread);k.prof(hull2d(shape.map(p=>[...p])),s*zin,s*zout,BELT,{cap:FRAME})}};

// Saint-Chamond : longue caisse débordant largement un train de roulement court.
// pitched = M2 (toit à deux pentes, 75 long) ; sinon M1 (toit plat à kiosques). Relevés sur les plans.
function planSaint(pitched){
  const k=SC(),n=pitched?47:35,T=pitched?154:150;
  tracksOf(k,[...circle(18,18,(u,v)=>[131+u,209+v]),...circle(21,20,(u,v)=>[253+u,206+v]),[135,227],[244,227]],34,47,170);
  part(0,0,0);k.prof([[120,185],[262,185],[254,212],[130,212]],-33,33,HULL2);
  part(0,150,0);
  k.loft([[n,12,12,180,187],[n+12,49,49,166,196],[n+23,49,49,pitched?155:157,201],[n+34,49,49,T,204],[112,49,49,T,204],
          [120,49,49,T,183],[268,49,49,T,183],[277,49,49,T,202],[289,49,49,T,202],[305,49,49,T,180],[308,49,49,T,178],[325,14,14,T,178]],HULL);
  // Garde-boue arqué au-dessus de la chenille
  const arch=[[110,205],[118,190],[134,183],[262,181],[276,190],[286,202]];
  for(const s of [-1,1]){part(0,0,s*170);for(let i=1;i<arch.length;i++)k.seg([...arch[i-1],s*49],[...arch[i],s*49],1.8,HULL2)}
  const box=(a,b,w,z,y0,y1,col=HULL)=>k.slab(k.rect(a,b,w,z),y0,k.rect(a+1,b-1,w-1,z),y1,col);
  // Kiosque ovale du M1
  const cupola=(x,z,rx,rz,top)=>{const o=circle(1,14,(u,v)=>[x+u*rx,z+v*rz]);k.slab(o,T,o,top,HULL)};
  const pipe=pts=>{part(0,480,150);for(let i=1;i<pts.length;i++)k.seg(pts[i-1],pts[i],2.4,BELT)};
  part(0,400,0);
  if(pitched){
    for(const d of [-1,1])k.slab([[72,d*49],[310,d*49],[310,0],[72,0]],154,[[84,d],[303,d],[303,0],[84,0]],139,HULL2);
    box(75,97,12,35,152,129);                                   // capot d'observation, à gauche
    box(199,272,23,0,142,134);                                  // capot moteur
    k.seg([163,136,9],[193,136,9],4,BELT);
    pipe([[190,137,7],[203,142,-30],[216,147,-43],[318,148,-43]]);
  }else{
    cupola(80,35,14,12,137);cupola(80,-31,14,12,137);cupola(76,0,10,9,141);cupola(280,35,14,12,137);
    box(191,271,27,0,150,143);
    box(228,236,29,0,143,140,BELT);
    k.seg([153,146,11],[188,146,11],4,BELT);
    pipe([[188,147,11],[192,147,-12],[210,147,-39],[322,147,-39]]);
  }
  const gunZ=pitched?-12:-11,mgX=pitched?141:133;
  part(-300,150,0);
  k.prof([[pitched?14:12,172],[n+14,172],[n+14,178],[pitched?20:18,178]],gunZ-3,gunZ+3,BELT);
  k.gunTo([n+13,168,gunZ],[3,168,gunZ],3.4,true);
  // 4 mitrailleuses : avant droit, deux flancs, arrière droit
  part(-300,150,200);k.gunTo([n+11,167,-36],[n-6,167,-36],2);
  part(330,150,0);k.gunTo([315,167,-33],[334,167,-33],2);
  for(const s of [-1,1]){part(0,150,s*280);k.gunTo([mgX,169,s*49],[mgX,169,s*68],2)}
  return faces.splice(0);
}

// A7V : prisme à flancs inclinés, proue et poupe en étrave, kiosque central
function planA7(female){
  const k=AV(),w=y=>92-(170-y)*24/128;
  tracksOf(k,[[80,170],[437,170],[428,185],[398,207],[130,207],[98,194]],46,81,190);
  part(0,0,0);k.prof([[95,160],[420,160],[395,192],[125,192]],-44,44,HULL2);
  part(0,180,0);
  const sec=(x,t,b=170)=>[x,92,w(t),t,b];
  k.loft([[47,12,10,96,150],sec(77,65),sec(217,42),sec(295,42),sec(447,65),[472,10,9,100,141]],HULL);
  part(0,450,0);
  k.slab(k.rect(222,295,64),42,k.rect(231,286,55),6,HULL);
  k.slab(k.rect(240,278,34),6,k.rect(244,274,30),2,HULL2);
  for(const s of [-1,1]){
    part(0,120,s*300);
    for(const x of [168,343])k.gunTo([x,82,s*78],[x,82,s*107],3.6);
    part(330,120,s*110);k.gunTo([462,97,s*37],[488,97,s*37],3.6);
    part(0,330,s*120);k.seg([226,152,s*93],[272,124,s*86],2.4,BELT);
  }
  part(-300,180,0);
  if(female)for(const s of [-1,1])k.gunTo([54,92,s*24],[20,92,s*30],3.6);
  else{
    k.prof([[50,72],[60,68],[62,100],[50,100]],-14,14,HULL2);
    k.gunTo([54,87,0],[6,87,0],5,true);
  }
  return faces.splice(0);
}

// Mark VIII « Liberty »
function planMk8(){
  const k=M8();
  tracksOf(k,[[7,57],[14,47],[30,43],[70,39],[100,37],[240,36],[252,42],[298,85],[309,102],[307,112],[298,122],[275,129],[100,129],[75,124],[50,107],[25,85],[10,68]],33,55,200);
  part(0,0,0);k.prof([[33,62],[55,46],[97,40],[245,39],[298,88],[300,116],[270,122],[100,122],[55,104],[33,80]],-33,33,HULL2);
  part(0,300,0);
  k.slab(k.rect(97,157,32),40,k.rect(104,150,27),8,HULL);
  part(300,0,0);k.prof([[298,85],[320,85],[320,112],[298,112]],-31,31,HULL);
  for(const s of [-1,1]){
    part(0,0,s*480);
    const plan=[[68,55],[79,76],[86,90],[117,90],[126,84],[128,55]].map(([x,z])=>[x,s*z]);
    const low=plan.map(([x,z])=>[x,s*(55+(Math.abs(z)-55)*.35)]);
    k.slab(plan,50,plan,103,HULL);k.slab(plan,103,low,116,HULL2);
    part(-250,0,s*520);k.gunTo([79,65,s*72],[53,65,s*72],3.4,true);
    part(0,0,s*620);k.gunTo([150,63,s*55],[150,63,s*73],1.8);
    part(0,300,s*110);k.gunTo([128,22,s*29],[128,22,s*41],1.8);
  }
  part(-250,300,0);k.gunTo([101,24,-14],[88,24,-14],1.8);k.gunTo([101,24,14],[88,24,14],1.8);
  part(250,300,0);k.gunTo([153,24,0],[167,24,0],1.8);
  return faces.splice(0);
}

// Mark IV : losange, rails de désembourbage, poutre en bois et sponsons
function planMk4(male){
  const k=M4();
  tracksOf(k,[[47,42],[53,33],[120,19],[250,19],[330,57],[345,73],[340,88],[293,97],[233,101],[143,100],[100,90],[53,57],[47,50]],28,48,190);
  part(0,0,0);k.prof([[72,45],[90,34],[130,24],[250,24],[318,62],[318,80],[285,92],[110,92],[72,62]],-28,28,HULL2);
  part(-150,250,0);k.prof([[86,48],[91,9],[122,9],[122,36]],-25,25,HULL);
  part(300,0,0);k.prof([[312,64],[326,66],[326,84],[312,84]],-24,24,HULL);
  for(const s of [-1,1]){
    part(0,0,s*420);
    const m=plan=>plan.map(([x,z])=>[x,s*z]);
    if(male){
      const plan=[[141,48],[152,73],[207,73],[213,48]];
      k.slab(m(plan),27,m(plan),66,HULL);
      k.slab(m(plan),66,m(plan.map(([x,z])=>[x,48+(z-48)*.35])),80,HULL2);
      part(-240,0,s*450);k.gunTo([152,45,s*66],[125,45,s*68],3,true);
      part(0,0,s*580);k.gunTo([194,46,s*72],[194,46,s*99],2.2);
    }else{
      k.slab(m([[142,48],[150,62],[205,62],[213,48]]),27,m([[142,48],[150,62],[205,62],[213,48]]),58,HULL);
      part(0,0,s*300);k.prof([[146,62],[208,62],[208,86],[146,86]],s*48,s*50,HULL2);
      part(0,0,s*580);for(const x of [158,196])k.gunTo([x,43,s*60],[x,43,s*80],2.2);
    }
    // Rails portés au-dessus des chenilles
    part(0,330,s*90);
    const rail=[[64,30],[93,8],[197,3],[267,8],[333,58]];
    rail.slice(1).forEach((b,i)=>k.seg([...rail[i],s*24],[...b,s*24],1.8,WOOD));
    for(const [x,y] of [[93,8],[197,3],[267,8]])k.seg([x,y,s*24],[x,y<5?24:28,s*24],1.5,BELT);
  }
  part(100,520,0);k.prof([[277,7],[288,7],[288,17],[277,17]],-57,59,WOOD);   // poutre de désembourbage
  part(0,230,0);k.seg([138,18,7],[178,18,7],4,BELT);k.seg([178,18,7],[262,23,7],2,BELT);
  part(-330,250,0);k.gunTo([88,27,0],[66,27,0],2.2);
  return faces.splice(0);
}

// K-Wagen : caisse géante et sponsons en saillie arrondie (plan retourné pour placer l'avant à gauche)
function planKW(){
  const k=KW(),F=x=>436-x;
  tracksOf(k,[[9,77],[10,43],[18,28],[32,18],[410,18],[422,28],[428,50],[410,80],[397,100],[353,115],[50,116],[27,103],[15,80]].map(([x,y])=>[F(x),y]),29,52,230);
  part(0,0,0);k.prof([[12,45],[35,21],[405,21],[425,52],[400,95],[355,108],[55,108],[18,75]].map(([x,y])=>[F(x),y]),-29,29,HULL2);
  for(const s of [-1,1]){
    part(0,0,s*480);
    for(const plan of [[[77,52],[105,74],[230,75],[230,52]],[[230,52],[230,75],[288,104],[320,104],[343,80],[368,52]]]){
      const m=plan.map(([x,z])=>[F(x),s*z]);k.slab(m,19,m,86,HULL);
    }
    part(-300,0,s*620);k.gunTo([F(350),57,s*75],[F(382),57,s*101],3.4,true);
    part(300,0,s*620);k.gunTo([F(246),57,s*80],[F(210),57,s*108],3.4,true);
  }
  part(0,330,0);
  for(const z of [-10,10]){k.seg([F(146),14,z],[F(178),14,z],6,BELT);k.seg([F(178),14,z],[F(210),14,z],5,HULL2)}
  k.slab(k.rect(F(357),F(331),14),18,k.rect(F(357),F(331),14),4,HULL);
  k.lathe(F(298),12,18,11,11,9,HULL2);
  part(-330,150,0);k.gunTo([15,44,16],[-4,44,16],2.4);                      // nez
  for(const d of [-1,1]){
    part(-200,150,d*300);k.gunTo([50,44,d*52],[50,44,d*71],2.4);              // flancs avant
    part(-200,150,d*680);k.gunTo([120,44,d*103],[110,44,d*118],2.4);          // pointe des sponsons
    part(300,150,d*500);k.gunTo([345,44,d*63],[357,44,d*79],2.4);             // arrière des sponsons
  }
  return faces.splice(0);
}

// LK II : capot moteur à l'avant, casemate et tourelle à l'arrière
function planLK(){
  const k=LK();
  tracksOf(k,[[237,160],[242,148],[252,142],[610,172],[617,185],[616,194],[600,210],[570,226],[350,227],[310,217],[250,180],[239,170]],55,77,200);
  part(0,0,0);k.prof([[262,138],[600,168],[612,192],[570,215],[350,215],[262,170]],-47,47,HULL2);
  part(-220,200,0);k.prof([[243,112],[432,104],[434,150],[262,139]],-46,46,HULL);
  part(0,230,0);
  const m=(x,w,t,b)=>[x,w,w,t,b];
  k.loft([m(432,42,106,166),m(442,50,79,167),m(468,60,77,170),m(568,60,77,177),m(590,57,100,180),m(622,48,170,182)],HULL);
  part(0,470,0);
  k.lathe(522,10,77,45,50,44,HULL);k.lathe(522,10,50,44,43,40,HULL2);
  k.lathe(540,12,43,26,32,25,HULL);
  part(-300,470,0);k.gunTo([481,64,0],[447,64,0],4);
  part(330,0,0);k.prof([[612,166],[663,174],[663,178],[606,186]],-9,9,BELT);
  return faces.splice(0);
}

// Fiat 3000 : cotes en pixels du plan du modèle 30 ; le modèle 21 n'en diffère ici que par l'armement
function planFiat(canon){
  const k=FI(),round=(x,z,r0,y0,r1,y1,col)=>{const o=r=>circle(r,18,(u,v)=>[x+u,z+v]);k.slab(o(r0),y0,o(r1),y1,col)};
  tracksOf(k,[[112,610],[130,545],[170,505],[240,470],[330,452],[420,458],[1000,530],[1055,560],[1078,610],[1070,660],[1030,705],[960,740],[850,752],[300,752],[210,725],[145,680]],152,230,230);
  part(0,0,0);k.prof([[365,440],[1000,440],[1000,640],[940,700],[365,700]],-140,140,HULL2);
  // Nez effilé
  part(-220,0,0);k.loft([[140,45,55,580,640],[260,60,100,500,690],[366,75,135,440,700]],HULL);
  // Poste de pilotage et capot moteur
  part(0,150,0);k.prof([[350,445],[366,382],[680,382],[680,445]],-137,137,HULL);
  part(150,150,0);k.prof([[680,357],[955,357],[985,385],[1010,445],[680,445]],-137,137,HULL);
  for(const s of [-1,1]){part(100,100,s*300);k.seg([695,420,s*180],[925,420,s*180],26,HULL2);k.seg([925,420,s*180],[965,432,s*150],10,BELT)}
  // Caisson du radiateur et queue en forme de benne
  part(300,0,0);k.prof([[995,468],[1062,468],[1062,655],[995,655]],-82,82,HULL);
  k.seg([1060,470,0],[1062,368,0],11,BELT);k.seg([1062,372,0],[1062,360,0],18,BELT);
  for(const s of [-1,1]){part(420,0,s*120);k.prof([[1050,505],[1245,468],[1215,555],[1150,605],[1060,622]],s*66,s*82,HULL2)}
  part(420,60,0);k.prof([[1108,436],[1230,455],[1220,500],[1100,492]],-66,66,HULL);
  k.seg([1215,555,-66],[1215,555,66],9,BELT);k.seg([1150,605,-66],[1150,605,66],9,BELT);
  // Tourelle octogonale et tourelleau décalé à gauche
  part(0,380,0);
  const base=[[375,-45],[420,-125],[515,-150],[610,-120],[678,-45],[678,45],[610,120],[515,150],[420,125],[375,45]];
  k.slab(base,382,base.map(([x,z])=>[532+(x-532)*.85,z*.86]),232,HULL);
  part(0,560,0);round(573,48,48,232,48,196,HULL2);const dome=faces.length;round(573,48,66,196,60,184,HULL);round(573,48,60,184,40,172,HULL);round(573,48,40,172,16,167,HULL);
  for(const f of faces.slice(dome))if(f.pts.length<=4)f.edge=f.edge.map(()=>false); // dôme lisse
  // Masque et armement
  part(-300,380,0);
  if(canon){
    k.prof([[362,278],[396,276],[398,345],[366,345]],-82,-14,HULL2);
    k.prof([[318,278],[372,278],[372,292],[318,292]],-60,-36,BELT);
    k.gunTo([370,317,-48],[135,317,-48],12,true);
  }else{
    k.prof([[368,288],[396,286],[397,348],[370,348]],-48,48,HULL2);
    for(const z of [-20,20])k.gunTo([374,319,z],[226,319,z],5.2);
  }
  return faces.splice(0);
}

// Train de roulement ou flanc dessiné sur la face de chaque chenille, relatif à son contour
const GEAR={
  sc1:[[108,184,271,227],(poly,disc)=>{
    for(const [x,y,r] of [[126,208,13],[250,205,17]]){
      disc(x,y,r,METAL);disc(x,y,r*.78,SLOT);
      for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);poly([[x-s,y+c],[x+c*r*.8,y+s*r*.8],[x+s,y-c]],METAL,false)}
      disc(x,y,r*.25,FRAME);
    }
    poly([[128,200],[238,200],[238,207],[128,207]],FRAME);
    for(const x of [150,176,210])poly([[x,190],[x+5,190],[x+5,212],[x,212]],FRAME);
    for(const [a,b] of [[138,162],[166,196],[204,232]]){
      for(let x=a+4;x<b;x+=8)disc(x,218,4,METAL,10);
      poly([[a,209],[b,209],[b,216],[a,216]],HULL2);
    }
  }],
  sch:[[895,295,190,470],(poly,disc)=>{
    const wheel=(x,y,r)=>{disc(x,y,r,METAL);disc(x,y,r*.78,SLOT)};
    // Barbotin denté à l'arrière, roue tendeuse à rayons à l'avant
    poly(circle(1,36,(u,v)=>[u,v]).map(([u,v],i)=>[256+u*(i%2?56:66),372+v*(i%2?56:66)]),METAL);
    disc(256,372,46,SLOT);disc(256,372,17,METAL);disc(256,372,7,FRAME,8);
    wheel(812,386,55);
    for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),n=Math.sin(a);poly([[812-5*n,386+5*c],[812+44*c,386+44*n],[812+5*n,386-5*c]],METAL,false)}
    disc(812,386,11,FRAME,10);
    // Ressorts, bielle et poutre porte-galets
    for(const [a,b] of [[352,386],[470,522],[690,724]])for(let y=352;y<396;y+=9)poly([[a,y+3],[b,y],[b,y+5],[a,y+8]],METAL,false);
    poly([[398,392],[470,346],[480,353],[408,398]],FRAME);
    poly([[352,317],[748,328],[748,347],[352,336]],FRAME);
    for(const x of [365,450,546,642,732])disc(x,327+(x-365)*.033,9,METAL,10);
    for(const x of [338,404,464,522,614,670,738])wheel(x,442,22);
    poly([[322,396],[760,396],[842,404],[788,440],[338,440],[316,418]],HULL2);
    for(const x of [338,404,464,522,614,670,738]){disc(x,423,11,METAL,10);disc(x,423,4,SLOT,8)}
  }],
  // Whippet : motifs du flanc tracés en pixels du plan (avant à droite, donc cadre donné de droite à gauche)
  whip:[[168,39,11,71],(poly,disc)=>{
    const bolt=(x,y,r=.7)=>disc(x,y,r,SLOT,6,false);
    const spokes=(x,y,r,n,w)=>{for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n,c=Math.cos(a),q=Math.sin(a);poly([[x-w*q,y+w*c],[x+r*c,y+r*q],[x+w*q,y-w*c]],METAL,false)}};
    // Panneaux des goulottes à boue ; le dernier est coupé en biais vers l'avant
    for(const [x0,x1,y] of [[57.3,75.5,49.3],[78.5,96.5,48.5],[99.8,116.5,47.5]])poly([[x0,y],[x1,y],[x1,61.5],[x0+1.5,61.5],[x0,60]],PLATE);
    poly([[119.8,46.3],[137,46.3],[143.5,48],[143.5,52],[142,54.5],[135,57.5],[125,61.5],[120.5,61.5],[119.8,60]],PLATE);
    // Auvents à l'angle avant de chaque panneau, avec leur rebord
    for(const [x,y] of [[69.3,47.5],[90.3,46.5],[110.3,45.5],[136.3,44.3]]){
      poly([[x,y],[x+8.5,y],[x+8.5,y+5],[x+3,y+5],[x+.5,y+2.5]],PLATE);
      poly([[x,y],[x+8.5,y],[x+8.5,y+1.3],[x,y+1.3]],SLOT);bolt(x+4.2,y+1.8);
    }
    for(const x of [77.2,98.2,118.2])for(const y of [53,56,59])bolt(x,y);
    // Arrière : moyeu boulonné, roue à croisillons, plaque ronde
    disc(22,56.4,3.9,PLATE);disc(22,56.4,1.4,SLOT,8);for(let i=0;i<6;i++){const a=i*Math.PI/3;bolt(22+2.7*Math.cos(a),56.4+2.7*Math.sin(a),.75)}
    disc(41.4,52.3,4.9,METAL);disc(41.4,52.3,3.9,SLOT);spokes(41.4,52.3,4.1,8,.8);disc(41.4,52.3,1.2,METAL,8);
    disc(51.1,55.9,4.7,PLATE,10);for(let i=0;i<5;i++){const a=i*2*Math.PI/5-1.57;bolt(51.1+3.7*Math.cos(a),55.9+3.7*Math.sin(a))}
    // Tringles de tension et galets étoilés
    for(const [x0,x1,y] of [[36.3,62,62.4],[102,114,65.2],[116,128,65]]){
      poly([[x0,y-.6],[x1,y+.4],[x1,y+1.4],[x0,y+.4]],BELT);
      for(const x of [x0+1,(x0+x1)/2,x1-1])disc(x,y+.2+(x-x0)/(x1-x0),1.1,BELT,8);
    }
    for(const x of [65.5,71.8,78.5,85.5,92.5,99.5]){disc(x,66.2,3.4,METAL);disc(x,66.2,2.5,SLOT,12);spokes(x,66.2,2.6,6,.9);disc(x,66.2,.8,FRAME,6)}
    // Avant : joint, support et bande d'identification
    poly([[145.3,42.5],[146,42.5],[146,62],[145.3,62]],SLOT,false);
    poly([[148,50.3],[152,50.3],[152,52],[148,52]],BELT);
    poly([[152,42.3],[159.5,42.3],[159.5,57.2],[152,59.8]],HOLE);
  },true],  // true : flanc en tôle (et non train de roulement apparent)
  // Fiat 3000 : poutre porteuse, rail supérieur, roue arrière à rayons, tendeur sous carter
  fiat:[[112,452,1078,752],(poly,disc)=>{
    poly([[385,540],[890,568],[890,655],[345,655]],FRAME);
    disc(258,588,88,FRAME,24);disc(258,588,62,PAD,20);disc(240,592,20,SLOT,10);
    disc(975,622,86,METAL,28);disc(975,622,72,SLOT,28);
    for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,c=Math.cos(a),s=Math.sin(a);poly([[975-5*s,622+5*c],[975+76*c-5*s,622+76*s+5*c],[975+76*c+5*s,622+76*s-5*c],[975+5*s,622-5*c]],METAL,false)}
    disc(975,622,18,METAL);disc(975,622,7,SLOT,8);
    for(const x of [335,405,490,560,655,725,820,890]){disc(x,722,24,METAL,14);disc(x,722,8,SLOT,8)}
    poly([[175,608],[245,608],[345,655],[975,650],[975,672],[885,714],[345,714],[185,634]],FRAME);
    for(const x of [428,595,722,858]){poly([[x-11,652],[x+11,652],[x+11,712],[x-11,712]],METAL);for(const y of [664,698])disc(x,y,5,SLOT,6,false)}
    poly([[372,478],[882,535],[876,558],[368,502]],FRAME);
    for(const x of [380,492,605,722,838]){const y=492+(x-380)*.125;disc(x,y,22,METAL,14);disc(x,y,7,SLOT,8)}
    poly([[420,500],[448,502],[448,575],[420,575]],METAL);
  }],
  a7:[[80,170,437,207],(poly,disc)=>{
    for(const [x,y] of [[108,180],[410,180]]){disc(x,y,13,METAL);disc(x,y,9,SLOT);disc(x,y,3,FRAME,8)}
    for(const a of [130,217,303]){
      for(let i=0;i<5;i++)disc(a+10+i*16,196,6,METAL,10);
      poly([[a,182],[a+83,182],[a+83,193],[a,193]],HULL2);
      for(let i=0;i<5;i++)disc(a+10+i*16,188,2,SLOT,6,false);
      poly([[a+28,172],[a+55,172],[a+55,182],[a+28,182]],FRAME);
    }
  }],
  lk2:[[237,142,617,227],(poly,disc)=>{
    poly([[248,152],[600,180],[606,192],[590,204],[565,218],[352,219],[314,209],[255,174]],HULL);
    for(const p of [[[342,174],[352,168],[425,170],[432,176],[432,190],[342,192]],[[450,178],[458,172],[550,176],[552,192],[450,192]]]){
      poly(p,HULL2);const [x0,x1]=[p[0][0],p[3][0]];
      for(const x of [x0+22,x1-16])poly([[x,170],[x+6,171],[x+6,188],[x,188]],FRAME);
    }
    poly([[300,164],[318,170],[316,192],[300,184]],SLOT);
    disc(594,192,11,FRAME);disc(594,192,5,SLOT,10);disc(259,166,7,SLOT,10);
    for(let x=340;x<580;x+=26)disc(x,212,3,SLOT,6,false);
  }]
};
GEAR.sc2=GEAR.sc1;GEAR.a7F=GEAR.a7M=GEAR.a7;
function planGear(f,add,id){
  const [[bx0,by0,bx1,by1],draw,plated]=GEAR[id]||GEAR.fiat;
  const xs=f.pts.map(p=>p[0]),ys=f.pts.map(p=>p[1]),z=f.pts[0][2];
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const at=([x,y])=>[x0+(x-bx0)/(bx1-bx0)*(x1-x0),y1-(y-by0)/(by1-by0)*(y1-y0),z];
  const poly=(p,col,line=true)=>add(f,p.map(at),col,line);
  const disc=(x,y,r,col,n=16,line=true)=>poly(circle(r,n,(u,v)=>[x+u,y+v]),col,line);
  const cx=(x0+x1)/2,cy=(y0+y1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2;
  add(f,f.pts.map(p=>[cx+(p[0]-cx)*(hx-20)/hx,cy+(p[1]-cy)*(hy-20)/hy,z]),plated?PLATE:SLOT);
  draw(poly,disc);
}

// Volets, portes, grilles et trappes des modèles relevés sur plan
function planDetails(id,stamp){
  const make=k=>{
    const rect=rectangle,at=(dir,a,b,shape,color)=>k.mark(stamp,dir,a,b,shape,color);
    const both=(x,y,shape,color)=>{at('z+',x,y,shape,color);at('z-',x,y,shape,color)};
    const door=(x,y,w,h)=>{both(x,y,rect(w,h),PLATE);both(x+w*.28,y,ngon(1.8,8),SLOT)};
    return{rect,at,both,door};
  };
  if(id==='sc1'||id==='sc2'){
    const {rect,at,both}=make(SC()),m2=id==='sc2',joints=m2?[95,113,140,180,220,260]:[94,135,175,217,259],px=m2?139:131;
    for(const x of joints)both(x,m2?168:167,rect(2,m2?27:31),PLATE);
    both(px,169,rect(10,10),PLATE);both(px,169,rect(3,6),HOLE);          // regard de flanc
    if(!m2){at('z-',97,171,rect(21,29),PLATE);at('z-',105,171,rect(2,8),SLOT)} // porte, à droite seulement
    at('x-',14,167,rect(10,10),PLATE);                                    // volet de pilotage
    at('x+',-16,192,rect(24,20),PLATE);                                   // porte arrière
    const hatches=m2?[[141,23],[141,-23],[184,23],[184,-23],[285,32],[285,-32],[90,11],[90,-29]]
                    :[[113,25],[113,-25],[147,25],[147,-25],[180,25],[180,-25],[281,-27],[283,0]];
    for(const [x,z] of hatches){at('y+',x,z,rect(17,17),PLATE);at('y+',x+5,z,rect(2,6),SLOT)}
  }else if(id==='a7'||id==='a7F'||id==='a7M'){
    const {rect,at,both,door}=make(AV());
    door(118,100,30,53);
    for(const x of [111,404])both(x,154,rect(66,29),PLATE);
    for(const x of [211,308])both(x,150,rect(30,19),PLATE);
    for(const x of [168,343]){both(x,82,rect(20,12),PLATE);both(x,82,rect(11,3),SLOT)}
    for(const x of [148,224,297,371])both(x,106,rect(3,86),PLATE);
    both(259,58,rect(46,12),PLATE);
    for(const x of [248,270])at('x-',x-259,18,rect(24,10),HOLE);
    // Grilles d'aération du toit
    for(const [a,b] of [[86,196],[336,442]])for(let x=a+10;x<b;x+=20)for(let z=-33;z<=33;z+=11)at('y+',x,z,rect(15,5),SLOT);
    for(let z=-24;z<=24;z+=8)at('x-',z,55,rect(3,12),SLOT);
  }else if(id==='f21'||id==='f30'){
    const {rect,at,both}=make(FI());
    for(const x of [445,525,662])both(x,413,rect(8,58),PLATE);
    both(590,300,rect(66,92),PLATE);for(const y of [275,330])both(560,y,rect(14,20),SLOT);   // porte de tourelle
    both(440,292,rect(10,34),HOLE);
    at('x+',0,310,rect(110,110),PLATE);at('x+',0,285,rect(30,10),HOLE);
    at('x+',0,562,rect(146,168),PLATE);
    at('x-',0,412,rect(130,56),PLATE);for(const z of [-35,35])at('x-',z,402,rect(30,9),HOLE); // volet du pilote
    at('y+',805,0,ngon(17,14),PLATE);at('y+',865,0,rect(32,190),SLOT);
    for(let z=-84;z<=84;z+=21)at('y+',865,z,rect(40,6),PLATE);
    for(const z of [-62,62]){at('y+',760,z,ngon(12,10),SLOT);at('y+',900,z,ngon(12,10),SLOT)}
  }else if(id==='su18'){
    const {rect,at,both}=make(planKit(12,1470,722));
    const star=r=>Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.4:r;return[d*Math.cos(a),d*Math.sin(a)]});
    both(655,170,star(52),[200,52,40]);
    for(const z of [-38,38]){at('x+',z,130,rect(70,200),PLATE);at('x+',z>0?12:-12,130,rect(8,50),SLOT)}  // portes arrière
  }else if(id==='mk8'){
    const {rect,at,both}=make(M8());
    for(const [x,y] of [[40,86],[49,93],[57,100],[67,108],[78,112]])both(x,y,ngon(3,8),SLOT);
    both(126,22,ngon(4,8),SLOT);
    both(148,72,rect(24,46),PLATE);both(150,63,ngon(9,14),PLATE);both(190,77,rect(7,7),PLATE);
    for(const z of [-13,13])at('x-',z,22,rect(14,8),HOLE);
    for(let z=-24;z<=24;z+=8)at('y+',204,z,rect(60,3),SLOT);
    for(let x=256;x<290;x+=9)at('y+',x,0,rect(4,48),SLOT);
  }else if(id==='mk4'||id==='mkD'){
    const {rect,at,both}=make(M4());
    for(const x of [105,127,208,250,283])both(x,58,rect(2.5,52),PLATE);
    both(160,38,rect(25,22),PLATE);hub(both,195,41,4);
    for(const [x,y,r] of [[103,48,4],[232,55,5],[242,62,5],[312,70,4],[330,78,5],[56,45,4]])hub(both,x,y,r);
    for(const z of [-12,12])at('x-',z,22,rect(13,6),HOLE);
    // Bandes d'identification à l'avant des chenilles
    both(70,43,rect(9,17),[236,236,228]);both(62,43,rect(7,14),[196,62,52]);
  }else if(id==='kw'){
    const {rect,at,both,door}=make(KW()),F=x=>436-x;
    both(F(240),54,rect(30,40),PLATE);both(F(357),55,rect(22,40),PLATE);
    for(const x of [75,175,230,300,370])both(F(x),52,rect(3,66),PLATE);
    for(const x of [88,320,400])both(F(x),52,ngon(3,8),SLOT);
    for(const [x,r] of [[240,10],[298,11],[343,13]])at('y+',F(x),0,ngon(r,16),PLATE);
    for(const x of [145,175])for(const z of [-38,38])at('y+',F(x),z,rect(7,22),SLOT);
    for(const z of [-18,0,18])at('x-',z,30,rect(9,4),HOLE);
  }else if(id==='lk2'){
    const {rect,at,both,door}=make(LK());
    door(490,117,44,64);both(535,100,rect(16,14),PLATE);both(535,100,rect(9,3),SLOT);both(414,146,rect(52,10),SLOT);
    for(let x=250;x<285;x+=7)at('y+',x,0,rect(3,56),SLOT);
    at('y+',350,0,rect(120,44),PLATE);
    both(525,60,rect(14,5),HOLE);
    for(const z of [-30,0,30])at('x-',z,96,rect(15,5),HOLE);
    for(let y=117;y<=134;y+=4.2)at('x-',0,y,rect(70,2.4),SLOT); // calandre
  }else return false;
  return true;
}

// ---- A7V et dérivés (7,34 m de long, 3,06 m de large, 3,30 m de haut) ----
function buildA7(m){
  if(m==='a7U')return buildA7U();
  if(m==='a7'||m==='a7F')return planA7(m==='a7F');
  // Coordonnées en cm (x depuis l'avant, y depuis le sol), 2 unités par cm
  const D=(x,y,z)=>P(x*2,580-y*2,z*2);
  const prof=(p,z0,z1,col,o)=>solid(p.map(([x,y])=>D(x,y,z0)),p.map(([x,y])=>D(x,y,z1)),col,o);
  const slab=(a,ya,b,yb,col)=>solid(a.map(([x,z])=>D(x,ya,z)),b.map(([x,z])=>D(x,yb,z)),col);
  const rect=(x0,x1,w)=>[[x0,-w],[x1,-w],[x1,w],[x0,w]];
  const oct=(a,b,c,d,w0,w1,w2)=>[[a,-w0],[b,-w1],[c,-w1],[d,-w2],[d,w2],[c,w1],[b,w1],[a,w0]];
  const mgAt=(x,y,z,axis,len)=>gun(2*x,580-2*y,2*z,axis,len);
  // Châssis chenillé, commun aux deux types de caisse
  const track=hull2d([...circle(42,18,(u,v)=>[165+u,42+v]),...circle(42,18,(u,v)=>[545+u,42+v]),[230,0],[480,0]]);
  for(const s of [-1,1]){part(0,0,s*240);prof(track,s*72,s*122,BELT,{cap:FRAME})}
  part(0,0,0);prof([[160,40],[560,40],[560,86],[160,86]],-72,72,HULL2);
  if(m==='a7L'){
    part(0,190,0);prof([[40,86],[690,86],[690,104],[40,104]],-140,140,WOOD);
    for(const s of [-1,1]){part(0,300,s*190);prof([[45,104],[270,104],[270,165],[45,165]],s*130,s*140,HULL);prof([[460,104],[685,104],[685,165],[460,165]],s*130,s*140,HULL)}
    part(-260,330,0);prof([[40,104],[52,104],[52,165],[40,165]],-130,130,HULL);
    part(260,330,0);prof([[678,104],[690,104],[690,165],[678,165]],-130,130,HULL);
    part(0,430,0);prof([[285,104],[445,104],[445,185],[285,185]],-75,75,HULL2);           // capot moteur
    part(0,640,0);
    for(const x of [292,430])for(const z of [-66,60])prof([[x,185],[x+8,185],[x+8,255],[x,255]],z,z+6,BELT);
    prof([[270,255],[460,255],[460,266],[270,266]],-90,90,WOOD);                          // toit du poste de conduite
    return faces.splice(0);
  }
  const mid=oct(0,120,600,734,62,153,70);
  part(0,200,0);
  slab(oct(75,140,590,680,55,150,62),62,mid,170,HULL2);
  slab(mid,170,oct(92,160,575,655,48,134,56),260,HULL);
  part(0,420,0);slab(rect(280,452,86),260,rect(284,448,82),312,HULL);
  slab(rect(284,448,82),312,rect(305,428,60),330,HULL2);
  for(const s of [-1,1]){
    part(0,200,s*300);mgAt(255,188,s*149,2,s*70);mgAt(470,188,s*149,2,s*70);
    part(330,200,s*80);mgAt(712,188,s*36,0,80);
  }
  if(m==='a7F'){
    for(const s of [-1,1]){part(-320,200,s*80);mgAt(30,192,s*28,0,-90)}
  }else{
    part(-320,200,0);
    cannon(44,580-2*192,0,180);
  }
  return faces.splice(0);
}
// A7V-U : chenilles enveloppantes à la britannique et canons en sponsons
function buildA7U(){
  const shape=[[40,190],[70,135],[150,105],[330,85],[850,92],[1180,175],[1420,330],[1450,400],[1420,470],[1320,500],[420,505],[260,450],[90,320]];
  for(const s of [-1,1]){
    part(0,0,s*220);side(shape,s*140,s*255,BELT,{cap:FRAME});
    part(0,0,s*400);
    const plan=[[640,255],[1010,255],[1010,300],[940,365],[720,365],[640,305]];
    solid(plan.map(([x,z])=>P(x,150,s*z)),plan.map(([x,z])=>P(x,395,s*z)),HULL);
    part(-260,0,s*430);cannon(665,262,s*315,165);
    part(0,0,s*580);gun(920,230,s*364,2,s*75);
  }
  part(0,0,0);side([[160,140],[340,92],[850,98],[1170,185],[1300,300],[1300,440],[430,470],[170,300]],-140,140,HULL2);
  part(0,250,0);box(330,640,-45,95,-125,125,HULL);                       // poste d'observation
  side([[330,-45],[640,-45],[600,-78],[370,-78]],-100,100,HULL2);
  part(-250,250,0);gun(330,20,0,0,-90);
  part(250,250,0);gun(640,20,0,0,90);
  return faces.splice(0);
}

// ---- Autres véhicules : dimensions publiées, formes simplifiées ----
// Coordonnées en cm (x depuis l'avant, y depuis le sol, z latéral)
function kit(length){
  const S=1500/length;
  const D=(x,y,z)=>P(x*S,580-y*S,z*S);
  const prof=(p,z0,z1,col,o)=>solid(p.map(([x,y])=>D(x,y,z0)),p.map(([x,y])=>D(x,y,z1)),col,o);
  const slab=(a,ya,b,yb,col)=>solid(a.map(([x,z])=>D(x,ya,z)),b.map(([x,z])=>D(x,yb,z)),col);
  const rect=(x0,x1,w,z=0)=>[[x0,z-w],[x1,z-w],[x1,z+w],[x0,z+w]];
  const lathe=(x,z,y0,r0,y1,r1,n,col)=>{
    const f=r=>circle(r,n,(u,v)=>[u,v]).map(([u,v])=>{const a=Math.PI/n,c=Math.cos(a),s=Math.sin(a);return[x+u*c-v*s,z+u*s+v*c]});
    slab(f(r0),y0,f(r1),y1,col);
  };
  // Cylindre entre deux points
  const seg=(a,b,r,col)=>{
    let d=sub(b,a);const l=Math.hypot(...d);d=d.map(v=>v/l);
    let u=cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]);const m=Math.hypot(...u);u=u.map(v=>v/m);
    const w=cross(d,u);
    const ring=p=>circle(1,8,(c,s)=>D(...p.map((v,i)=>v+r*(c*u[i]+s*w[i]))));
    solid(ring(a),ring(b),col);
  };
  const mg=(x,y,z,axis,dir)=>gun(x*S,580-y*S,z*S,axis,dir*90);
  const aim=(x,y,z,dx,dz,dy=0,len=90)=>weapon(ARMS.mg,D(x,y,z),[dx,dy,dz],len,13);
  const shot=(x,y,z,dx,dy,dz,len,r)=>{
    const p=D(x,y,z),d=sub(D(x+dx,y+dy,z+dz),p);
    weapon(ARMS.canon,p,d,len*S,r*S*1.1);
  };
  const tracks=(shape,zin,zout,out=220)=>{for(const s of [-1,1]){part(0,0,s*out);prof(shape,s*zin,s*zout,BELT,{cap:FRAME})}};
  const oval=(x0,x1,r)=>hull2d([...circle(r,16,(u,v)=>[x0+u,r+v]),...circle(r,16,(u,v)=>[x1+u,r+v])]);
  const arm=(id,a,b)=>fullWeapon(id,D(...a),D(...b));
  return{prof,slab,rect,lathe,seg,mg,aim,shot,tracks,oval,arm};
}
const BUILD={
  sch(){
    // Cotes relevées en pixels sur le plan (avant à droite) : c = pixels -> cm
    const k=kit(632),s=.529,c=(px,py)=>[(1215-px)*s,(480-py)*s],pr=a=>a.map(p=>c(...p));
    k.tracks(hull2d(pr([[190,340],[200,310],[250,295],[780,308],[880,345],[895,400],[845,450],[740,470],[340,470],[235,450],[200,400]])),55,98);
    part(0,0,0);k.prof(pr([[190,300],[900,300],[880,390],[220,390]]),-55,55,HULL2);
    // Vu de dessus, le nez se rétrécit vers l'avant ; deux queues encadrent l'arrière
    const X=px=>c(px,0)[0],Y=py=>c(0,py)[1];
    const nose=(from,to,w0,w1)=>[[X(to),-w1],[X(from),-w0],[X(from),w0],[X(to),w1]];
    part(0,190,0);
    k.prof(pr([[140,255],[840,255],[840,315],[140,315]]),-102,102,HULL2);                  // ceinture
    k.slab(nose(840,1000,102,84),Y(315),nose(840,1110,102,74),Y(255),HULL2);
    k.prof(pr([[145,55],[840,55],[840,255],[145,255]]),-106,106,HULL);                     // caisse
    k.slab(nose(840,1120,106,74),Y(255),nose(840,848,106,104),Y(92),HULL);                 // glacis
    part(200,0,0);k.slab(nose(900,1045,55,40),Y(388),nose(900,1180,80,58),Y(262),HULL2);   // étrave
    part(280,120,0);k.prof(pr([[1040,342],[1188,182],[1220,184],[1080,347]]),-5,5,BELT);   // coupe-fils
    for(const z of [-48,48]){part(-250,0,z*3);k.prof(pr([[20,318],[140,318],[140,390],[90,380]]),z-14,z+14,HULL2)}
    part(0,380,0);k.slab(k.rect(c(830,0)[0],c(160,0)[0],98),c(0,55)[1],k.rect(c(800,0)[0],c(180,0)[0],45),c(0,40)[1],HULL2);
    for(const z of [-1,1]){
      part(0,460,z*120);k.seg([X(170),Y(30),z*96],[X(650),Y(30),z*96],4,BELT);
      for(const px of [175,330,490,645])k.seg([X(px),Y(56),z*96],[X(px),Y(30),z*96],3,BELT);
      part(280,120,z*90);k.seg([X(1196),Y(190),z*3],[X(1110),Y(256),z*72],3.5,BELT);
    }
    part(-260,260,0);k.seg([X(150),Y(300),80],[X(158),Y(120),80],6,GUN);k.seg([X(158),Y(120),80],[X(196),Y(30),80],6,GUN);  // échappement
    part(0,520,0);k.seg([X(842),Y(40),-30],[X(812),Y(40),-30],13,BELT);                      // phare
    k.lathe(c(740,0)[0],0,c(0,40)[1],40,c(0,18)[1],28,8,HULL);
    // Rotules de mitrailleuse sur les flancs, canon de 75 à l'avant droit
    for(const z of [-1,1]){
      part(0,190,z*260);const x=c(390,0)[0],y=c(0,195)[1];
      k.seg([x,y,z*106],[x,y,z*120],25,HULL2);k.seg([x,y,z*120],[x,y,z*128],15,HULL);k.mg(x,y,z*128,2,z);
    }
    part(-220,190,-260);const x=c(815,0)[0];
    k.prof([[x-25,135],[x+45,135],[x+45,185],[x-25,185]],-120,-106,HULL2);k.shot(x-20,160,-113,-1,0,0,60,9);
  },
  scA(){
    const k=kit(1150);
    for(const s of [-1,1]){
      part(-200,0,s*220);k.prof(k.oval(90,470,48),s*70,s*125,BELT,{cap:FRAME});
      part(200,0,s*220);k.prof(k.oval(710,1090,48),s*70,s*125,BELT,{cap:FRAME});
    }
    part(-200,0,0);k.prof([[60,60],[500,60],[540,130],[40,130]],-70,70,HULL2);
    for(const s of [-1,1]){part(-200,200,s*140);k.prof([[190,130],[390,130],[340,230],[240,230]],s*38,s*60,HULL)}
    part(-200,420,0);k.arm('gpf194',[-10,300,0],[440,172,0]); // véhicule ouvert : le canon est montré entier
    part(200,0,0);k.prof([[680,60],[1110,60],[1130,120],[660,120]],-70,70,HULL2);
    part(200,240,0);k.prof([[670,120],[1130,120],[1130,225],[1060,255],[740,255],[670,215]],-110,110,HULL);
    part(0,100,0);k.seg([540,95,0],[660,95,0],7,BELT);
  },
  fi2(){
    const k=kit(740),s=2.633,c=(px,py)=>[(303-px)*s,(154-py)*s],pr=a=>a.map(p=>c(...p));
    const X=px=>c(px,0)[0],Y=py=>c(0,py)[1];
    k.tracks(hull2d(pr([[22,112],[28,97],[45,90],[283,90],[300,105],[303,120],[290,138],[215,154],[95,154],[40,135]])),98,142,250);
    part(0,0,0);k.prof(pr([[45,84],[275,84],[260,135],[60,135]]),-98,98,HULL2);
    for(const z of [-1,1]){part(0,120,z*330);k.prof(pr([[38,84],[283,84],[290,108],[272,132],[55,132],[33,108]]),z*142,z*152,HULL)} // jupes
    part(0,200,0);k.slab(k.rect(X(262),X(38),152),Y(84),k.rect(X(222),X(68),128),Y(41),HULL);
    part(-220,200,0);k.prof(pr([[228,50],[250,52],[265,62],[283,84],[228,84]]),-48,48,HULL2);   // poste du pilote
    // Tourelle hémisphérique
    part(0,420,0);const t=X(146),r=84,h=Y(41);
    k.lathe(t,0,h,r,h+42,73,16,HULL);k.lathe(t,0,h+42,73,h+68,48,16,HULL);k.lathe(t,0,h+68,48,h+83,18,16,HULL2);
    part(-300,420,0);k.shot(t-70,h+37,0,-1,0,0,42,9);
    // 7 mitrailleuses : 2 aux angles avant, 1 par flanc, 3 à l'arrière
    for(const z of [-1,1]){
      part(-230,200,z*150);k.aim(X(228),260,z*112,-1,z);
      part(0,200,z*290);k.mg(X(132),245,z*138,2,z);
      part(230,200,z*150);k.aim(X(58),245,z*112,1,z);
    }
    part(260,200,0);k.mg(X(50),245,0,0,1);
  },
  whip(){
    // Cotes en pixels du plan (flanc droit, avant à droite). Moteur à l'avant, casemate à l'arrière.
    const k=kit(609),s=3.91,c=(px,py)=>[(167-px)*s,(71-py)*s],pr=a=>a.map(p=>c(...p)),Y=py=>c(0,py)[1];
    k.tracks(hull2d(pr([[11,55],[14,49],[20,46],[30,45],[150,36.5],[160,39],[166,45],[168,52],[163,59],[150,64],[122,71],[55,71],[30,68],[17,64],[12,60]])),80,131);
    part(0,0,0);k.prof(pr([[28,45],[150,40],[145,62],[35,62]]),-80,80,HULL2);
    part(-200,230,0);k.prof(pr([[95,44],[95,26],[147,27],[150,33],[150,41]]),-62,62,HULL);        // capot moteur
    part(250,150,0);k.prof(pr([[30,46],[30,37],[46,37],[46,46]]),-70,70,HULL);
    for(const z of [-45,45])k.seg([535,Y(37),z],[560,Y(40),z],5,BELT);                             // crochets
    // Casemate dissymétrique [x, z] : la moitié gauche (z>0) avance, grand pan coupé à l'arrière droit
    const body=x=>[[x,-47],[x+29,-72],[455,-72],[481,-25],[481,63],[455,106],[x,106]];
    const nib=(f,r)=>[[f,9],[r,3],[r,106],[f,75]];
    const levels=[[Y(42),282,312],[Y(26),282,312],[Y(15),313,330],[Y(3),322,338]];                // hauteur, saillie, retrait
    part(80,300,0);
    for(let i=1;i<levels.length;i++){
      const [y0,f0,r0]=levels[i-1],[y1,f1,r1]=levels[i];
      k.slab(body(r0),y0,body(r1),y1,HULL);k.slab(nib(f0,r0),y0,nib(f1,r1),y1,HULL);
    }
    part(80,420,0);k.lathe(405,42,Y(3),34,Y(3)+8,31,12,HULL2);                                     // trappe décalée à gauche
    // Rotule bombée posée sur la face (normale nx, nz), canon d'environ 60 cm relevé de « dy »
    const mount=(x,y,z,nx,nz,dy)=>{
      const out=d=>[x+nx*d,y,z+nz*d];
      k.seg(out(0),out(8),16,HULL2);k.seg(out(8),out(14),11,HULL2);
      k.aim(...out(9),nx,nz,dy,128);
    };
    part(-200,300,0);mount(314,Y(15),45,-1,0,.23);
    part(300,300,0);mount(481,Y(15),30,1,0,.28);
    for(const [z,d] of [[-72,-1],[106,1]]){part(80,300,d*240);mount(c(57,0)[0],Y(15),z,0,d,.18)}
  },
  medB(){
    const k=kit(690);
    k.tracks([[0,125],[35,170],[150,200],[420,190],[665,85],[690,50],[655,10],[540,0],[300,0],[130,35],[20,90]],65,112,240);
    part(0,0,0);k.prof([[60,70],[200,40],[540,40],[600,95],[420,185],[150,195],[60,150]],-65,65,HULL2);
    part(0,240,0);
    const plan=(a,b,w)=>[[a,-w+25],[a+30,-w],[b-30,-w],[b,-w+25],[b,w-25],[b-30,w],[a+30,w],[a,w-25]];
    k.slab(plan(80,310,85),188,plan(95,295,72),260,HULL);
    for(const s of [-1,1]){
      part(0,0,s*380);k.prof([[230,45],[330,45],[330,160],[230,160]],s*112,s*135,HULL2);
      part(0,240,s*230);k.mg(200,228,s*78,2,s);
    }
    part(-220,240,0);k.mg(88,228,0,0,-1);
    part(220,240,0);k.mg(305,228,0,0,1);
  },
  obs(){
    const k=kit(670);
    k.tracks([[0,85],[40,125],[620,125],[670,80],[630,20],[540,0],[120,0],[30,35]],75,117);
    part(0,0,0);k.prof([[40,55],[630,55],[630,125],[40,125]],-75,75,HULL2);
    part(0,190,0);k.prof([[45,125],[640,125],[640,175],[590,200],[110,200],[45,160]],-95,95,HULL);
    part(0,380,0);k.lathe(310,0,200,85,275,72,8,HULL);k.lathe(310,0,275,45,297,32,8,HULL2);
    part(-300,380,0);k.shot(232,240,0,-1,0,0,120,10);
    part(-120,320,0);k.lathe(140,0,200,40,245,30,8,HULL2);part(-260,320,0);k.mg(108,225,0,0,-1);
    part(150,320,0);k.lathe(500,0,200,40,245,30,8,HULL2);part(300,320,0);k.mg(532,225,0,0,1);
  }
};
// Char Tsar, en pixels du plan (vue de côté agrandie 4 fois ; z mesuré sur la vue arrière)
function planTsar(){
  const k=planKit(33,1325,722);
  const ring=(cx,cy,r,n=24)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(i/n*2*Math.PI),cy+r*Math.sin(i/n*2*Math.PI)]);
  for(const s of [-1,1]){
    const z=s*265;
    part(0,0,s*350);
    const out=ring(376,379,343),inn=ring(376,379,316);
    out.forEach((q,i)=>{const j=(i+1)%24;k.prof([q,out[j],inn[j],inn[i]],z-20,z+20,BELT)});   // jante
    // rayons plats, dans deux plans parallèles : des tubes inclinés se découpaient entre eux par dizaines de milliers
    ring(376,379,318,36).forEach(([x,y],i)=>{
      const w=2.6/318,u=(y-379)*w,v=(376-x)*w,d=z+(i%2?9:-9);
      k.prof([[376+u,379+v],[x+u,y+v],[x-u,y-v],[376-u,379-v]],d-2.6,d+2.6,METAL);
    });
    k.prof(ring(376,379,68,16),z-24,z+24,HULL2);k.seg([376,379,z-34],[376,379,z+34],24,BELT);   // moyeu
    // Poutres en treillis de part et d'autre de la roue
    part(0,0,s*560);
    for(const w of [z-34,z+34]){
      const top=x=>366-(x-420)*.2,low=x=>394+(x-420)*.29;
      k.seg([400,368,w],[640,top(640),w],7,HULL);k.seg([400,392,w],[640,low(640),w],7,HULL);
      for(let x=450;x<640;x+=47){k.seg([x,top(x),w],[x,low(x),w],4,HULL2);k.seg([x,top(x),w],[x+47,low(x+47),w],4,HULL2)}
    }
    k.prof([[636,322],[732,300],[732,460],[636,455]],z-48,z+48,HULL2);
  }
  part(0,0,0);k.seg([376,379,-265],[376,379,265],21,METAL);                                      // essieu
  // Caisse en travers, effilée vers les nacelles latérales
  k.prof([[730,298],[865,298],[865,460],[730,460]],-215,215,HULL);
  for(const s of [-1,1]){
    part(0,0,s*500);
    k.slab([[730,s*215],[865,s*215],[832,s*385],[732,s*385]],298,[[730,s*215],[865,s*215],[832,s*385],[732,s*385]],460,HULL);
    // nacelle en demi-rond avec son canon, petite coupole dessous
    const nose=[[732,s*385],[832,s*385],[828,s*430],[808,s*460],[782,s*470],[756,s*460],[736,s*430]];
    k.slab(nose,302,nose,440,HULL2);
    k.seg([782,440,s*425],[782,458,s*425],24,BELT);
    k.gunTo([782,368,s*455],[782,368,s*548],9,true);
    for(const y of [330,408])k.seg([782,y,s*467],[782,y,s*472],9,BELT);
    // jambes de force vers la poutre arrière
    part(300,0,s*200);k.seg([862,450,s*210],[1022,450,s*70],7,HULL2);
  }
  // Tourelle haute : collier, col étroit, cylindre à regards, calotte
  part(0,330,0);
  k.lathe(800,12,298,79,258,79,HULL2);k.lathe(800,12,258,55,208,55,HULL);
  k.lathe(800,12,208,60,196,87,HULL2);k.lathe(800,12,196,87,125,87,HULL);k.lathe(800,12,125,70,101,26,HULL2);
  // Tourelle basse, sous la caisse
  part(0,-250,0);k.lathe(800,12,460,57,566,57,HULL);
  for(const [y,r,n] of [[163,87,6],[513,57,4]])for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n,c=Math.cos(a),q=Math.sin(a);
    part(0,y<300?330:-250,0);k.seg([800+c*(r-6),y,q*(r-6)],[800+c*(r+1),y,q*(r+1)],11,BELT);
  }
  part(-220,330,0);k.gunTo([722,163,0],[678,163,0],5);                              // 1 en haut à l'avant
  part(-220,-250,0);k.gunTo([750,520,0],[718,520,0],4);part(220,-250,0);k.gunTo([850,520,0],[882,520,0],4); // 2 en bas
  // Poutre arrière et son triple rouleau
  part(350,0,0);
  k.loft([[865,60,60,305,458],[1015,60,60,426,540],[1075,22,22,474,578],[1225,22,22,595,652]],HULL);
  for(const z of [-55,0,55]){part(500,0,z*3);k.prof(ring(1300,664,58,16),z-23,z+23,BELT,{cap:WOOD})}
  part(500,0,0);k.seg([1300,664,-90],[1300,664,90],9,METAL);
  k.seg([1225,600,0],[1300,664,0],10,HULL2);
  return faces.splice(0);
}
// ---- T-18 et SU-18 : cotes en pixels du plan du T-18 (le SU-18 reprend son châssis) ----
function planT18(spg){
  const k=planKit(12,1470,722),{prof,slab,loft,lathe,seg,gunTo}=k;
  const track=[[12,560],[22,510],[50,465],[90,440],[135,432],[420,410],[600,412],[800,430],[1080,470],[1140,520],[1158,570],[1140,620],[1090,670],[1000,700],[850,722],[250,722],[120,690],[40,630]];
  for(const s of [-1,1]){part(0,0,s*230);prof(track,s*188,s*295,BELT,{cap:FRAME})}
  part(0,0,0);
  loft([[120,100,100,402,440],[215,135,135,390,520],[420,186,186,362,650],[480,186,186,270,650],[960,186,186,270,650],[1065,186,186,282,600],[1100,150,150,420,560]],HULL);
  // Niches au-dessus des chenilles
  for(const s of [-1,1]){part(0,80,s*300);
    const plan=[[500,s*180],[630,s*277],[885,s*277],[975,s*180]];
    slab(plan,372,plan,278,HULL);
    // Garde-boue : tôle mince sur toute la longueur de la chenille, avec sa patte avant
    const fender=[[150,396],[420,362],[665,360],[965,427],[1075,449]];
    for(let i=0;i<fender.length-1;i++){const [[a,ya],[b,yb]]=[fender[i],fender[i+1]];prof([[a,ya],[b,yb],[b,yb+10],[a,ya+10]],s*188,s*296,HULL2)}
    prof([[150,400],[172,398],[172,434],[150,436]],s*272,s*292,HULL2);
  }
  part(160,260,0);prof([[858,270],[893,222],[915,215],[1000,270]],-70,70,HULL2);   // prise d'air du moteur
  // Queue de franchissement
  for(const s of [-1,1]){part(330,0,s*90);
    prof([[1075,398],[1405,396],[1405,418],[1080,422]],s*66,s*86,HULL2);
    prof([[1130,545],[1398,404],[1420,420],[1150,572]],s*66,s*80,HULL2);
    prof([[1150,420],[1170,420],[1195,535],[1175,545]],s*66,s*76,HULL2);
    prof([[1396,398],[1468,312],[1482,320],[1420,420]],s*66,s*86,BELT);
  }
  part(330,0,0);prof([[1330,398],[1405,397],[1405,410],[1330,411]],-66,66,HULL2);
  if(spg){
    // Casemate : pan avant évasé puis flanc arrière en triangle (arête en diagonale sur le plan couleur)
    part(0,380,0);
    slab([[220,-110],[220,110],[520,190],[817,190],[817,-190],[520,-190]],278,[[330,-80],[330,80],[630,160],[631,160],[631,-160],[630,-160]],-10,HULL);
    // Armature ouverte qui porte la casemate à l'avant : deux montants par côté et une traverse
    for(const s of [-1,1]){part(0,150,s*110);
      prof([[218,278],[248,278],[246,390],[216,392]],s*86,s*106,HULL2);
      prof([[398,278],[430,278],[430,368],[398,374]],s*86,s*106,HULL2);
    }
    part(-60,150,0);prof([[218,278],[248,278],[248,296],[218,296]],-86,86,HULL2);
    part(-300,260,0);
    // Jonction : collerette sur le pan incliné, manchon, tube plus fin et berceau relié sous le manchon
    seg([300,150,0],[240,150,0],50,HULL2);
    seg([252,134,0],[178,134,0],31,GUN);seg([178,134,0],[84,134,0],20,GUN);seg([84,134,0],[-2,134,0],25,BELT);
    seg([258,185,0],[96,185,0],15,BELT);
    prof([[182,140],[212,140],[212,184],[182,184]],-11,11,BELT);
    weapon(ARMS.canon,k.at(290,134,0),[-1,0,0],k.len(290),1);
  }else{
    part(0,330,0);
    const low=[[462,0],[515,-183],[750,-183],[855,0],[750,183],[515,183]],high=[[500,0],[540,-142],[730,-142],[815,0],[730,142],[540,142]];
    slab(low,270,high,117,HULL);
    part(0,520,0);lathe(652,16,117,102,78,102,HULL2);
    lathe(652,16,78,118,45,112,HULL);lathe(652,16,45,112,14,70,HULL);
    // Canon à gauche, mitrailleuse jumelée à droite, chacun sur son pan avant
    part(-300,330,120);prof([[462,150],[515,145],[515,235],[466,232]],55,125,HULL2);
    gunTo([495,181,90],[312,181,143],13,true);seg([480,208,95],[372,208,126],12,BELT);
    part(-300,330,-120);seg([505,198,-86],[478,198,-94],30,HULL2);
    for(const dz of [-9,9])gunTo([500,198,-88+dz],[405,198,-116+dz],7);
  }
  return faces.splice(0);
}
// Train de roulement du T-18 : suspension à ressorts verticaux
function t18Gear(f,add){
  const xs=f.pts.map(p=>p[0]),ys=f.pts.map(p=>p[1]),z=f.pts[0][2];
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const at=([x,y])=>[x0+(x-12)/1146*(x1-x0),y1-(y-410)/312*(y1-y0),z];
  const poly=(p,col,line=true)=>add(f,p.map(at),col,line);
  const disc=(x,y,r,col,n=16,line=true)=>poly(circle(r,n,(u,v)=>[x+u,y+v]),col,line);
  const cx=(x0+x1)/2,cy=(y0+y1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2;
  add(f,f.pts.map(p=>[cx+(p[0]-cx)*(hx-24)/hx,cy+(p[1]-cy)*(hy-24)/hy,z]),SLOT);
  poly([[230,470],[600,445],[900,460],[1000,540],[960,625],[270,625],[225,560]],HULL2,false);
  for(const [x,y] of [[390,445],[490,442],[590,442],[825,462]]){disc(x,y,26,METAL,14);disc(x,y,8,SLOT,8,false)}
  for(const x of [435,655,880]){poly([[x-14,490],[x+14,490],[x+14,525],[x-14,525]],METAL);poly([[x-28,525],[x+28,525],[x+28,615],[x-28,615]],FRAME);poly([[x-12,615],[x+12,615],[x+12,660],[x-12,660]],METAL)}
  for(const x of [282,377,492,600,715,818,932]){disc(x,673,40,METAL,18);disc(x,673,27,PAD,16);disc(x,673,9,SLOT,8,false)}
  poly([[303,632],[318,642],[418,508],[403,498]],METAL);                                  // tendeur
  poly([[135,553],[300,545],[300,560],[135,568]],FRAME);
  disc(135,560,115,METAL,30);disc(135,560,96,HULL,28);disc(135,560,32,METAL,14);disc(135,560,12,SLOT,8,false);
  poly(circle(1,28,(u,v)=>[u,v]).map(([u,v],i)=>[1052+u*(i%2?80:96),580+v*(i%2?80:96)]),METAL);
  disc(1052,580,66,HULL,22);disc(1052,580,32,METAL,14);disc(1052,580,15,SLOT,8,false);
}

function buildExtra(m){
  if(m==='mkD')return buildMark('mk4',false);
  if(m==='a7M')return buildA7('a7');
  const drawn={sc1:()=>planSaint(false),sc2:()=>planSaint(true),mk8:planMk8,kw:planKW,lk2:planLK,f21:()=>planFiat(false),f30:()=>planFiat(true),tsar:planTsar,t18:()=>planT18(false),su18:()=>planT18(true)}[m];
  if(drawn)return drawn();
  BUILD[m]();
  return faces.splice(0);
}
// ---- Style dessin animé et détails peints sur les faces ----
// Un détail est un polygone dans le plan d'une face, placé juste après elle : l'arbre BSP conserve cet ordre.
const INK=[34,36,32],PAD=[118,120,116],SLOT=[62,64,62],PLATE=[1,1,1],RIVET=[2,2,2],METAL=[150,154,150],HOLE=[44,46,44];
const PALETTES={ // coque, coque sombre, chenille, flanc, bois, armes
  'Royaume-Uni':[[168,160,92],[142,136,78],[88,86,80],[156,149,86],[176,132,82],[66,70,76]],
  'France':[[126,160,140],[104,136,120],[82,86,86],[114,148,130],[178,138,90],[62,68,76]],
  'Allemagne':[[148,160,150],[124,136,128],[80,82,84],[136,148,138],[170,132,90],[60,64,72]],
  'Italie':[[184,170,116],[158,144,96],[90,86,78],[172,158,106],[168,122,78],[66,68,72]],
  'États-Unis':[[128,134,88],[108,114,74],[80,82,74],[118,124,80],[170,128,80],[62,64,68]],
  'URSS':[[108,140,86],[90,118,72],[80,82,74],[98,128,78],[176,132,80],[58,62,66]],
  'Russie':[[112,156,96],[92,132,80],[82,84,78],[102,144,88],[180,134,80],[60,64,68]]
};
const FRAMED=['willie','mk1','mk2','mk3','mk4','mark5','mk5s','mkD','a7U','medB','kw','whip'];

function inside(pt,poly,i,j){
  let sign=0;
  for(let k=0;k<poly.length;k++){
    const a=poly[k],b=poly[(k+1)%poly.length];
    const c=(b[i]-a[i])*(pt[j]-a[j])-(b[j]-a[j])*(pt[i]-a[i]);
    if(Math.abs(c)<1e-6)continue;
    if(sign&&Math.sign(c)!==sign)return false;
    sign=Math.sign(c);
  }
  return true;
}
const ngon=(r,n)=>circle(r,n,(u,v)=>[u,v]);
const rectangle=(w,h)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];
// Trappe ronde boulonnée : « put » pose une forme aux deux flancs
const hub=(put,x,y,r)=>{put(x,y,ngon(r,12),PLATE);put(x,y,ngon(r*.3,8),SLOT)};

function decorate(list,id){
  const extra=new Map();
  const add=(base,pts,color,line=true)=>{
    if(!extra.has(base))extra.set(base,[]);
    extra.get(base).push({pts,n:base.n,d:base.d,color,move:base.move,edge:pts.map(()=>line),decal:true});
  };
  const framed=FRAMED.includes(id)||id==='mk8';
  for(const f of list){
    if(f.track==='pad'){
      // Patins : bandes claires en travers de la chenille
      const [a,b,c,d]=f.pts.length===4?f.pts:[];
      if(!a)continue;
      const len=Math.hypot(...sub(b,a)),n=Math.max(1,Math.round(len/46));
      const at=(t,u)=>a.map((v,i)=>(v+(b[i]-v)*t)*(1-u)+(d[i]+(c[i]-d[i])*t)*u);
      for(let k=0;k<n;k++)add(f,[at((k+.2)/n,.06),at((k+.7)/n,.06),at((k+.7)/n,.94),at((k+.2)/n,.94)],PAD);
    }else if(f.track==='spokes'){
      // Roue en bois : jante, jour entre les rayons, moyeu
      const [cx,cy,z]=[0,1,2].map(i=>f.pts.reduce((t,p)=>t+p[i],0)/f.pts.length),r=Math.hypot(f.pts[0][0]-cx,f.pts[0][1]-cy);
      const disc=(q,color)=>add(f,ngon(r*q,20).map(([u,v])=>[cx+u,cy+v,z]),color);
      disc(.82,SLOT);
      for(let i=0;i<12;i++){const a=i*Math.PI/6,c=Math.cos(a),n=Math.sin(a),w=r*.045;add(f,[[cx-w*n,cy+w*c,z],[cx+r*.84*c-w*n,cy+r*.84*n+w*c,z],[cx+r*.84*c+w*n,cy+r*.84*n-w*c,z],[cx+w*n,cy-w*c,z]],WOOD,false)}
      disc(.24,WOOD);
    }else if(f.track==='cap'&&(id==='t18'||id==='su18')){
      t18Gear(f,add);
    }else if(f.track==='cap'&&isFT(id)){
      ftRunningGear(f,add,id.startsWith('m17'));
    }else if(f.track==='cap'&&(GEAR[id]||id==='f21'||id==='f30')){
      planGear(f,add,id);
    }else if(f.track==='cap'){
      const xs=f.pts.map(p=>p[0]),ys=f.pts.map(p=>p[1]),z=f.pts[0][2];
      const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
      const cx=(x0+x1)/2,cy=(y0+y1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2,m=Math.min(30,hy*.28);
      const inner=f.pts.map(p=>[cx+(p[0]-cx)*(hx-m)/hx,cy+(p[1]-cy)*(hy-m)/hy,z]);
      add(f,inner,framed?PLATE:SLOT);
      const wheel=(x,y,r)=>{
        add(f,ngon(r,14).map(([u,v])=>[x+u,y+v,z]),framed?METAL:PAD);
        add(f,ngon(r*.32,10).map(([u,v])=>[x+u,y+v,z]),SLOT);
      };
      if(framed){
        inner.forEach((p,i)=>{
          const q=inner[(i+1)%inner.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.floor(l/62);
          for(let k=0;k<n;k++){
            const t=(k+.5)/n,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t;
            add(f,ngon(5,6).map(([u,v])=>[x+(cx-x)*.045+u,y+(cy-y)*.07+v,z]),RIVET,false);
          }
        });
      }else{
        const r=Math.min(hy*.38,hx*.14),n=Math.max(2,Math.floor((hx*2-2*m)/(r*2.5)));
        for(let k=0;k<n;k++){
          const x=x0+m+r*1.3+k*((x1-x0-2*m-r*2.6)/(n-1)),y=y0+m+r*.9,e=r*.8;
          // pas de galet qui déborde d'une chenille aux extrémités effilées
          if([[x-e,y],[x+e,y],[x,y-e]].every(p=>inside(p,f.pts,0,1)))wheel(x,y,e);
        }
      }
    }else if((f.color===HULL||f.color===HULL2)){
      // Rivets le long des arêtes des grandes plaques
      const c=[0,1,2].map(i=>f.pts.reduce((s,p)=>s+p[i],0)/f.pts.length);
      const drop=f.n.map(Math.abs).indexOf(Math.max(...f.n.map(Math.abs))),[i,j]=[0,1,2].filter(k=>k!==drop);
      f.pts.forEach((p,e)=>{
        const q=f.pts[(e+1)%f.pts.length],len=Math.hypot(...sub(q,p));
        if(!f.edge[e]||len<130)return;
        const u=sub(q,p).map(v=>v/len),v=cross(f.n,u),side=dot(v,sub(c,p))<0?-1:1;
        const n=Math.floor((len-30)/70);
        for(let k=0;k<n;k++){
          const t=(k+.5)*(len-30)/n+15;
          const o=p.map((w,m)=>w+u[m]*t+v[m]*side*13);
          if(!inside(o,f.pts,i,j))continue;
          add(f,ngon(4.5,6).map(([a,b])=>o.map((w,m)=>w+u[m]*a+v[m]*b)),RIVET,false);
        }
      });
    }
  }
  // Pose un détail sur la première face rencontrée depuis un côté : 'z+' 'z-' flancs, 'x-' avant, 'x+' arrière, 'y+' dessus
  const stamp=(dir,a,b,shape,color=HOLE)=>{
    const k='xyz'.indexOf(dir[0]),s=dir[1]==='+'?1:-1,[i,j]=k===0?[2,1]:k===1?[0,2]:[0,1];
    const pt=[0,0,0];
    pt[i]=k===0?a:a-720;pt[j]=k===1?b:260-b;
    let best=null,depth=-1e9;
    for(const f of list){
      if(f.track==='pad'||f.color===GUN||f.n[k]*s<.3||!inside(pt,f.pts,i,j))continue;
      const h=(f.d-f.n[i]*pt[i]-f.n[j]*pt[j])/f.n[k];
      if(h*s>depth){depth=h*s;best=f}
    }
    if(!best)return;
    add(best,shape.map(([u,v])=>{
      const p=[0,0,0];p[i]=pt[i]+u;p[j]=pt[j]+v;
      p[k]=(best.d-best.n[i]*p[i]-best.n[j]*p[j])/best.n[k];return p;
    }),color);
  };
  details(id,stamp);
  return list.flatMap(f=>[f,...(extra.get(f)||[])]);
}

function details(id,stamp){
  if(planDetails(id,stamp))return;
  const flanks=(x,y,shape,color)=>{stamp('z+',x,y,shape,color);stamp('z-',x,y,shape,color)};
  const slit=(x,y,w=34)=>flanks(x,y,rectangle(w,11));
  const door=(x,y,w,h)=>{flanks(x,y,rectangle(w,h),PLATE);flanks(x+w*.3,y,ngon(6,8),SLOT);flanks(x,y-h*.28,rectangle(w*.45,9))};
  const hatch=(x,z,w,h)=>{stamp('y+',x,z,rectangle(w,h),PLATE);stamp('y+',x+w*.3,z,rectangle(7,h*.3),SLOT)};
  const eye=(dir,z,y,w=34,h=13)=>stamp(dir,z,y,rectangle(w,h));
  if(['mk1','mk2','mk3','mk4','mark5','mk5s','mkD'].includes(id)){
    const five=id==='mark5'||id==='mk5s',L=id==='mk5s'?330:0;
    // Cabine de conduite : deux volets (de tailles différentes sur le Mark V)
    stamp('x-',-48,95,rectangle(five?62:48,42),PLATE);stamp('x-',58,95,rectangle(48,42),PLATE);
    eye('x-',-48,90,36,9);eye('x-',58,90,28,9);
    slit(290,100);slit(360,100);
    hatch(320,0,80,100);hatch(560,40,100,70);
    if(five){
      slit(790+L,60);slit(850+L,60);
      for(let k=0;k<8;k++)flanks(1127+L,286+k*16,rectangle(128,7),PAD);
      hub(flanks,955,330,30);
    }else hub(flanks,1050,300,24);
    hub(flanks,95,200,26);hub(flanks,1390+L,420,34);hub(flanks,1300+L,370,24);
    slit(560,175);slit(720,175);
    if(five||id==='mk4'||id==='mkD'){door(560,355,120,90);door(730,355,120,90)}
    if(id==='mk5s')door(990,275,130,200);
  }else if(id==='willie'){
    slit(215,80,18);slit(450,85,18);slit(560,85,18);
    door(660,140,130,110);
    hub(flanks,560,336,18);hub(flanks,815,330,22);hub(flanks,905,330,22);
    flanks(385,335,rectangle(225,50),SLOT);flanks(675,335,rectangle(170,50),SLOT);
    eye('x-',-65,90,56,44);eye('x-',65,90,56,44);
  }else if(isFT(id)){
    const X=x=>x*FTK,Y=y=>580-(335-y)*FTK,Z=z=>z*FTK;
    if(id!=='ft75c'){
    stamp('x-',Z(0),Y(143),rectangle(36,11));                                   // volet du pilote
    for(const s of [-1,1]){stamp('x-',Z(s*48),Y(143),rectangle(30,9));stamp('x-',Z(s*13),Y(184),rectangle(9,34))}
    if(id.startsWith('m17'))for(const s of [-1,1])stamp('x-',Z(s*30),Y(160),rectangle(20,8)); // fentes en plus
    }
    stamp('x+',Z(0),Y(215),rectangle(110,170),PLATE);                           // porte arrière
    if(id==='ft31'){stamp('z+',X(466),Y(150),circle(52,18,(u,v)=>[u,v]),SLOT);stamp('z+',X(466),Y(150),circle(30,14,(u,v)=>[u,v]),METAL)}
    if(id==='ft75c')flanks(X(362),Y(0),rectangle(40,11));
    else if(id!=='ftTSF'&&id!=='m17tsf')flanks(X(262),Y(id==='ft75'?55:88),rectangle(40,10));
    else flanks(X(250),Y(90),rectangle(55,12));
    const rear=id==='m17a1'?558:478;
    for(let k=0;k<4;k++)stamp('y+',X(rear+k*10),Z(48),rectangle(10,70),SLOT);    // persiennes du moteur
    for(let k=0;k<4;k++)stamp('y+',X(rear+k*10),Z(-48),rectangle(10,70),SLOT);
    stamp('z+',X(260),Y(133),rectangle(110,14),PLATE);
  }else if(id==='a7'||id==='a7F'||id==='a7M'){
    const S=2,at=(x,y)=>[x*S,580-y*S];
    door(...at(365,165),110,190);
    for(const x of [170,560])door(...at(x,150),90,80);
    for(const x of [210,310,420,520])slit(...at(x,215));
    for(const x of [315,365,415])slit(...at(x,292),30);
    for(const z of [-50,50])stamp('x-',z*S,at(0,235)[1],rectangle(48,13));
    hatch(at(190,0)[0],0,90,110);hatch(at(540,0)[0],0,90,110);
  }else if(id==='a7U'){
    slit(380,10);slit(470,10);slit(560,10);eye('x-',-60,0);eye('x-',60,0);
    hub(flanks,1330,420,32);hub(flanks,180,240,28);door(500,330,130,150);
  }else if(id==='a7L'){
    for(const x of [160,290,1010,1170])flanks(x,310,rectangle(12,110),SLOT);
  }else{
    // Autres véhicules : [longueur en cm, portes [x,y,l,h], fentes [x,y], trappes [x,z]]
    const T={
      sch:[632,[],[[200,195],[330,195],[520,195]],[[330,0]]],
      sc1:[890,[[390,135,80,100]],[[240,185],[320,185],[640,185]],[[500,0]]],
      sc2:[890,[[390,135,80,100]],[[240,185],[320,185],[640,185]],[]],
      scA:[1150,[[930,175,110,85]],[[760,220],[850,220],[1040,220]],[[900,0]]],
      whip:[609,[],[[360,240],[430,240]],[]],
      medB:[690,[[185,215,55,60]],[[140,235],[240,235]],[[190,0],[480,0]]],
      lk2:[510,[[360,150,70,70]],[[280,205],[420,205],[100,135]],[[130,0],[350,0]]],
      kw:[1298,[[300,200,90,100],[1000,200,90,100]],[[520,278],[920,278],[200,220],[1100,220]],[[330,0],[760,0]]],
      obs:[670,[[300,160,75,55]],[[150,185],[450,185]],[[200,40],[540,0]]],
      fi2:[740,[],[[570,261],[403,261],[337,261]],[[126,0]]]
    }[id];
    if(!T)return;
    const [len,doors,slits,hatches]=T,S=1500/len;
    // Goulottes à boue sur les flancs du Whippet
    if(id==='whip'){
      const X=px=>(167-px)*3.91*S,Y=py=>580-(71-py)*3.91*S,u=3.91*S;
      for(const py of [33.5,35.7,37.9]){flanks(X(120),Y(py),rectangle(6*u,1.1*u),SLOT);flanks(X(136),Y(py),rectangle(17*u,1.1*u),SLOT)} // persiennes
      flanks(X(103),Y(33.5),rectangle(15*u,6*u),PLATE);flanks(X(103),Y(32),rectangle(9*u,1.2*u),SLOT);   // coffre
      stamp('x-',0,580-115*S,rectangle(34*S,70*S),SLOT);          // radiateur
      // regards de tir : volet couleur caisse percé d'une fente
      flanks(X(70),Y(16.7),ngon(1.8*u,10),PLATE);flanks(X(70),Y(16.7),rectangle(2*u,.7*u),SLOT);
      stamp('x+',-52*S,580-222*S,ngon(7*S,10),PLATE);stamp('x+',-52*S,580-222*S,rectangle(8*S,3*S),SLOT);
      // porte arrière, sa trappe et sa rotule
      stamp('x+',30*S,580-190*S,rectangle(58*S,104*S),PLATE);stamp('x+',30*S,580-151*S,rectangle(28*S,36*S),SLOT);
      // face avant, moitié droite : joint en biais et volet du pilote
      stamp('x-',-23*S,580-204*S,[[-23*S,12*S],[23*S,-6*S],[23*S,-10*S],[-23*S,8*S]],SLOT);
      stamp('x-',-23*S,580-232*S,rectangle(40*S,14*S),PLATE);
      for(let k=0;k<4;k++)for(const z of [-30,30])stamp('y+',(486+k*13)*S,z*S,rectangle(5*S,46*S),SLOT); // grilles arrière
    }
    if(id==='sch'){
      const X=px=>(1215-px)*.529*S,Y=py=>580-(480-py)*.529*S;
      for(const px of [300,330,572,760])flanks(X(px),Y(158),rectangle(5,Y(255)-Y(62)),SLOT);   // joints
      flanks(X(480),Y(112),rectangle(52,30),PLATE);flanks(X(480),Y(112),rectangle(34,7));      // volet de visée
      for(let k=0;k<5;k++)stamp('x-',0,Y(150+k*17),rectangle(300-k*26,8),SLOT);                // grille avant
      for(const z of [-36,36]){stamp('x+',z*S,Y(158),rectangle(62*S,88*S),PLATE);stamp('x+',z*S*.35,Y(165),rectangle(10,50),SLOT)}
      for(const px of [420,610])stamp('y+',X(px),0,rectangle(170,120),PLATE);                  // trappes de toit
    }
    if(id==='fi2')for(const x of [285,364,443,522])flanks(x*S,580-142*S,rectangle(52*S,18*S),PLATE);
    for(const [x,y,w,h] of doors)door(x*S,580-y*S,w*S,h*S);
    for(const [x,y] of slits)slit(x*S,580-y*S);
    for(const [x,z] of hatches)hatch(x*S,z*S,90,100);
    if(id!=='whip')for(const z of [-28,28])stamp('x-',z*S,580-({sch:180,sc1:170,sc2:170,scA:200,whip:130,medB:215,lk2:140,kw:225,obs:165,fi2:225}[id])*S,rectangle(30,11));
  }
}

export function buildModel(key, male) {
  ARMS=loadout(key,male);
  if (key==='willieT') return decorate([...willie, ...turret], 'willie');
  const raw = key==='willie'?willie:isFT(key)?buildFT(key):EXTRA[key]?buildExtra(key):key.startsWith('a7')?buildA7(key):buildMark(key,male);
  return decorate(raw, key);
}
export { dot, circle, PALETTES, HULL, HULL2, BELT, FRAME, WOOD, GUN, PLATE, RIVET, INK };

// Une arme seule et entière, pour sa fiche (bouche à gauche).
export function weaponFaces(id) {
  part(0, 0, 0);
  fullWeapon(id, [-130, 0, 0], [130, 0, 0]);
  return faces.splice(0);
}

// Logo : le FT posé sur un tome d'encyclopédie (dos côté +z, tranche des pages à l'avant).
export function logoFaces() {
  const tank = buildModel('ftOc', false), pts = tank.flatMap(f => f.pts);
  const lo = [0, 1, 2].map(i => Math.min(...pts.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...pts.map(p => p[i])));
  const COVER = [150, 52, 46], PAGES = [236, 228, 204], LINE = [176, 160, 128], GOLD = [222, 180, 84];
  const LABEL = [48, 62, 84], RIBBON = [52, 92, 150];
  const x0 = lo[0] - 50, x1 = hi[0] - 60, z0 = lo[2] - 70, z1 = hi[2] + 70, top = lo[1], bottom = top - 290;
  const spine = z1 - 45, mid = (top + bottom) / 2;
  const cuboid = (ax, bx, ay, by, az, bz, color, outline = true) => {
    const ring = y => [[ax, y, az], [bx, y, az], [bx, y, bz], [ax, y, bz]], from = faces.length;
    solid(ring(ay), ring(by), color);
    if (!outline) for (const f of faces.slice(from)) f.edge = f.edge.map(() => false);
  };
  part(0, 0, 0);
  cuboid(x0, x1, top - 40, top, z0, spine, COVER);                            // plat supérieur
  cuboid(x0, x1, bottom, bottom + 40, z0, spine, COVER);                      // plat inférieur
  cuboid(x0 + 35, x1 - 35, bottom + 40, top - 40, z0 + 35, spine, PAGES);     // pages en retrait
  for (let y = bottom + 70; y < top - 55; y += 34) cuboid(x0 + 33, x0 + 35, y, y + 6, z0 + 35, spine, LINE, false);
  // Dos arrondi, découpé en tronçons : cuir, nerfs dorés et pièce de titre
  const round = (x, g) => [[bottom, spine], [bottom, z1 - 5], [bottom + 55, z1 + 28 + g], [mid, z1 + 40 + g],
    [top - 55, z1 + 28 + g], [top, z1 - 5], [top, spine]].map(([y, z]) => [x, y, z]);
  const w = x1 - x0;
  let x = x0;
  for (const [end, color, g] of [[.07, COVER, 0], [.1, GOLD, 9], [.14, COVER, 0], [.17, GOLD, 9], [.3, COVER, 0], [.32, GOLD, 4],
    [.68, LABEL, 4], [.7, GOLD, 4], [.83, COVER, 0], [.86, GOLD, 9], [.9, COVER, 0], [.93, GOLD, 9], [1, COVER, 0]]) {
    solid(round(x, g), round(x0 + end * w, g), color);
    x = x0 + end * w;
  }
  // Titre suggéré par des traits dorés sur la pièce bleue
  for (const [from, to] of [[.36, .42], [.44, .54], [.56, .64]]) cuboid(x0 + from * w, x0 + to * w, mid - 22, mid + 22, z1 + 44, z1 + 48, GOLD, false);
  // Coins dorés du plat supérieur
  for (const [cx, dx] of [[x0, 1], [x1, -1]]) for (const [cz, dz] of [[z0, 1], [spine, -1]]) {
    const corner = y => [[cx, y, cz], [cx + dx * 105, y, cz], [cx, y, cz + dz * 105]];
    solid(corner(top), corner(top + 7), GOLD);
  }
  // Marque-page qui dépasse des pages
  const rz = z0 + (spine - z0) * .45;
  cuboid(x0 - 10, x0 - 2, bottom - 90, bottom + 40, rz, rz + 65, RIBBON);
  cuboid(x0 - 2, x0 + 33, bottom + 40, bottom + 52, rz, rz + 65, RIBBON);
  // Pas de traits noirs sur le livre : les aplats ombrés suffisent, seul le contour extérieur reste.
  return [...tank, ...faces.splice(0).map(f => ({ ...f, edge: f.edge.map(() => false) }))];
}
