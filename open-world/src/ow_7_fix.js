// ================= OPEN WERELD: verbeteringen (gaten tussen gebouwen, gevels, politie, stemmen, navigatie)

// ---------- botsingsraster van 1 m: kleine spleten tussen gebouwen dicht, ingesloten hoekjes geblokkeerd
let RAS=null;
function owRaster(){
  // alleen het oude centrum (dichte bebouwing); de rest van Geel heeft genoeg ruimte tussen de huizen
  let RB=BB;if(GEELR){RB=[1e9,1e9,-1e9,-1e9];const sn=new Set();for(const list of grid.values())for(const p of list){if(sn.has(p))continue;sn.add(p);const b=p.bb;if(!inW((b[0]+b[2])/2,(b[1]+b[3])/2,0,1))continue;RB=[Math.min(RB[0],b[0]),Math.min(RB[1],b[1]),Math.max(RB[2],b[2]),Math.max(RB[3],b[3])]}if(RB[0]>RB[2])RB=BB}
  const x0=Math.floor(RB[0])-20,z0=Math.floor(RB[1])-20,W=Math.ceil(RB[2]-x0)+20,H=Math.ceil(RB[3]-z0)+20,A=new Uint8Array(W*H);
  const seen=new Set();
  for(const list of grid.values())for(const p of list){if(seen.has(p))continue;seen.add(p);const b=p.bb;if(b[2]<x0||b[3]<z0||b[0]>x0+W||b[1]>z0+H)continue;
    for(let z=Math.max(0,Math.floor(b[1]-z0));z<=Math.min(H-1,Math.ceil(b[3]-z0));z++)for(let x=Math.max(0,Math.floor(b[0]-x0));x<=Math.min(W-1,Math.ceil(b[2]-x0));x++){if(A[z*W+x])continue;if(inPoly(x0+x+.5,z0+z+.5,p))A[z*W+x]=1}}
  // sluiten: uitzetten en weer krimpen (3x3), vult spleten tot ongeveer 2 m
  const D=new Uint8Array(W*H);
  for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++){const i=z*W+x;if(A[i]||A[i-1]||A[i+1]||A[i-W]||A[i+W]||A[i-W-1]||A[i-W+1]||A[i+W-1]||A[i+W+1])D[i]=1}
  const C=new Uint8Array(W*H);
  for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++){const i=z*W+x;if(D[i]&&D[i-1]&&D[i+1]&&D[i-W]&&D[i+W]&&D[i-W-1]&&D[i-W+1]&&D[i+W-1]&&D[i+W+1])C[i]=1}
  // wegen en paden blijven altijd vrij
  const RG=new Map();for(const r of M.roads){const p=r.p;for(let i=0;i+3<p.length;i+=2){const sg={x1:p[i]/10,z1:p[i+1]/10,x2:p[i+2]/10,z2:p[i+3]/10,w:r.w/2+.6};if(sg.x1===sg.x2&&sg.z1===sg.z2)continue;
    for(let gx=Math.floor((Math.min(sg.x1,sg.x2)-sg.w)/20);gx<=Math.floor((Math.max(sg.x1,sg.x2)+sg.w)/20);gx++)for(let gz=Math.floor((Math.min(sg.z1,sg.z2)-sg.w)/20);gz<=Math.floor((Math.max(sg.z1,sg.z2)+sg.w)/20);gz++){const k=gx+','+gz;if(!RG.has(k))RG.set(k,[]);RG.get(k).push(sg)}}}
  const onRoad=(x,z)=>{const L=RG.get(Math.floor(x/20)+','+Math.floor(z/20));if(L)for(const sg of L)if(segD(sg,x,z)<sg.w)return true;return false};
  for(let i=0;i<W*H;i++)if(C[i]&&!A[i]){const x=x0+i%W+.5,z=z0+Math.floor(i/W)+.5;if(onRoad(x,z))C[i]=0}
  for(let i=0;i<W*H;i++)if(A[i])C[i]=1;
  // ingesloten stukjes (kleiner dan 600 m2, niet bereikbaar vanaf de straat) dicht
  const lab=new Int32Array(W*H),q=new Int32Array(W*H);let id=0;
  for(let s0=0;s0<W*H;s0++){if(C[s0]||lab[s0])continue;id++;let h=0,t=0;q[t++]=s0;lab[s0]=id;let road=false;
    while(h<t){const i=q[h++];const x=i%W;if(!road&&(h&7)===1&&onRoad(x0+x+.5,z0+Math.floor(i/W)+.5))road=true;
      if(x>0&&!C[i-1]&&!lab[i-1]){lab[i-1]=id;q[t++]=i-1}if(x<W-1&&!C[i+1]&&!lab[i+1]){lab[i+1]=id;q[t++]=i+1}if(i>=W&&!C[i-W]&&!lab[i-W]){lab[i-W]=id;q[t++]=i-W}if(i<W*H-W&&!C[i+W]&&!lab[i+W]){lab[i+W]=id;q[t++]=i+W}}
    if(t<600&&!road){let r2=false;for(let k=0;k<t&&!r2;k++){const i=q[k];if(onRoad(x0+i%W+.5,z0+Math.floor(i/W)+.5))r2=true}if(!r2)for(let k=0;k<t;k++)C[q[k]]=1}}
  for(let i=0;i<W*H;i++)if(A[i])C[i]=2;
  RAS={x0,z0,W,H,C};
}
// 1 = opgevulde spleet/hoekje, 2 = gebouw. Alleen het midden en vier randpunten testen.
function owRB(x,z,r){if(!RAS)return false;const {x0,z0,W,H,C}=RAS;
  for(const [ox,oz] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const cx=Math.floor(x+ox-x0),cz=Math.floor(z+oz-z0);if(cx<0||cz<0||cx>=W||cz>=H)continue;if(C[cz*W+cx]===1)return true}return false}
// vastgeraakt in een gebouw? Dan naar de dichtste vrije plek.
let STUCK=0;
function owUnstuck(dt){if(P.in||P.car||busy){STUCK=0;return}if(blocked(P.x,P.z,.4)){STUCK+=dt;if(STUCK>.3){STUCK=0;const f=freeNear(P.x,P.z,1);P.x=f.x;P.z=f.z}}else STUCK=0}

// ---------- deuren tegen een gevel
function owFacade(sp){let best=null;
  for(let k=0;k<24;k++){const a=k/24*6.2832,ux=Math.cos(a),uz=Math.sin(a);
    for(let r=.5;r<=11;r+=.5){const x=sp.x+ux*r,z=sp.z+uz*r;const list=grid.get(Math.floor(x/GS)+','+Math.floor(z/GS));let hit=null;
      if(list)for(const p of list){const b=p.bb;if(x<b[0]||x>b[2]||z<b[1]||z>b[3])continue;if(inPoly(x,z,p)){hit=p;break}}
      if(hit){if(!best||r<best.r)best={r,x,z,p:hit};break}}}
  if(!best)return null;
  // dichtste muur van dat gebouw en de normaal naar buiten
  const p=best.p,n=p.length/2;let bd=1e9,w=null;
  for(let i=0;i<n;i++){const x1=p[i*2],z1=p[i*2+1],x2=p[(i+1)%n*2],z2=p[(i+1)%n*2+1],dx=x2-x1,dz=z2-z1,L2=dx*dx+dz*dz;if(L2<4)continue;const t=Math.max(.15,Math.min(.85,((sp.x-x1)*dx+(sp.z-z1)*dz)/L2)),cx=x1+dx*t,cz=z1+dz*t,d=Math.hypot(sp.x-cx,sp.z-cz);if(d<bd){bd=d;const L=Math.sqrt(L2);let nx=-dz/L,nz=dx/L;if(inPoly(cx+nx*.5,cz+nz*.5,p)){nx=-nx;nz=-nz}w={wx:cx,wz:cz,nx,nz}}}
  if(!w||bd>12)return null;
  const ex=w.wx+w.nx*1.4,ez=w.wz+w.nz*1.4;if(blocked(ex,ez,.45))return null;
  return {x:ex,z:ez,wx:w.wx,wz:w.wz,nx:w.nx,nz:w.nz,ry:Math.atan2(w.nx,w.nz)}}
function owFacadeSpot(fn){for(let t=0;t<60;t++){const sp=fn(),f=owFacade(sp);if(f)return f}const sp=fn();return {x:sp.x,z:sp.z,wx:sp.x,wz:sp.z,nx:0,nz:1,ry:0}}
function owPlaceDoor(o,f,y){if(o.isSprite)o.position.set(f.wx+f.nx*.7,y,f.wz+f.nz*.7);else{o.position.set(f.wx+f.nx*.16,y,f.wz+f.nz*.16);o.rotation.y=f.ry}}

// ---------- de kelder onder de frituur
function openKelder(){pause();const o=S.ow,cl=o.done.m11&&!o.clues.kelder;
  owBox(`<h2>DE KELDER</h2><p class="muted">Koud, vochtig en het ruikt naar frituurvet. Kratten patatten, een oude diepvries en jouw verstopplek achter de rekken.</p><div class="col">${cl?'<button class="btn" id="kcl">Achter de oude diepvries kijken</button>':''}<button class="btn" id="kst">Je verstopplek (stash)</button><button class="btn ghost" id="kx">Terug naar boven</button></div>`);
  if(cl)$('kcl').onclick=()=>{owBoxClose();resume();clueGot('kelder')};
  $('kst').onclick=()=>{owBoxClose();openStash2();pause()};$('kx').onclick=()=>{owBoxClose();resume()}}

// ---------- politie: aanrijden, uitstappen en slaan
function owCopHit(c,k){const sp=Math.abs(c.speed);k.hitT=1.2;if(CH().nocops){if(sp>9)killCop(k);return}
  if(sp>9){killCop(k);alertCops(c.x,c.z,80);heat=30;WANT.on=true;WANT.stars=Math.max(WANT.stars,3);WANT.out=0;POL.lastKills=(S.st.cops||0);toast('Agent doodgereden! ★★★',true)}
  else{bang(.3,.4);k.x+=Math.cos(c.a)*1.5;k.z+=Math.sin(c.a)*1.5;c.speed*=.5;setChase(k);WANT.on=true;WANT.stars=Math.max(WANT.stars,1);WANT.out=0;alertCops(c.x,c.z,50);toast('Je reed een agent aan! ★',true)}}
let HELD=0,HELDF=false;
function owCopMelee(c,d,dt){if(CH().nocops)return false;
  if(P.car&&d<3.2&&Math.abs(P.car.speed)<2&&!vkOf(P.car).two&&!owNoArrest()){leaveCar(true);toast('De agent sleurt je uit de auto!',true);HELD=1;return false}
  if(P.car&&d<2.2&&vkOf(P.car).two&&Math.abs(P.car.speed)<3&&!owNoArrest()){leaveCar(true);toast('Een agent trekt je eraf!',true);return false}
  if(P.car||d>=2.3||(Object.keys(S.weapons).length&&P.aimT>0)||owNoArrest())return false;
  HELDF=true;c.punch=(c.punch||0)-dt;
  if(c.punch<=0){c.punch=.85;c.pT=.25;hurt(8);bang(.2,.15);if(P.hp<=0)return true}
  if(P.hp<35||HELD>3.2){HELD=0;caught('arrest');return true}
  return false}
function owCopAnim(dt){for(const c of cops){if(c.hitT>0)c.hitT-=dt;if(c.pT>0){c.pT-=dt;const u=c.g&&c.g.userData;if(u&&u.aR)u.aR.rotation.x=-1.6}}
  if(HELDF)HELD+=dt;else HELD=Math.max(0,HELD-dt*.7);HELDF=false}

// ---------- stemmen met karakter (toonhoogte, tempo en een eigen stem per personage)
const VOICES={'Moeke':{fem:1,r:.86,p:.95,vi:0},'Tante Rita':{fem:1,r:1.12,p:1.35,vi:1},'Hilde Claes':{fem:1,r:.98,p:1.05,vi:2},'Josée':{fem:1,r:.8,p:1.2,vi:1},'Mariette':{fem:1,r:.85,p:1.28,vi:0},
  'Bilal':{fem:0,r:1.15,p:.95,vi:1},'Victor Mertens':{fem:0,r:.78,p:.55,vi:0},'Dirk Boeckx':{fem:0,r:.92,p:.68,vi:2},'Meester Lode':{fem:0,r:.74,p:.82,vi:1},'Gunther':{fem:0,r:1.05,p:.62,vi:2},
  'Boer Staf':{fem:0,r:.82,p:.6,vi:0},'Seppe':{fem:0,r:1.2,p:1.08,vi:1},'Robke':{fem:0,r:1,p:.92,vi:0},'Netejongen':{fem:0,r:1.1,p:1.15,vi:2},'Brommerkoning':{fem:0,r:1.18,p:.78,vi:1},
  'Karim':{fem:0,r:1.1,p:.85,vi:2},'Ilyas':{fem:0,r:1.15,p:1,vi:0},'Kevin':{fem:0,r:1.12,p:1.05,vi:1},'Jef':{fem:0,r:.85,p:.7,vi:0},'Pol':{fem:0,r:.9,p:.75,vi:2},'Spook':{fem:0,r:.6,p:.4,vi:0}};
function owVoice(n){return VOICES[n]||null}
function owPickVoice(fem,vi){if(!window.speechSynthesis)return null;const v=speechSynthesis.getVoices(),be=v.filter(x=>/nl[-_]BE/i.test(x.lang)),nl=v.filter(x=>/^nl/i.test(x.lang)),all=[...be,...nl.filter(x=>!be.includes(x))];if(!all.length)return null;
  const fv=all.filter(x=>/female|ellen|claire|fenna|lotte|colette|vrouw|dena|maaike/i.test(x.name)),mv=all.filter(x=>!fv.includes(x));const L=(fem?fv:mv).length?(fem?fv:mv):all;return L[vi%L.length]}

// ---------- doodgegaan buiten een missie: venster en wakker worden in het ziekenhuis
function owDeath(){pause();const bill=Math.ceil(S.coins*.1);
  if(P.car)leaveCar(true);FX.dead();S.coins=Math.max(0,S.coins-bill);S.deaths=(S.deaths||0)+1;
  WANT.on=false;WANT.stars=0;WANT.out=0;heat=0;polReset();for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0');for(let k=0;k<30;k++){placeOn(c,PG,false);if(Math.hypot(c.x-P.x,c.z-P.z)>120)break}}
  owBox(`<h2 style="color:#ff4a5e">NEERGEGAAN</h2><p>Alles wordt zwart... Je wordt wakker in het ziekenhuis van Geel.</p><p class="muted">Ziekenhuisrekening: ${fmtMoney(bill)} munten.</p><div class="col"><button class="btn" id="dOk">Opstaan</button></div>`);
  $('dOk').onclick=()=>{owBoxClose();const h=freeNear(LOC.hosp.x,LOC.hosp.z,2);P.x=h.x;P.z=h.z;P.hp=100;grace=10;hud();save();resume();toast('Ziekenhuis Geel. Rustig aan, Robke.')}}

// ---------- navigatie: één duidelijke pijl en een route op de minikaart
let NAVT=0,NAVR=null,NAVG=null;
function owNavTarget(){if(S.wp)return {x:S.wp.x,z:S.wp.z,t:'Marker'};if(MS.id)return MS.st&&MS.st.tgt?{x:MS.st.tgt.x,z:MS.st.tgt.z,t:null}:null;
  const nx=MAIN.find(k=>!S.ow.done[k]);if(!nx||!misAvailable(nx))return null;const g=GIVERS.find(x=>x.id===nx);return g?{x:g.x,z:g.z,t:MIS[nx].t}:null}
function navAny(x,z){let b=null,bd=1e18;for(const n of NAV){const d=(n.x-x)**2+(n.z-z)**2;if(d<bd){bd=d;b=n}}return b}
function owNavTick(dt){NAVT-=dt;const tg=P.in?null:owNavTarget();NAVG=tg;if(!tg){NAVR=null;return}
  if(NAVT<=0){NAVT=1.5;const s=nearNode(P.x,P.z)||navAny(P.x,P.z),g=nearNode(tg.x,tg.z)||navAny(tg.x,tg.z);const r=s&&g&&astar(s,g);NAVR=r?r.map(n=>({x:n.x,z:n.z})):null}}
function owMini(c,at,ok){if(!NAVG)return;
  if(NAVR&&NAVR.length>1){c.strokeStyle='rgba(255,207,63,.9)';c.lineWidth=2;c.beginPath();let q=at(P.x,P.z);c.moveTo(q[0],q[1]);for(const n of NAVR){q=at(n.x,n.z);c.lineTo(q[0],q[1])}q=at(NAVG.x,NAVG.z);c.lineTo(q[0],q[1]);c.stroke()}
  const W=c.canvas.width;let q=at(NAVG.x,NAVG.z);if(!ok(q)){const cx=W/2,a=Math.atan2(q[1]-cx,q[0]-cx);q=[cx+Math.cos(a)*(cx-5),cx+Math.sin(a)*(cx-5)]}
  c.fillStyle='#ffcf3f';c.strokeStyle='#1a1424';c.lineWidth=1.5;c.beginPath();c.arc(q[0],q[1],4,0,6.283);c.fill();c.stroke()}
