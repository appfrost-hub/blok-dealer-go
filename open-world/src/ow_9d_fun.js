// ================= OPEN WERELD: springen, auto glijdt langs muren, driftrook en bandensporen
// ---------- springen (spatie, ✕/A als er niets te doen is, SPRING-knop op de gsm)
function owJump(){if(P.car||P.in||busy||(P.jy||0)>.05)return;P.vy=7.2;P.jy=.01;FX.step&&FX.step(true)}
function owJumpTick(dt){if(!(P.jy>0))return;P.vy-=22*dt;P.jy+=P.vy*dt;if(P.jy<=0){P.jy=0;P.vy=0;FX.step&&FX.step(true)}}
function owJumpPose(g){if(!(P.jy>0))return;const u=g.userData;if(!u.lL)return;u.lL.rotation.x=-.7;u.lR.rotation.x=.35;u.aL.rotation.x=-2.4;u.aR.rotation.x=P.aimT>0&&S.wcur?-1.5:-2.4}
addEventListener('keydown',e=>{if(e.key===' '&&!P.car&&!busy){e.preventDefault();owJump()}});
{const a=$('bA');if(a){const b=document.createElement('button');b.className='gb';b.id='bJ';b.innerHTML='⤒<small>spring</small>';b.style.cssText='right:172px;bottom:10px;width:62px;height:62px;background:#2a8a5a;font-size:20px';a.parentNode.appendChild(b);
  b.addEventListener('pointerdown',e=>{e.preventDefault();audio();owJump()})}}
function jumpUi(){const b=$('bJ');if(!b)return;const show=!P.car&&!P.in&&!busy;if((b.style.display!=='none')!==show)b.style.display=show?'block':'none'}

// ---------- auto: langs muren schuren in plaats van vastlopen
function owCarMove(c,K,nx,nz,dt){
  const fr=K.two?0:(c.speed<0?-1.4:1.4);
  const bad=(x,z)=>blocked(x,z,K.r)||(fr&&blocked(x+Math.cos(c.a)*fr,z+Math.sin(c.a)*fr,.7));
  const ox=c.x,oz=c.z,step=Math.hypot(nx-ox,nz-oz);
  if(!bad(nx,nz)){c.x=nx;c.z=nz}
  else if(blocked(ox,oz,K.r)){const f=freeNear(ox,oz,.5);c.x=f.x;c.z=f.z;c.speed*=.7}
  else{let best=null;
    // eerst schuin langs de muur (rijrichting een beetje bijdraaien), dan alleen x of alleen z
    const va=c.va??c.a,sg=c.speed<0?-1:1;
    const bad2=(x,z,a)=>blocked(x,z,K.r)||(fr&&blocked(x+Math.cos(a)*fr,z+Math.sin(a)*fr,.7));
    for(const da of [.3,-.3,.6,-.6,.9,-.9,1.25,-1.25]){const a=va+da,tx=ox+Math.cos(a)*step*sg,tz=oz+Math.sin(a)*step*sg;if(!bad2(tx,tz,a)){best={x:tx,z:tz,keep:Math.max(.3,Math.cos(da)),a};break}}
    if(!best)for(const [tx,tz] of [[nx,oz],[ox,nz]])if(!bad(tx,tz)){const k=Math.hypot(tx-ox,tz-oz)/(step||1);if(!best||k>best.keep)best={x:tx,z:tz,keep:k}}
    const sp=Math.abs(c.speed);
    if(best&&best.keep>.2){c.x=best.x;c.z=best.z;if(c.speed>0){c.va=Math.atan2(best.z-oz,best.x-ox);const d=((c.va-c.a)%6.2832+9.4248)%6.2832-3.1416;c.a+=d*Math.min(1,dt*6)}const impact=1-best.keep;c.speed*=1-impact*Math.min(1,dt*6);
      if(impact>.5&&sp>12){bang(.25,.2);owDriftCrash();owCarImpact(c,sp,false)}else if(sp>6&&Math.random()<dt*6)scrape()}
    else{if(sp>8){bang(.4,.3);toast('Boem!',true);owCrash(c,sp);owDriftCrash();owCarImpact(c,sp,true)}c.speed*=-.25;c.va=c.a}}
  // vast? (gas geven maar niet vooruit) dan even loswrikken
  carUnstick(c,K,dt)}
// vast? (gas geven maar in 1 s nog geen meter verder) dan de neus naar de open kant draaien; lukt dat niet, terug op de weg zetten
function carUnstick(c,K,dt){const thr=Math.abs(inp.y)>.3;if(!thr){c.sw=null;c.sm=0;return}
  if(!c.sw)c.sw={x:c.x,z:c.z,t:0};c.sw.t+=dt;
  if(c.sw.t>=1){const d=Math.hypot(c.x-c.sw.x,c.z-c.sw.z);if(d<1.2)c.sm=(c.sm||0)+1;else c.sm=0;c.sw={x:c.x,z:c.z,t:0}}
  if(!c.sm)return;
  const sg=inp.y<0?1:-1;let ba=c.a,bd=-1;for(let k=-10;k<=10;k++){const a=c.a+k*.2;let dd=0;for(let r=1;r<=12;r++){if(blocked(c.x+Math.cos(a)*r*sg,c.z+Math.sin(a)*r*sg,K.r+.2))break;dd=r}if(dd>bd){bd=dd;ba=a}}
  const df=((ba-c.a)%6.2832+9.4248)%6.2832-3.1416;c.a+=Math.sign(df)*Math.min(Math.abs(df),dt*3);c.va=c.a;
  if(c.sm>=3){c.sm=0;const L=SEGG.get(Math.floor(c.x/20)+','+Math.floor(c.z/20))||[];let bs=null,bdd=1e9;for(const g of L){const d=segD(g,c.x,c.z);if(d<bdd){bdd=d;bs=g}}
    if(bs){const dx=bs.x2-bs.x1,dz=bs.z2-bs.z1,t=Math.max(0,Math.min(1,((c.x-bs.x1)*dx+(c.z-bs.z1)*dz)/(dx*dx+dz*dz)));c.x=bs.x1+dx*t;c.z=bs.z1+dz*t;let a=Math.atan2(dz,dx);if(Math.cos(a-c.a)<0)a+=Math.PI;c.a=c.va=a}
    else{const f=freeNear(c.x,c.z,2);c.x=f.x;c.z=f.z}c.speed=0;toast('Terug op de weg.')}}
function scrape(){if(!AC)return;const t=now(),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;f.type='bandpass';f.frequency.value=3200;f.Q.value=2;g.gain.setValueAtTime(.025,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);s.connect(f).connect(g).connect(SFX);s.start(t,Math.random()*.5,.2)}

// ---------- driftrook en bandensporen
const SK={n:0,mesh:null,smoke:null,sm:[],sn:0,t:0};
function skInit(){const N=600;SK.mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(.32,.9).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#141016',transparent:true,opacity:.55,depthWrite:false}),N);SK.mesh.count=0;SK.mesh.frustumCulled=false;SK.mesh.renderOrder=-2;scene.add(SK.mesh);
  SK.smoke=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:'#d8d4dc',transparent:true,opacity:.35,depthWrite:false}),50);SK.smoke.frustumCulled=false;scene.add(SK.smoke);
  for(let i=0;i<50;i++)SK.sm.push({x:0,y:-9,z:0,t:9});SK.dm=new THREE.Object3D()}
function skTick(dt){if(!SK.mesh)skInit();const c=P.car,d=SK.dm;
  if(c&&!vkOf(c).two&&c.va!==undefined){const slip=Math.abs(((c.a-c.va)%6.2832+9.4248)%6.2832-3.1416),sp=Math.abs(c.speed);
    if(slip>.22&&sp>5){SK.t-=dt;if(SK.t<=0){SK.t=.035;const ca=Math.cos(c.a),sa=Math.sin(c.a),y=gy(c.x,c.z)+.03;
      for(const s of [-1,1]){const x=c.x-ca*1.3-sa*.8*s,z=c.z-sa*1.3+ca*.8*s;d.position.set(x,y,z);d.rotation.set(0,Math.PI/2-c.va,0);d.scale.set(1,1,1);d.updateMatrix();SK.mesh.setMatrixAt(SK.n%600,d.matrix);SK.n++;
        const p=SK.sm[SK.sn++%50];p.x=x;p.z=z;p.y=y+.3;p.t=0;p.vx=-Math.cos(c.va)*1.5+(Math.random()-.5);p.vz=-Math.sin(c.va)*1.5+(Math.random()-.5)}
      SK.mesh.count=Math.min(600,SK.n);SK.mesh.instanceMatrix.needsUpdate=true}}}
  for(let i=0;i<50;i++){const p=SK.sm[i];p.t+=dt;const k=p.t/1.1;if(k>=1){d.scale.set(0,0,0)}else{p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=dt*.9;const s=.6+k*2.2;d.scale.set(s*(1-k*.6),s*(1-k*.6),s*(1-k*.6))}d.position.set(p.x,p.y,p.z);d.rotation.set(0,0,0);d.updateMatrix();SK.smoke.setMatrixAt(i,d.matrix)}
  SK.smoke.instanceMatrix.needsUpdate=true;
  // camera: iets wijder bij snelheid en mini-turbo
  const base=LW()<LH()?64:50;let want=base+(c?Math.min(8,Math.abs(c.speed)*.25)+(c.boost>0?6:0):0);if(AIM.z>0)want=want*(1-AIM.z)+(base*.8*(1-AIM.sc)+11*AIM.sc)*AIM.z;if(Math.abs(cam.fov-want)>.05){cam.fov+=(want-cam.fov)*Math.min(1,dt*(AIM.z>0?12:3));cam.updateProjectionMatrix()}}
