// ================= OPEN WERELD: echte wapens (vorm per wapen, kogels uit de loop, mondingsvuur, hulzen),
// inslagen (kogelgaten, barsten, bloed), schade aan auto's (deuken, gaten, rook) en de bazooka (raket + ontploffing).
// Licht gehouden: 1 deeltjes-mesh, 3 decal-meshes (allemaal instanced), vaste aantallen, alles hergebruikt.

const _gV=new THREE.Vector3(),_gV2=new THREE.Vector3(),_gQ=new THREE.Quaternion(),_gM=new THREE.Matrix4(),_gS=new THREE.Vector3(),_gE=new THREE.Euler();

// ---------- wapenvormen (loop wijst naar +z, gemeten in meter)
const GMAT={};const gmat=c=>GMAT[c]||(GMAT[c]=new THREE.MeshLambertMaterial({color:c}));
function gunBuild(k){const g=new THREE.Group();
  const box=(w,h,l,c,x,y,z,rx=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),gmat(c));m.position.set(x,y,z);m.rotation.x=rx;g.add(m);return m};
  const cyl=(r,l,c,x,y,z,r2)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r2??r,r,l,10).rotateX(Math.PI/2),gmat(c));m.position.set(x,y,z);g.add(m);return m};
  let mz=.2;
  if(k==='pistol'){box(.045,.055,.2,'#1b1c20',0,.03,.05);box(.04,.11,.055,'#2a2620',0,-.04,-.02,.25);box(.012,.03,.04,'#1b1c20',0,-.005,.03);cyl(.008,.03,'#0a0a0c',0,.035,.16);mz=.18}
  else if(k==='uzi'){box(.055,.085,.25,'#2a2c30',0,.02,.04);box(.032,.17,.045,'#141416',0,-.09,.04);box(.035,.09,.05,'#141416',0,-.05,-.06,.2);cyl(.011,.08,'#0a0a0c',0,.03,.2);box(.02,.02,.16,'#3a3c40',0,.05,-.14);mz=.24}
  else if(k==='shotgun'){cyl(.02,.6,'#1c1c20',0,.03,.2);cyl(.016,.5,'#1c1c20',0,-.012,.17);box(.05,.045,.17,'#6a4426',0,-.035,.14);box(.055,.075,.18,'#22232a',0,.015,-.1);box(.045,.1,.3,'#6a4426',0,-.02,-.33,-.12);box(.035,.08,.04,'#4a3020',0,-.07,-.12,.3);mz=.5}
  else if(k==='sniper'){cyl(.013,.72,'#17181c',0,.03,.27);box(.05,.07,.26,'#2e3a2a',0,.01,-.06);cyl(.024,.22,'#0e0f12',0,.085,-.03);cyl(.028,.03,'#0e0f12',0,.085,.09);box(.045,.11,.34,'#2e3a2a',0,-.02,-.33,-.1);box(.03,.1,.04,'#2e3a2a',0,-.07,-.12,.3);box(.008,.12,.008,'#17181c',.025,-.06,.4,.6);box(.008,.12,.008,'#17181c',-.025,-.06,.4,.6);mz=.64}
  else if(k==='bazooka'){cyl(.075,1.15,'#4a5a32',0,.06,.08);cyl(.09,.08,'#2a3020',0,.06,.66);cyl(.11,.14,'#2a3020',0,.06,-.55,.08);box(.03,.11,.05,'#1a1a1a',0,-.06,.05,.2);box(.03,.1,.05,'#1a1a1a',0,-.05,-.18,.2);box(.025,.06,.06,'#1a1a1a',.08,.12,.2);
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.06,.16,8).rotateX(Math.PI/2),gmat('#7a7a6a'));tip.position.set(0,.06,.72);g.add(tip);g.userData.tip=tip;mz=.72}
  const m=new THREE.Object3D();m.position.set(0,.03,mz);g.add(m);g.userData.muzzle=m;g.userData.kind=k;
  g.traverse(o=>{if(o.isMesh)o.userData._sh=1});return g}
const GUNC={};
function gunFor(u,k){// container u.gun (aan de rechtervuist) krijgt het juiste model
  if(!u.gun||u.gunK===k)return;if(u.gunM)u.gun.remove(u.gunM);u.gunK=k;if(!k)return;
  const m=gunBuild(k);u.gun.add(m);u.gunM=m;
  for(const c of u.gun.children)if(c!==m&&c.isMesh)c.visible=false}// het oude blokje verbergen

// ---------- deeltjes (vonken, stof, bloed, rook, vuur, brokstukken, hulzen)
const PFX={n:320,i:0,p:null,v:null,life:null,max:null,s:null,g:null,col:null,mesh:null,grav:null,grow:null};
function pfxInit(){if(PFX.mesh)return;const n=PFX.n;PFX.mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xffffff,fog:true}),n);
  PFX.mesh.frustumCulled=false;PFX.mesh.userData._sh=1;PFX.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  PFX.p=new Float32Array(n*3);PFX.v=new Float32Array(n*3);PFX.life=new Float32Array(n);PFX.max=new Float32Array(n);PFX.s=new Float32Array(n);PFX.grav=new Float32Array(n);PFX.grow=new Float32Array(n);
  const c=new THREE.Color(0,0,0);_gM.makeScale(0,0,0);for(let i=0;i<n;i++){PFX.mesh.setMatrixAt(i,_gM);PFX.mesh.setColorAt(i,c)}scene.add(PFX.mesh)}
const _pc=new THREE.Color();
function puff(x,y,z,col,n,sp,size,life,o={}){pfxInit();for(let k=0;k<n;k++){const i=PFX.i;PFX.i=(PFX.i+1)%PFX.n;
  PFX.p[i*3]=x;PFX.p[i*3+1]=y;PFX.p[i*3+2]=z;const a=Math.random()*6.283,e=(o.up??.5)+Math.random()*(o.upr??1);
  PFX.v[i*3]=Math.cos(a)*sp*Math.random()+(o.dx||0);PFX.v[i*3+1]=e*sp*.8;PFX.v[i*3+2]=Math.sin(a)*sp*Math.random()+(o.dz||0);
  PFX.life[i]=PFX.max[i]=life*(.6+Math.random()*.6);PFX.s[i]=size*(.6+Math.random()*.8);PFX.grav[i]=o.g??9;PFX.grow[i]=o.grow||0;
  _pc.set(Array.isArray(col)?col[Math.floor(Math.random()*col.length)]:col);PFX.mesh.setColorAt(i,_pc)}PFX.mesh.instanceColor.needsUpdate=true}
function pfxTick(dt){if(!PFX.mesh)return;let any=false;for(let i=0;i<PFX.n;i++){if(PFX.life[i]<=0)continue;any=true;PFX.life[i]-=dt;
    let y=PFX.p[i*3+1];PFX.v[i*3+1]-=PFX.grav[i]*dt;PFX.p[i*3]+=PFX.v[i*3]*dt;y+=PFX.v[i*3+1]*dt;PFX.p[i*3+2]+=PFX.v[i*3+2]*dt;
    if(y<.03&&PFX.grav[i]>0){y=.03;PFX.v[i*3]*=.5;PFX.v[i*3+2]*=.5;PFX.v[i*3+1]=0}PFX.p[i*3+1]=y;
    const f=PFX.life[i]/PFX.max[i],s=PFX.life[i]<=0?0:PFX.s[i]*(PFX.grow[i]?1+PFX.grow[i]*(1-f):Math.min(1,f*3));
    _gE.set(i,i*.7,0);_gQ.setFromEuler(_gE);_gM.compose(_gV.set(PFX.p[i*3],PFX.p[i*3+1],PFX.p[i*3+2]),_gQ,_gS.set(s,s,s));PFX.mesh.setMatrixAt(i,_gM)}
  if(any||PFX.dirty){PFX.mesh.instanceMatrix.needsUpdate=true;PFX.dirty=any}}

// ---------- decals: kogelgaten/barsten op muren (en de grond), bloedplassen en schroeiplekken
const DEC={};
function decInit(){if(DEC.hole)return;const mk=(geo,mat,n)=>{const m=new THREE.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.userData._sh=1;_gM.makeScale(0,0,0);for(let i=0;i<n;i++)m.setMatrixAt(i,_gM);m.userData.i=0;scene.add(m);return m};
  const holeT=canvasTex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(10,8,8,1)');g.addColorStop(.25,'rgba(30,26,24,.95)');g.addColorStop(.5,'rgba(70,64,60,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64);
    c.strokeStyle='rgba(20,18,16,.8)';c.lineWidth=1.5;for(let k=0;k<6;k++){const a=k*1.05+.3;c.beginPath();c.moveTo(32+Math.cos(a)*6,32+Math.sin(a)*6);c.lineTo(32+Math.cos(a+.2)*18,32+Math.sin(a+.2)*18);c.lineTo(32+Math.cos(a-.1)*28,32+Math.sin(a-.1)*28);c.stroke()}});
  const bloodT=canvasTex(64,64,c=>{c.fillStyle='rgba(110,8,12,.92)';for(let k=0;k<9;k++){c.beginPath();c.arc(32+(hash(k,1)-.5)*30,32+(hash(k,2)-.5)*30,5+hash(k,3)*11,0,7);c.fill()}c.fillStyle='rgba(150,20,24,.8)';c.beginPath();c.arc(30,30,10,0,7);c.fill()});
  const scorchT=canvasTex(64,64,c=>{const g=c.createRadialGradient(32,32,3,32,32,31);g.addColorStop(0,'rgba(8,6,6,.95)');g.addColorStop(.6,'rgba(20,16,14,.7)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  const dm=t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  DEC.hole=mk(new THREE.PlaneGeometry(1,1),dm(holeT),140);DEC.blood=mk(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),dm(bloodT),40);DEC.scorch=mk(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),dm(scorchT),16);DEC.holeMat=DEC.hole.material}
function decPut(m,x,y,z,nx,nz,s){decInit();const i=m.userData.i;m.userData.i=(i+1)%m.count;
  if(nx===null){_gQ.setFromAxisAngle(_gV2.set(0,1,0),Math.random()*6.28)}else{_gQ.setFromAxisAngle(_gV2.set(0,1,0),Math.atan2(nx,nz));_gQ.multiply(new THREE.Quaternion().setFromAxisAngle(_gV2.set(0,0,1),Math.random()*6.28))}
  _gM.compose(_gV.set(x,y,z),_gQ,_gS.set(s,s,s));m.setMatrixAt(i,_gM);m.instanceMatrix.needsUpdate=true}

// ---------- mondingsvuur
let FLASH=null;
function flashAt(p,dir,big){if(!FLASH){FLASH=new THREE.Mesh(new THREE.OctahedronGeometry(.5,0),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));FLASH.userData._sh=1;scene.add(FLASH)}
  FLASH.position.copy(p).addScaledVector(dir,.08);FLASH.scale.set(big?.5:.22,big?.5:.22,big?1.2:.5);FLASH.lookAt(_gV2.copy(p).add(dir));FLASH.rotation.z=Math.random()*3;FLASH.visible=true;FLASH.userData.t=.05}

// ---------- tracer in 3D (van de loop naar het inslagpunt)
function tracer3(a,b,col=0xffe08a){const g=new THREE.BufferGeometry().setFromPoints([a.clone(),b.clone()]);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.9}));scene.add(l);tracers.push({l,t:.06})}

// waar is de loop van het wapen van de speler?
function muzzleOf(g,out){const u=g&&g.userData;const m=u&&u.gunM&&u.gunM.userData.muzzle;if(m&&u.gun.visible){m.getWorldPosition(out);return true}
  out.set(g?g.position.x:P.x,(g?g.position.y:0)+1.15,g?g.position.z:P.z);return false}

// ---------- schade aan auto's
function carOf(x,z,r=.2){for(const c of cars){if(c===P.car)continue;const cx=c.rx??c.x,cz=c.rz??c.z;if(Math.abs(cx-x)>4||Math.abs(cz-z)>4)continue;if(boxIn({x:cx,z:cz,a:c.a,kind:c.kind},x,z,r))return c}return null}
let CARHOLE=null;
function carMark(c,wx,wy,wz,fx,fz,size,dark){// gat of deuk aan de auto vastmaken (beweegt mee)
  if(!c.g)return;c.marks=c.marks||[];if(c.marks.length>=10){const o=c.marks.shift();c.g.remove(o)}decInit();
  const m=new THREE.Mesh(CARHOLE||(CARHOLE=new THREE.PlaneGeometry(1,1)),dark?(DEC.dent||(DEC.dent=new THREE.MeshBasicMaterial({color:0x1a1a1e,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))):DEC.holeMat);
  m.userData._sh=1;c.g.updateMatrixWorld(true);const lp=c.g.worldToLocal(_gV.set(wx,wy,wz));const ls=c.g.getWorldScale(_gS);m.position.copy(lp);
  m.scale.setScalar(size/ls.x);m.lookAt(_gV2.set(wx+fx,wy,wz+fz));m.quaternion.premultiply(c.g.getWorldQuaternion(_gQ).invert());c.g.add(m);c.marks.push(m)}
function carDamage(c,amt,x,y,z,fx,fz){c.dmg=(c.dmg||0)+amt;if(x!==undefined)puff(x,y,z,['#ffd27a','#fff3c0','#ff9a3a'],5,3.5,.05,.35,{g:6});
  if(c.dmg>220&&!c.wreck){c.wreck=1;c.speed=0;if(c.g)c.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&!o.userData.wk){o.material=o.material.clone();o.material.color.multiplyScalar(.35);o.userData.wk=1}})}}
function carSmokeTick(dt){for(const c of cars){if(!(c.dmg>70)||!c.g)continue;if(Math.abs(c.x-P.x)+Math.abs(c.z-P.z)>80)continue;c.smk=(c.smk||0)-dt;if(c.smk>0)continue;
  c.smk=c.dmg>160?.06:.16;const hx=c.x+Math.cos(c.a)*1.3,hz=c.z+Math.sin(c.a)*1.3;puff(hx,1.1,hz,c.dmg>160?['#2a2628','#3a3436','#ff7a2a']:['#8a8890','#a8a6ae','#6a686e'],1,.6,.32,1.6,{g:-1.4,up:1,upr:.5,grow:2.2})}}

// ---------- schot van de speler (wordt aangeroepen vanuit fire())
function owShot(w,tgt,id){const g=P.g,u=g.userData;muzzleOf(g,_gV);const a=_gV.clone();
  const AE=AIM.on&&!tgt?aimEnd():null,dirA=AE?Math.atan2(AE.dz,AE.dx):P.a,dir=new THREE.Vector3(Math.cos(dirA),AE?AE.slope:0,Math.sin(dirA));flashAt(a,dir,id==='shotgun');
  // huls uitwerpen
  if(id!=='shotgun')puff(a.x-dir.z*.1,a.y,a.z+dir.x*.1,'#d8a840',1,1.6,.025,.9,{dx:-dir.z*1.4,dz:dir.x*1.4,up:1.2,upr:.5});
  const pel=id==='shotgun'?6:1;
  for(let k=0;k<pel;k++){const spr=id==='shotgun'?(Math.random()-.5)*.22:id==='uzi'?(Math.random()-.5)*.06:(Math.random()-.5)*.015;const da=dirA+spr,dx=Math.cos(da),dz=Math.sin(da);
    let end=null,hitN=null,hitCar=null;
    if(tgt&&k===0){end=new THREE.Vector3(tgt.x+(Math.random()-.5)*.15,tgt.heli?tgt.y+(Math.random()-.5)*.6:1.05+Math.random()*.3,tgt.z+(Math.random()-.5)*.15)}
    else{const R=w.range,wh=wallHit(a.x,a.z,dx,dz,R);let L=wh?wh.t:R;for(let d=.5;d<L;d+=.45){const c=carOf(a.x+dx*d,a.z+dz*d);if(c){hitCar=c;L=d;break}}
      if(AE&&AE.slope<-.01){const Lg=(a.y-.03)/-AE.slope;if(Lg<L){L=Lg;hitCar=null;hitN=null;const x=a.x+dx*L,z=a.z+dz*L;end=new THREE.Vector3(x,.03,z);decPut(DEC.hole||(decInit(),DEC.hole),x,.035,z,null,null,.14);puff(x,.05,z,['#8a8078','#6a6058'],3,1.5,.05,.4,{up:1.5});tracer3(a,end);continue}}
      if(wh&&!hitCar)hitN=wh.n;const x=a.x+dx*L,z=a.z+dz*L;end=new THREE.Vector3(x,AE?Math.max(.05,a.y+AE.slope*L):1.15+Math.random()*.25-.2*(L/R),z)}
    tracer3(a,end);
    if(hitN){decPut(DEC.hole||(decInit(),DEC.hole),end.x+hitN[0]*.03,end.y,end.z+hitN[1]*.03,hitN[0],hitN[1],.16+Math.random()*.08);puff(end.x,end.y,end.z,['#b8b0a8','#8a8078','#d8d0c8'],4,2,.05,.5,{dx:hitN[0]*2,dz:hitN[1]*2})}
    if(hitCar){carMark(hitCar,end.x,end.y,end.z,-dx,-dz,.14,false);carDamage(hitCar,w.dmg*.35,end.x,end.y,end.z);if(hitCar.driver&&!hitCar.police&&Math.random()<.5)hitCar.speed*=.5}}}

// exacte inslag op de gevels (zelfde veelhoeken als de getekende muren)
function wallHit(ax,az,dx,dz,R){const seen=new Set();let best=null;
  for(let d=0;d<=R+GS;d+=GS*.5){const x=ax+dx*d,z=az+dz*d;for(const [ox,oz] of [[0,0],[GS*.5,0],[-GS*.5,0],[0,GS*.5],[0,-GS*.5]]){const list=grid.get(Math.floor((x+ox)/GS)+','+Math.floor((z+oz)/GS));if(!list)continue;for(const p of list)seen.add(p)}
    if(best&&best.t<d-GS)break}
  for(const p of seen){const n=p.length/2;for(let k=0;k<n;k++){const x1=p[k*2],z1=p[k*2+1],x2=p[(k+1)%n*2],z2=p[(k+1)%n*2+1],ex=x2-x1,ez=z2-z1,den=dx*ez-dz*ex;if(Math.abs(den)<1e-9)continue;
      const t=((x1-ax)*ez-(z1-az)*ex)/den,u=((x1-ax)*dz-(z1-az)*dx)/den;if(t>.05&&t<=R&&u>=0&&u<=1&&(!best||t<best.t)){let nx=-ez,nz=ex;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(nx*dx+nz*dz>0){nx=-nx;nz=-nz}best={t,n:[nx,nz]}}}}
  return best}

// ---------- bloed
function owBlood(e,big){if(!e)return;const y=1.1;puff(e.x,y,e.z,['#8a0a10','#b0161c','#6a080c'],big?14:7,2.6,.06,.6,{g:12});
  if(big||Math.random()<.5){decInit();decPut(DEC.blood,e.x+(Math.random()-.5)*.6,.035+Math.random()*.004,e.z+(Math.random()-.5)*.6,null,null,big?1.6:.6+Math.random()*.4)}}

// ---------- bazooka: raket + ontploffing
const ROCKETS=[];
function owRocket(tgt){const g=P.g,u=g.userData;muzzleOf(g,_gV);const a=_gV.clone();let dir;
  if(tgt){dir=new THREE.Vector3(tgt.x-a.x,(tgt.heli?tgt.y:1.0)-a.y,tgt.z-a.z).normalize()}else if(AIM.on){const e=aimEnd();dir=new THREE.Vector3(e.dx,e.slope,e.dz).normalize()}else dir=new THREE.Vector3(Math.cos(P.a),-.02,Math.sin(P.a));
  const m=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.45,8).rotateX(Math.PI/2),gmat('#5a6a3a'));const tp=new THREE.Mesh(new THREE.ConeGeometry(.05,.15,8).rotateX(Math.PI/2),gmat('#7a7a6a'));tp.position.z=.3;m.add(b,tp);m.position.copy(a);m.lookAt(_gV2.copy(a).add(dir));scene.add(m);
  flashAt(a,dir,true);puff(a.x-dir.x*1.2,a.y,a.z-dir.z*1.2,['#d8d4d0','#a8a4a0'],8,1.5,.18,.8,{g:-1,grow:2});
  if(u.gunM&&u.gunM.userData.tip)u.gunM.userData.tip.visible=false;
  ROCKETS.push({m,p:a,d:dir,t:0,sp:34});bang(.8,.5)}
function rocketTick(dt){for(let i=ROCKETS.length-1;i>=0;i--){const r=ROCKETS[i];r.t+=dt;const st=r.sp*dt;let boom=false;
    for(let s=0;s<3&&!boom;s++){r.p.addScaledVector(r.d,st/3);const x=r.p.x,z=r.p.z;
      if(r.p.y<.1||(POL.heli&&!POL.heli.fall&&Math.hypot(POL.heli.x-x,POL.heli.y-r.p.y,POL.heli.z-z)<2.8)||carOf(x,z,.05)||r.t>2.2||wallHit(x-r.d.x*st/3,z-r.d.z*st/3,r.d.x,r.d.z,st/3+.1))boom=true;
      else for(const e of [...civs,...cops,...OWE,...dealers,...klanten]){if(e.dead||e.mode==='dead')continue;if(Math.abs(e.x-x)<.6&&Math.abs(e.z-z)<.6&&r.p.y<2){boom=true;break}}}
    r.m.position.copy(r.p);puff(r.p.x-r.d.x*.3,r.p.y,r.p.z-r.d.z*.3,['#cfcac4','#9a9590','#ffb84a'],1,.3,.14,.9,{g:-.5,grow:2.5});
    if(boom){scene.remove(r.m);ROCKETS.splice(i,1);owExplode(r.p.x,Math.max(.4,r.p.y),r.p.z,6.5,260)}}
  const u=P.g&&P.g.userData;if(u&&u.gunM&&u.gunM.userData.tip&&!u.gunM.userData.tip.visible&&P.fireT<=0)u.gunM.userData.tip.visible=true}
let BOOM=null;
function owExplode(x,y,z,r,dmg){if(!BOOM){BOOM=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));BOOM.userData._sh=1;BOOM.visible=false;scene.add(BOOM)}
  BOOM.position.set(x,y,z);BOOM.visible=true;BOOM.userData.t=0;BOOM.userData.r=r;
  puff(x,y,z,['#ffd27a','#ff8a2a','#ff5a1a','#fff3c0'],34,9,.22,.6,{g:2,up:.2,upr:1.2});
  puff(x,y,z,['#2a2628','#4a4446','#6a6466'],22,3,.5,2.2,{g:-1.2,up:.6,upr:.8,grow:2.5});
  puff(x,y,z,['#3a3430','#5a524a','#7a6a5a'],14,7,.12,1.4,{g:12,up:.8,upr:.8});
  decInit();decPut(DEC.scorch,x,.04,z,null,null,r*.75);bang(1.6,.25);setTimeout(()=>bang(.8,.15),90);
  if(typeof camShake!=='undefined')camShake=Math.max(camShake||0,.6);
  const near=(e)=>y>6?1e9:Math.hypot(e.x-x,e.z-z);if(POL.heli&&!POL.heli.fall&&Math.hypot(POL.heli.x-x,POL.heli.y-y,POL.heli.z-z)<r+2)heliHit(999,x,y,z);
  for(const c of civs.slice())if(!c.dead&&near(c)<r){hitCiv(c,999);owBlood(c,true)}
  for(const c of cops.slice())if(c.mode!=='dead'&&near(c)<r){setChase(c);c.hp-=dmg;if(c.hp<=0){killCop(c);owBlood(c,true)}}
  for(const e of OWE.slice())if(e.mode!=='dead'&&near(e)<r){e.hp-=dmg*(1-near(e)/r*.6);owHitEnemy(e);owBlood(e,true)}
  for(const c of cars)if(near(c)<r+1.5){carDamage(c,dmg*(1-near(c)/(r+1.5)*.5));carMark(c,c.x,1,c.z,x-c.x,z-c.z,.9,true);carDent(c,x,z,22*(1-near(c)/(r+1.5)*.5));if(c.driver&&!c.police)c.speed=0}
  const dp=y>6?1e9:Math.hypot(P.x-x,P.z-z);if(dp<r){hurt(Math.round(55*(1-dp/r)));owBlood(P,false)}
  scare(x,z,60);if(!owQuietGuns()){wanted(2);alertCops(x,z,80)}}
function boomTick(dt){if(BOOM&&BOOM.visible){const u=BOOM.userData;u.t+=dt;const f=u.t/.45;if(f>=1){BOOM.visible=false;return}BOOM.scale.setScalar(u.r*.42*(.3+.7*Math.sqrt(f)));BOOM.material.opacity=.9*(1-f)}
  if(FLASH&&FLASH.visible){FLASH.userData.t-=dt;if(FLASH.userData.t<=0)FLASH.visible=false}}

// ---------- botsingen: vonken, brokstukken, deuken; barst in de muur
function owCarImpact(c,sp,wall,px,pz){let fx=Math.cos(c.a)*(c.speed>=0?1:-1),fz=Math.sin(c.a)*(c.speed>=0?1:-1),x=c.x+fx*2.1,z=c.z+fz*2.1;
  if(px!==undefined){x=px;z=pz;const d=Math.hypot(x-c.x,z-c.z)||1;fx=(x-c.x)/d;fz=(z-c.z)/d}
  puff(x,.6,z,['#ffd27a','#fff3c0','#ff9a3a'],Math.min(14,4+sp*.5),4,.05,.4,{g:8,dx:-fx*2,dz:-fz*2});
  puff(x,.7,z,['#cfe8ff','#a8c8e0',c.col||'#888'],Math.min(10,2+sp*.3),3,.07,1,{g:12});
  carMark(c,x-fx*.2,.75+Math.random()*.3,z-fz*.2,fx,fz,.35+Math.min(.5,sp*.02),true);carDamage(c,sp*2.2);carDent(c,x,z,sp);
  if(wall){decInit();decPut(DEC.hole,x+fx*.05,.6+Math.random()*.5,z+fz*.05,-fx,-fz,.5+Math.min(.6,sp*.03))}}
// ---------- echte deuken: hoekpunten van de carrosserie rond de klap naar binnen duwen, ruiten barsten, bumper hangt los
let CRACK=null;const _dM=new THREE.Matrix4(),_dI=new THREE.Matrix4(),_dP=new THREE.Vector3();
function crackMat(){if(CRACK)return CRACK;const tx=canvasTex(256,128,c=>{c.fillStyle='#5a7088';c.fillRect(0,0,256,128);c.strokeStyle='rgba(235,245,255,.85)';c.lineWidth=1.4;
  for(let k=0;k<3;k++){const cx=40+Math.random()*176,cy=20+Math.random()*88;for(let i=0;i<9;i++){let x=cx,y=cy,a=i/9*6.283+Math.random()*.4;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){x+=Math.cos(a)*14;y+=Math.sin(a)*14;a+=(Math.random()-.5)*.8;c.lineTo(x,y)}c.stroke()}for(let r=8;r<40;r+=12){c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}}});
  return CRACK=new THREE.MeshLambertMaterial({map:tx,emissive:'#101820'})}
function carDent(c,wx,wz,sp){if(!c.g||sp<5)return;const g=c.g;c.dent=(c.dent||0);if(c.dent>1.6)return;const pw=Math.min(.32,sp*.014)*(1-c.dent/2);c.dent+=pw;
  g.updateMatrixWorld(true);_dI.copy(g.matrixWorld).invert();const lp=_dP.set(wx,.7,wz).applyMatrix4(_dI),ln=Math.hypot(lp.x,lp.z)||1,nx=-lp.x/ln,nz=-lp.z/ln,R=1.25;
  g.traverse(o=>{if(!o.isMesh||!o.geometry||o.userData._sh||o.isInstancedMesh)return;const m=_dM.multiplyMatrices(_dI,o.matrixWorld);
    const mx=m.elements[12],mz=m.elements[14];if(Math.hypot(mx-lp.x,mz-lp.z)>3.2)return;
    if(o.material&&(o.material.userData.glass||(o.material.color&&o.material.color.getHex()===0x5a7088))){if(c.dent>.25||sp>14){o.material=crackMat();puff(wx,1.1,wz,['#dff0ff','#b8d8f0','#ffffff'],6,3,.04,.8,{g:12})}}
    // kleine losse delen (bumper, lichten, platen): gaan scheef hangen
    const bb=o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox),sz=bb.max.x-bb.min.x+bb.max.y-bb.min.y+bb.max.z-bb.min.z;
    if(sz<2.6&&Math.hypot(mx-lp.x,mz-lp.z)<1.4&&sp>9&&!o.userData.hang){o.userData.hang=1;o.rotation.z+=(Math.random()-.5)*.5;o.rotation.y+=(Math.random()-.5)*.3;o.position.y-=.06;return}
    if(!o.userData.own){o.geometry=o.geometry.clone();o.userData.own=1}
    const pa=o.geometry.attributes.position,mi=m.clone().invert();let ch=false;
    for(let i=0;i<pa.count;i++){_dP.fromBufferAttribute(pa,i).applyMatrix4(m);const d=Math.hypot(_dP.x-lp.x,(_dP.y-lp.y)*.6,_dP.z-lp.z);if(d>R)continue;const f=(1-d/R);const k=pw*f*f;
      _dP.x+=nx*k;_dP.z+=nz*k;_dP.y-=k*.25*(.5+.5*Math.sin(_dP.x*13.1+_dP.z*7.3));_dP.applyMatrix4(mi);pa.setXYZ(i,_dP.x,_dP.y,_dP.z);ch=true}
    if(ch){pa.needsUpdate=true;o.geometry.computeVertexNormals()}})}
function gunFxTick(dt){aimTick(dt);dieTick(dt);pfxTick(dt);rocketTick(dt);boomTick(dt);carSmokeTick(dt);
  const u=P.g&&P.g.userData;if(u&&u.gun)gunFor(u,S.wcur||'pistol')}
