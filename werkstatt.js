{
const $=id=>document.getElementById('w-'+id);
const fail=t=>{const p=$('menu');p.hidden=false;$('hinweis').textContent=t};
if(!window.THREE)fail('Die 3D-Grafik wurde nicht geladen. Prüfe deine Verbindung und lade die Seite neu.');
else{
let saat=1;const Z=()=>{saat=saat+0x6D2B79F5|0;let t=Math.imul(saat^saat>>>15,1|saat);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const T=THREE,rnd=(a,b)=>a+Z()*(b-a),pick=a=>a[Math.floor(Z()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const COL=['#ffb300','#f2384f','#8b45f0','#1f6dff'],GREY='#8a7a68';
const W=24,D=16,SD=.6,RISE=.1,BX=[-7.5,0,7.5],RUCK=45;let MAX=RUCK;
const WK=window.WERK;let save={mute:true},cd=0,acc=0,stufen=0,fz=0,fn=0,fneu=false;
const human=d=>d.i===0,name=i=>['Du','Rot','Lila','Blau'][i];
const store=()=>{};

let ren;
try{ren=new T.WebGLRenderer({canvas:$('view'),antialias:true})}catch(e){fail('Dein Browser hat WebGL ausgeschaltet. Schalte die Hardwarebeschleunigung ein oder nutze einen anderen Browser.')}
if(ren){
ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#a8ecec');scene.fog=new T.Fog('#a8ecec',32,95);
const V=[0].map(()=>({cam:new T.PerspectiveCamera(50,1,.1,160),P:new T.Vector3(),L:new T.Vector3(),r:[0,0,1,1]}));
scene.add(new T.HemisphereLight('#ffffff','#7fd0c0',.62));
const sun=new T.DirectionalLight('#fff0cf',.62);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-22,right:22,top:24,bottom:-22,far:70});sun.shadow.bias=-.002;scene.add(sun,sun.target);
const stage=$('stage');let sichtbar=true;
let SW=1,SH=1;
const resize=()=>{SW=stage.clientWidth||1;SH=stage.clientHeight||1;ren.setSize(SW,SH,false)};new ResizeObserver(resize).observe(stage);resize();

const mat=(c,o)=>new T.MeshLambertMaterial({color:c,...o});
const M={straw:mat('#f0cf86'),strawD:mat('#c99a4b'),beak:mat('#ff8a1f'),black:mat('#132a30'),white:mat('#ffffff'),top:mat('#bde59c'),side:mat('#e9c98d'),post:mat('#b9763a'),leaf:mat('#2f9e63'),leafD:mat('#1f7f52'),pink:mat('#ff7fa8'),rock:mat('#5fa79a',{flatShading:true}),bush:mat('#3fae6b',{flatShading:true}),red:mat('#ef2b2b'),gold:mat('#ffd21f',{emissive:'#7a5200'}),water:mat('#19b5b8'),foam:new T.MeshBasicMaterial({color:'#7fe0dc'})};
const G={ball:new T.SphereGeometry(1,20,14),cone:new T.ConeGeometry(1,1,24),cyl:new T.CylinderGeometry(1,1,1,16),box:new T.BoxGeometry(1,1,1),ico:new T.IcosahedronGeometry(1,1),pad:new T.CylinderGeometry(1,1,.08,20,1,false,.25,5.8)};
function mesh(g,m,p,s,par,sh=true){const o=new T.Mesh(g,m);o.position.set(...p);o.scale.set(...s);o.castShadow=sh;o.receiveShadow=true;par.add(o);return o}


function makeDuck(i){const g=new T.Group(),b=new T.Group(),c=mat(COL[i]),d=mat(new T.Color(COL[i]).multiplyScalar(.82));g.add(b);
 mesh(G.ball,c,[0,.62,0],[.5,.44,.62],b);
 const tail=mesh(G.cone,c,[0,.8,-.62],[.2,.45,.14],b);tail.rotation.x=-.9;
 mesh(G.ball,M.white,[0,.56,.18],[.4,.34,.5],b);
 mesh(G.ball,c,[0,1.22,.34],[.36,.36,.36],b);
 mesh(G.ball,M.beak,[0,1.14,.74],[.2,.07,.22],b);
 for(const s of[-1,1]){mesh(G.ball,M.white,[s*.17,1.28,.62],[.095,.11,.07],b,false);mesh(G.ball,M.black,[s*.17,1.28,.685],[.05,.065,.03],b,false)}
 mesh(G.cone,M.straw,[0,1.66,.32],[.62,.42,.62],b);mesh(G.cyl,M.strawD,[0,1.45,.32],[.6,.03,.6],b);
 const w=[-1,1].map(s=>mesh(G.ball,d,[s*.5,.68,-.02],[.12,.26,.42],b)),f=[-1,1].map(s=>mesh(G.ball,M.beak,[s*.22,.08,.08],[.17,.07,.26],g));
 if(i===0||i===3){const r=g.userData.ring=new T.Mesh(new T.RingGeometry(.75,.92,32),new T.MeshBasicMaterial({color:'#ffffff'}));r.rotation.x=-Math.PI/2;r.position.y=.05;g.add(r)}
 return{g,b,w,f}}


const CAP=1100,planks=new T.InstancedMesh(G.box,mat('#ffffff'),CAP);planks.castShadow=planks.receiveShadow=true;planks.frustumCulled=false;
const cols=[...COL,GREY].map(c=>new T.Color(c)),lite=cols.map(c=>c.clone().lerp(new T.Color('#fff'),.18));for(let i=0;i<CAP;i++)planks.setColorAt(i,cols[0]);scene.add(planks);
let pn=0;const m4=new T.Matrix4(),q=new T.Quaternion(),q0=new T.Quaternion(),v=new T.Vector3(),sc=new T.Vector3(),eu=new T.Euler(),UP=new T.Vector3(0,1,0);
function plank(x,y,z,sx,sy,sz,c,rot,light){if(pn>=CAP)return;m4.compose(v.set(x,y,z),rot||q0,sc.set(sx,sy,sz));planks.setMatrixAt(pn,m4);planks.setColorAt(pn++,(light?lite:cols)[c])}


const water=mesh(new T.PlaneGeometry(400,400),M.water,[0,-2.2,0],[1,1,1],scene,false);water.rotation.x=-Math.PI/2;
const foam=[];for(let i=0;i<46;i++)foam.push(mesh(G.ball,M.foam,[rnd(-42,42),-2.18,0],[rnd(.8,2.6),.02,.09],scene,false));


let world,isl,brs,ducks,loose,items,puffs=[],mode='home',level=1,time=0,itemT=0,winner=null,snap=true,endT=0;
const island=z=>isl.findIndex(o=>z<=o.zb&&z>=o.zf);
const bridgeAt=(x,z)=>brs.find(b=>Math.abs(x-b.x)<1.4&&z<b.z0+.9&&z>b.z1-.9);
function groundY(z){for(let i=0;i<isl.length;i++){const a=isl[i];if(z>=a.zf)return a.y;const n=isl[i+1];if(n&&z>n.zb)return a.y+(a.zf-z)/(a.zf-n.zb)*(n.y-a.y)}return isl[isl.length-1].y}

function build(lv){
 if(world){scene.remove(world);world.traverse(o=>{if(o.userData.own)o.geometry.dispose()})}
 for(const p of puffs)scene.remove(p.o);puffs=[];
 world=new T.Group();scene.add(world);isl=[];brs=[];loose=[];items=[];winner=null;itemT=4;
 const stages=WK.bruecken,bx=BX,N0=WK.stufen;let z=D/2,y=0;
 for(let s=0;s<=stages;s++){const last=s===stages,d=last?11:D,w=last?20:W,o={zb:z,zf:z-d,y,w,last,cells:[],here:new Set()};isl.push(o);
  const r=1.8,a=w/2,b=d/2,sh=new T.Shape();sh.moveTo(-a+r,-b);sh.lineTo(a-r,-b);sh.quadraticCurveTo(a,-b,a,-b+r);sh.lineTo(a,b-r);sh.quadraticCurveTo(a,b,a-r,b);sh.lineTo(-a+r,b);sh.quadraticCurveTo(-a,b,-a,b-r);sh.lineTo(-a,-b+r);sh.quadraticCurveTo(-a,-b,-a+r,-b);
  for(const[h,off,m]of[[.5,0,M.top],[1.9+y,.5,M.side]]){const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:8}),q=mesh(g,m,[0,y-off,z-b],[1,1,1],world);q.rotation.x=Math.PI/2;q.userData.own=true;if(off)q.scale.set(.985,.985,1)}
  if(!last){const pool=[];for(let i=0;i<60;i++)pool.push(i%4);for(let i=59;i;i--){const k=Math.floor(Z()*(i+1));[pool[i],pool[k]]=[pool[k],pool[i]]}
   for(let r=0;r<6;r++)for(let c=0;c<10;c++)o.cells.push({x:-9.9+c*2.2,z:z-2.6-r*2.15,c:pool.pop(),t:0,p:0});
   for(const x of[-1,1])for(let k=0;k<3;k++)mesh(G.ico,M.bush,[x*(w/2-.1+rnd(0,.4)),y+.1,z-2.5-k*5.4+rnd(-1,1)],[rnd(.5,.8),rnd(.5,.9),rnd(.5,.8)],world);
   const N=N0+s*2,L=N*SD,zf=z-d,y2=y+N*RISE;
   for(const x of bx){brs.push({s,x,z0:zf,z1:zf-L,N,st:Array.from({length:N},()=>({c:-1,t:0}))});
    const ang=Math.atan2(y2-y,L),len=Math.hypot(L,y2-y);
    for(const e of[-1,1]){const rail=mesh(G.cyl,M.strawD,[x+e*1.38,(y+y2)/2-.05,zf-L/2],[.1,len,.1],world);rail.rotation.x=-Math.PI/2+ang;
     for(const[pz,py]of[[zf+.1,y],[zf-L-.1,y2]]){mesh(G.cyl,M.post,[x+e*1.5,py+.6,pz],[.16,1.5,.16],world);mesh(G.ball,M.red,[x+e*1.5,py+1.5,pz],[.28,.32,.28],world)}}
    const n=Math.ceil(L/3);for(let k=1;k<n;k++){const f=k/n;mesh(G.cyl,M.post,[x,(y+(y2-y)*f-2.3)/2-.2,zf-L*f],[.13,y+(y2-y)*f+2.2,.13],world);mesh(G.cyl,M.post,[x,y+(y2-y)*f-.2,zf-L*f],[.09,2.8,.09],world).rotation.z=Math.PI/2}}
   z=zf-L;y=y2}
  else{const c=z-6;mesh(G.cyl,M.white,[0,y+.2,c],[2.6,.4,2.6],world);mesh(G.cyl,M.gold,[0,y+.5,c],[1.8,.3,1.8],world);
   for(const e of[-1,1]){mesh(G.cyl,M.red,[e*4.6,y+2.1,z-9.2],[.24,4.2,.24],world);mesh(G.ball,M.gold,[e*4.6,y+4.4,z-9.2],[.42,.42,.42],world)}
   for(let k=0;k<12;k++)for(let j=0;j<2;j++)mesh(G.box,(k+j)%2?M.black:M.white,[-4.2+k*.764,y+3.9-j*.6,z-9.2],[.764,.6,.16],world)}
 }
 const far=z-10;
 for(let i=0;i<34;i++){const side=i%2?1:-1,x=side*rnd(17,40),pz=rnd(far-25,16);mesh(G.pad,i%3?M.leaf:M.leafD,[x,-2.1,pz],[rnd(.9,2.1),1,rnd(.9,2.1)],world,false).rotation.y=rnd(0,6);
  if(i%3===0){const f=new T.Group();f.position.set(x,-1.9,pz);world.add(f);for(let k=0;k<7;k++){const a=k/7*6.28,p=mesh(G.ball,M.pink,[Math.cos(a)*.38,.35,Math.sin(a)*.38],[.2,.5,.2],f,false);p.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}mesh(G.ball,M.gold,[0,.35,0],[.24,.24,.24],f,false)}}
 for(let i=0;i<22;i++){const side=i%2?1:-1,h=rnd(8,20),x=side*rnd(26,58),pz=12-i*(16-far)/16;for(const[k,s]of[[0,1],[1,.62]]){const o=mesh(G.ico,M.rock,[x+k*side*4.5,-2+h*.25*s,pz+k*2],[rnd(3,5)*s,h*s,rnd(3,5)*s],world,false);o.rotation.y=rnd(0,6);mesh(G.ico,M.bush,[x+k*side*4.5,-2+h*1.16*s,pz+k*2],[2.2*s,h*.14*s,2.2*s],world,false)}}
 if(!ducks)ducks=COL.map((c,i)=>{const k=makeDuck(i);scene.add(k.g);return{i,...k}});
 const xs=[-2.4,-7.2,2.4,7.2];
 ducks.forEach((d,i)=>{Object.assign(d,{x:xs[i],z:D/2-1.3,y:0,dir:Math.PI,vx:0,vz:0,stack:[],stun:0,safe:0,fast:0,walk:rnd(0,6),at:0,ai:{goal:0,br:null,think:0,tx:null},spd:human(d)?6.1:Math.min(4.35+lv*.13+i*.08,5.75),out:i>WK.gegner});d.g.visible=!d.out;if(d.g.userData.ring)d.g.userData.ring.visible=human(d);d.b.rotation.set(0,0,0)});
 arrive(0,ducks.filter(d=>!d.out).map(d=>d.i));snap=true}
function arrive(s,list){for(const c of list)isl[s].here.add(c)}


let ac;const tone=(f,d=.09,type='triangle',vol=.12,to)=>{if(save.mute||!ac||mode==='home')return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
const tune=a=>a.forEach((f,i)=>setTimeout(()=>tone(f,.22),i*120));
const wake=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch(e){}};
const toT=[];const toast=(k,s,ms=1300)=>{const e=$('toast'+k);e.textContent=s;e.classList.add('on');clearTimeout(toT[k]);toT[k]=setTimeout(()=>e.classList.remove('on'),ms)};


const keys=new Set(),sticks=[0].map(k=>({id:null,x:0,y:0,dx:0,dy:0,el:$('stick'+k)}));
const KM={KeyW:'au',KeyS:'ad',KeyA:'al',KeyD:'ar',ArrowUp:'bu',ArrowDown:'bd',ArrowLeft:'bl',ArrowRight:'br'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||(mode!=='play'&&mode!=='pause'))return;if(KM[e.code]){if(mode!=='play')return;keys.add(KM[e.code]);e.preventDefault()}else if(!e.repeat&&(e.code==='KeyP'||e.code==='Escape'))pause(mode==='play');else if(!e.repeat&&e.code==='KeyM')mute()});
addEventListener('keyup',e=>keys.delete(KM[e.code]));
const los=s=>{s.id=null;s.dx=s.dy=0;s.el.hidden=true};
const drop=()=>{keys.clear();sticks.forEach(los)};
addEventListener('blur',drop);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
new IntersectionObserver(l=>{sichtbar=l[l.length-1].isIntersecting;if(!sichtbar)pause(true)}).observe(stage);
const cv=$('view');
for(const n of['pointerdown','keydown'])addEventListener(n,()=>{if(ac&&ac.state==='suspended')ac.resume()});
cv.addEventListener('pointerdown',e=>{if(mode!=='play')return;const b=stage.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,s=sticks[0];if(s.id!==null)return;Object.assign(s,{id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0});try{cv.setPointerCapture(e.pointerId)}catch(_){}s.el.style.cssText=`left:${x}px;top:${y}px`;s.el.firstChild.style.transform='';s.el.hidden=false});
cv.addEventListener('pointermove',e=>{const s=sticks.find(s=>s.id===e.pointerId);if(!s)return;const x=e.clientX-s.x,y=e.clientY-s.y,l=Math.hypot(x,y),k=l>46?46/l:1;s.el.firstChild.style.transform=`translate(${x*k}px,${y*k}px)`;s.dx=l>8?x/Math.max(l,30):0;s.dy=l>8?y/Math.max(l,30):0});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{const s=sticks.find(s=>s.id===e.pointerId);if(s)los(s)});
const wunsch=()=>{const t=c=>keys.has('a'+c)||keys.has('b'+c)?1:0,s=sticks[0];return[t('r')-t('l')+s.dx,t('d')-t('u')+s.dy]};


function free(x,z){for(const o of isl){const e=o.last?.9:.8;if(Math.abs(x)<o.w/2-e&&z<o.zb-.6&&z>o.zf+.6)return true}return brs.some(b=>Math.abs(x-b.x)<.95&&z<b.z0+.7&&z>b.z1-.7)}
function move(d,dx,dz,dt){const l=Math.hypot(dx,dz);if(l<.05){d.moving=false;return}if(l>1){dx/=l;dz/=l}
 d.moving=true;const sp=WK.tempo*(d.i?WK.gegnertempo:1)*(d.fast>0?1.45:1)*dt;let nx=d.x+dx*sp,nz=d.z+dz*sp;
 const want=Math.atan2(dx,dz);let a=(want-d.dir)%(2*Math.PI);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;d.dir+=a*Math.min(1,dt*14);
 if(free(nx,d.z))d.x=nx;
 if(dz){const b=bridgeAt(d.x,nz);
  if(b&&dz<0){const k=Math.floor((b.z0-nz+.3)/SD);if(k>=0&&k<b.N&&b.st[k].c!==d.i){if(d.stack.length){d.stack.pop();b.st[k]={c:d.i,t:0};if(human(d))stufen++;if(human(d))tone(330+k*18,.08,'square',.05)}else{if(human(d)&&time-(d.warn||-9)>2.5){d.warn=time;toast(0,'Keine Planken mehr!');tone(160,.15,'sawtooth',.06)}return}}}
  if(free(d.x,nz))d.z=nz;
  else{const b=brs.find(b=>Math.abs(b.x-d.x)<2&&((dz<0&&Math.abs(d.z-b.z0-.6)<.8)||(dz>0&&Math.abs(d.z-b.z1+.6)<.8)));if(b)d.x+=clamp(b.x-d.x,-sp,sp)}}
}


function think(d,dt){const a=d.ai,s=d.at,o=isl[s];if(o.last)return[0,-1];a.think-=dt;
 const onB=d.z<o.zf+.2;
 if(!a.br||a.br.s!==s){const list=brs.filter(b=>b.s===s),own=b=>b.st.filter(t=>t.c===d.i).length;list.sort((p,q)=>own(q)-own(p)+rnd(-3,3));a.br=list[0];a.goal=0;a.go=false}
 const need=a.br.st.filter(t=>t.c!==d.i).length;
 if(!a.goal)a.goal=Math.min(need,MAX,Math.round(rnd(5,9+Math.min(level,9))));
 if(d.stack.length>=Math.min(a.goal,need))a.go=true;
 if(a.go&&!d.stack.length&&need){a.go=false;a.goal=0;a.tx=null;if(Z()<.18)a.br=null}
 if(a.go){const b=a.br;if(onB)return[clamp((b.x-d.x)*2,-.6,.6),-1];const ez=b.z0+1;const dx=b.x-d.x,dz=ez-d.z,l=Math.hypot(dx,dz);if(d.z<ez+.4)return Math.abs(dx)>.5?[Math.sign(dx),0]:[dx,-1];return[dx/l,dz/l]}
 if(onB){const b=brs.find(b=>b.s===s&&Math.abs(b.x-d.x)<1.4);return[b?(b.x-d.x):0,1]}
 if(a.tx&&a.tx.gone&&a.tx.gone())a.tx=null;
 if(!a.tx||a.think<=0){a.think=rnd(1.2,2.4);let best=1e9;a.tx=null;
  const see=(x,z,gone,w)=>{const k=Math.hypot(x-d.x,z-d.z)*rnd(.8,1.35)*w;if(k<best){best=k;a.tx={x,z,gone}}};
  for(const c of o.cells)if(c.c===d.i&&c.t<=0)see(c.x,c.z,()=>c.t>0,1);
  for(const l of loose)if(l.s===s&&l.t>.5)see(l.x,l.z,()=>l.dead,1);
  for(const l of items)if(l.s===s)see(l.x,l.z,()=>l.dead,.8);
  if(!a.tx){if(d.stack.length)a.go=true;return[0,0]}}
 const dx=a.tx.x-d.x,dz=a.tx.z-d.z,l=Math.hypot(dx,dz);if(l<.3){a.tx=null;return[0,0]}return[dx/l,dz/l]}

const take=(d,x,y,z)=>{if(d.stack.length<MAX)d.stack.push({t:0,x,y,z});if(human(d))tone(420+Math.min(d.stack.length,24)*28,.07)};
function puff(x,y,z,c,n=8){for(let i=0;i<n;i++){const o=mesh(G.box,mat(c),[x,y,z],[.2,.2,.2],scene,false);puffs.push({o,vx:rnd(-4,4),vy:rnd(3,8),vz:rnd(-4,4),t:rnd(.6,1.1)})}}
function knock(a,b){
 b.stun=1.1;b.safe=2.6;b.ai.tx=null;b.ai.go=false;b.ai.goal=0;const n=b.stack.length,o=isl[b.at];
 for(let i=0;i<n;i++)if(i<16){const r=rnd(1,3),t=rnd(0,6.28);loose.push({s:b.at,x:clamp(b.x+Math.cos(t)*r,-o.w/2+1,o.w/2-1),z:clamp(b.z+Math.sin(t)*r,o.zf+1,o.zb-1),fx:b.x,fz:b.z,t:0,r:rnd(0,3),life:14})}
 b.stack=[];puff(b.x,b.y+1,b.z,COL[b.i]);if(human(b)){toast(0,'Umgerempelt!');tone(300,.4,'sawtooth',.1,70)}if(human(a)){toast(0,name(b.i)+' umgerempelt!');tone(200,.25,'square',.1,600)}}

function step(dt){time+=dt;
 if(cd>0){const v0=Math.ceil(cd);cd-=dt;const v1=Math.ceil(cd);if(v1!==v0){toast(0,v1>0?v1:'Los!',700);tone(v1>0?440:880,.18)}return}
 
 for(const d of ducks){if(d.out)continue;d.stun=Math.max(0,d.stun-dt);d.safe=Math.max(0,d.safe-dt);d.fast=Math.max(0,d.fast-dt);
  let dx=0,dz=0;
  if(!d.stun){[dx,dz]=human(d)?wunsch():think(d,dt)}
  move(d,dx,dz,dt);d.y=groundY(d.z);if(d.moving)d.walk+=dt*13;
  const s=island(d.z);if(s>=0&&s!==d.at){if(s>d.at&&!isl[s].here.has(d.i)){arrive(s,[d.i]);if(human(d)&&!isl[s].last){toast(0,'Insel '+(s+1)+' erreicht!');tune([523,659,784])}}d.at=s;d.ai.br=null;d.ai.tx=null}
  if(s>=0){const o=isl[s];if(o.last&&d.z<o.zb-1.2){finish(d);return}
   if(!d.stun){for(const c of o.cells)if(c.c===d.i&&c.t<=0&&o.here.has(c.c)&&(c.x-d.x)**2+(c.z-d.z)**2<.85&&d.stack.length<MAX){c.t=rnd(.8,1.2)*WK.nachwuchs;c.p=0;take(d,c.x,o.y,c.z)}
    for(const l of loose)if(l.s===s&&!l.dead&&l.t>.5&&(l.x-d.x)**2+(l.z-d.z)**2<.85&&d.stack.length<MAX){l.dead=true;take(d,l.x,o.y,l.z)}
    for(const it of items)if(it.s===s&&!it.dead&&(it.x-d.x)**2+(it.z-d.z)**2<1.3){it.dead=true;world.remove(it.o);puff(it.x,o.y+1,it.z,it.egg?'#ffd21f':'#ef2b2b',6);if(it.egg)for(let k=0;k<5;k++)take(d,it.x,o.y+1,it.z);else d.fast=4;if(human(d)){toast(0,it.egg?'Goldenes Ei: +5 Planken':'Chili: Turbo!');tune([659,880])}}}}
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=ducks[i],b=ducks[j];if(a.out||b.out||a.at!==b.at)continue;const o=isl[a.at];if(a.z<o.zf+.3||b.z<o.zf+.3||a.z>o.zb-.3||b.z>o.zb-.3)continue;
  const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||.01;if(l<1.1){const k=(1.1-l)/2/l;if(free(a.x-dx*k,a.z-dz*k)){a.x-=dx*k;a.z-=dz*k}if(free(b.x+dx*k,b.z+dz*k)){b.x+=dx*k;b.z+=dz*k}
   if(!a.stun&&!b.stun&&a.stack.length!==b.stack.length){const[w,s]=a.stack.length>b.stack.length?[a,b]:[b,a];if(!s.safe&&s.stack.length+w.stack.length>2)knock(w,s)}}}
 isl.forEach(o=>{for(const c of o.cells)if(o.here.has(c.c)){if(c.t>0)c.t-=dt;else c.p=Math.min(1,c.p+dt*4)}});
 for(const l of loose){l.t+=dt;if(l.t>l.life)l.dead=true}loose=loose.filter(l=>!l.dead);items=items.filter(i=>!i.dead);
 itemT-=dt;if(itemT<=0){itemT=rnd(6,10);const open=isl.map((o,i)=>i).filter(i=>isl[i].here.size&&!isl[i].last);const s=pick(open);if(items.length<3){const egg=Z()<.6,o=new T.Group(),it={s,egg,x:rnd(-10,10),z:rnd(isl[s].zf+2,isl[s].zb-2),o};
  if(egg)mesh(G.ball,M.gold,[0,.75,0],[.46,.62,.46],o);else{for(let k=0;k<5;k++)mesh(G.ball,M.red,[Math.sin(k*.35)*.4-.2,1.15-k*.22,0],[.27-k*.042,.22,.27-k*.042],o);mesh(G.cyl,M.leaf,[-.2,1.42,0],[.07,.3,.07],o)}
  o.position.set(it.x,isl[s].y,it.z);world.add(o);items.push(it)}}
}

function finish(d){winner=d;mode='end';endT=0;drop();snap=true;d.x=0;d.z=isl[isl.length-1].zb-6;d.y=isl[isl.length-1].y+.65;d.dir=0;d.stack=[];d.moving=false;
 for(let k=0;k<5;k++)puff(rnd(-4,4),d.y+3,d.z+rnd(-2,2),pick(COL),6);
 $('et').textContent=d.i?name(d.i)+' war zuerst da':'Du bist Erster';$('info').textContent=d.i?'Stell die Gegner langsamer oder nimm weniger davon.':'Zu leicht? Stell die Gegner auf 95 % oder verlängere die Brücken.';
 $('load0').hidden=true;setTimeout(()=>{if(mode==='end')$('end').hidden=false},900)}
function start(){wake();saat=Math.floor(performance.now()*1000+Date.now())|0;level=3;build(3);mode='play';acc=stufen=0;cd=0;drop();for(const i of['menu','end','stop'])$(i).hidden=true;$('load0').hidden=false;document.activeElement.blur()}
function pause(on){if(on&&mode==='play'){mode='pause';drop();$('stop').hidden=false;$('resume').focus()}else if(!on&&mode==='pause'){mode='play';$('stop').hidden=true;document.activeElement.blur()}}
const icon=()=>$('snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(save.mute?'<path d="m17 9 5 6m0-6-5 6"/>':'<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>')+'</svg>';
const mute=()=>{save.mute=!save.mute;icon();store()};icon();
$('next').onclick=$('again').onclick=start;$('resume').onclick=()=>pause(false);$('pau').onclick=()=>pause(mode==='play');$('snd').onclick=()=>{wake();mute();document.activeElement.blur()};



function draw(dt){pn=0;
 isl.forEach(o=>{for(const c of o.cells)if(c.t<=0&&o.here.has(c.c)&&c.p){const me=c.c===0,b=me?Math.sin(time*4+c.x)*.06+.08:0;plank(c.x,o.y+.16+b,c.z,1*c.p,.26*c.p,.52*c.p,c.c)}});
 for(const b of brs){const y0=groundY(b.z0);b.st.forEach((s,k)=>{if(s.c<0)return;s.t=Math.min(1,s.t+dt*7);const p=1+Math.sin(s.t*Math.PI)*.25;plank(b.x,y0+(k+.5)*RISE-.1,b.z0-(k+.5)*SD,2.6*Math.min(1,.3+s.t),.2*p,SD*.94,s.c,null,k%2)})}
 for(const l of loose){const t=Math.min(1,l.t*2.2),o=isl[l.s];if(l.life-l.t<3&&Math.sin(l.t*18)>.3)continue;q.setFromEuler(eu.set((1-t)*6,l.r,0));plank(l.fx+(l.x-l.fx)*t,o.y+.16+Math.sin(t*Math.PI)*2.5,l.fz+(l.z-l.fz)*t,1,.26,.52,4,q)}
 for(const d of ducks){if(d.out)continue;const g=d.g;g.position.set(d.x,d.y,d.z);g.rotation.y=d.dir;const s=Math.sin(d.walk);
  const dance=mode==='end'&&d===winner;if(dance)g.position.y+=Math.abs(Math.sin(time*7))*.7;
  d.b.position.y=d.moving?Math.abs(s)*.12:0;d.b.rotation.z=d.moving?s*.09:0;d.b.rotation.x+=((d.stun?-1.35:d.fast?.25:0)-d.b.rotation.x)*Math.min(1,dt*12);
  d.f.forEach((f,i)=>{const k=d.moving?Math.sin(d.walk+i*Math.PI):0;f.position.z=.08+k*.26;f.position.y=.08+Math.max(0,k)*.1});
  const fl=dance||d.fast||d.stun?Math.abs(Math.sin(time*16))*.9:0;d.w[0].rotation.z=-fl;d.w[1].rotation.z=fl;g.visible=!(d.safe&&!d.stun&&Math.sin(time*26)>.5);
  q.setFromAxisAngle(UP,d.dir);const bx=d.x-Math.sin(d.dir)*.82,bz=d.z-Math.cos(d.dir)*.82,by=d.y+.55+d.b.position.y;
  d.stack.forEach((k,i)=>{k.t=Math.min(1,k.t+dt*5);const t=k.t,sw=d.moving?Math.sin(d.walk*.5)*i*i*.0007:0,tx=bx+Math.cos(d.dir)*sw,ty=by+i*.19,tz=bz-Math.sin(d.dir)*sw;plank(k.x+(tx-k.x)*t,k.y+(ty-k.y)*t+Math.sin(t*Math.PI)*1.1,k.z+(tz-k.z)*t,.92,.17,.48,d.i,q,i%2)})}
 planks.count=pn;planks.instanceMatrix.needsUpdate=true;planks.instanceColor.needsUpdate=true;
 for(const i of items){i.o.rotation.y=time*2;i.o.position.y=isl[i.s].y+Math.sin(time*3)*.12+.1}
 puffs=puffs.filter(p=>{p.t-=dt;p.vy-=16*dt;p.o.position.x+=p.vx*dt;p.o.position.y+=p.vy*dt;p.o.position.z+=p.vz*dt;p.o.rotation.x+=dt*8;if(p.t<=0){scene.remove(p.o);p.o.material.dispose()}return p.t>0});
 const end=mode==='end',zwei=false,neben=false,ziel=[end?winner:ducks[0]];

 const ln=ducks[0].stack.length,lt=ln+(ln===1?' Planke':' Planken')+'';if($('load0').textContent!==lt)$('load0').textContent=lt;
 const u=stufen+(stufen===1?' Stufe':' Stufen');if($('uhr').textContent!==u)$('uhr').textContent=u;
 foam.forEach((o,i)=>{o.position.z=ziel[0].z+14-((i*7.3+time*.8)%70);o.position.x+=Math.sin(time+i)*.004});
 ren.setScissorTest(zwei);
 ziel.forEach((f,n)=>{const c=V[n],w=zwei&&neben?SW/2:SW,h=zwei&&!neben?SH/2:SH,x=zwei&&neben?n*w:0,y=zwei&&!neben?(1-n)*h:0;
  ren.setViewport(x,y,w,h);ren.setScissor(x,y,w,h);if(c.cam.aspect!==w/h){c.cam.aspect=w/h;c.cam.updateProjectionMatrix()}
  const far=clamp(1.18/c.cam.aspect,1,1.75)*WK.kamera,up=f.stack.length*.06;
  const P=end?[f.x*.5,f.y+5,f.z+12*far]:[f.x*.72,f.y+(11.5+up)*far,f.z+(9.5+up)*far],L=end?[0,f.y-1.4,f.z]:[f.x*.72,f.y,f.z-3.2];
  const k=snap?1:1-Math.exp(-dt*(end?3:WK.glatt));c.P.lerp(v.set(...P),k);c.L.lerp(v.set(...L),k);c.cam.position.copy(c.P);c.cam.lookAt(c.L);
  water.position.z=f.z;sun.target.position.set(0,f.y,f.z-4);sun.position.set(-12,f.y+28,f.z+8);scene.overrideMaterial=WK.gitter?NETZ:null;sun.castShadow=WK.schatten;ren.render(scene,c.cam)});snap=false;werte()}
const NETZ=new T.MeshBasicMaterial({wireframe:true,color:'#0b3b3f'});
function werte(){const n=performance.now();fn++;if(n-fz>500){const i=ren.info.render;window.dispatchEvent(new CustomEvent('werkstatt',{detail:{calls:i.calls,tri:i.triangles+i.lines/3|0,planken:pn,fps:Math.round(fn*1000/(n-fz))}}));fz=n;fn=0}}
let old=0;function loop(t){const dt=Math.min(.05,(t-old)/1000||0);old=t;if(mode==='play'){acc+=dt;while(acc>=1/60&&mode==='play'){acc-=1/60;step(1/60)}}else if(mode==='end')time+=dt;if(sichtbar)draw(mode==='pause'?0:dt);requestAnimationFrame(loop)}
window.werkstattStart=start;start();requestAnimationFrame(loop);
}}}
