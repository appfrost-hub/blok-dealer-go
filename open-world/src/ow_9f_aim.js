// ================= OPEN WERELD: richten over de schouder (L2 / rechtermuisknop / 🎯-knop), vizier, sniper-kijker, helikopter raken, camera schudden
// AIM.on = aan het richten. Lichaam kijkt dan naar de camera, je loopt zijwaarts/achteruit (benen draaien mee in chAnim), camera zoomt in.
const AIM={on:false,z:0,pitch:.05,pad:false,mouse:false,btn:false,fr:false,sc:0};
let camShake=0;
function aimWant(){return !P.car&&!P.in&&!busy&&!OWCAM.on&&(AIM.pad||AIM.mouse||AIM.btn)}
function aimTick(dt){const w=aimWant();if(w&&!AIM.on){AIM.on=true;AIM.pitch=.05;camYaw=P.a}else if(!w&&AIM.on){AIM.on=false}
  AIM.z+=((AIM.on?1:0)-AIM.z)*Math.min(1,dt*(AIM.on?9:7));if(AIM.z<.002)AIM.z=0;
  const scope=AIM.on&&S.wcur==='sniper';AIM.sc+=((scope?1:0)-AIM.sc)*Math.min(1,dt*10);
  if(!P.car&&P.g){const hide=AIM.sc>.6;if(hide===P.g.visible)P.g.visible=!hide}
  // richthulp: trager draaien als het vizier over een doelwit gaat
  AIM.fr=false;if(AIM.on){const t=aimPick(60,true);AIM.fr=!!t}
  aimUi();if(camShake>0)camShake=Math.max(0,camShake-dt*2.5);
  {const f=$('bF');const sf=!P.car;if(f&&(f.style.display!=='none')!==sf)f.style.display=sf?'block':'none'}
  const b=$('bAim');if(b){const show=!P.car&&!P.in&&!busy&&!!S.wcur;if((b.style.display!=='none')!==show)b.style.display=show?'block':'none';b.classList.toggle('on',AIM.btn)}}
// kijkrichting van de camera als vector (met hoogte)
const _aD=new THREE.Vector3(),_aT=new THREE.Vector3();
function aimDir(){cam.getWorldDirection(_aD);return _aD}
// wat zit er onder het vizier? (cops, vijanden, voorbijgangers, helikopter)
function aimPick(range,assistOnly){const d=aimDir(),o=cam.position;let best=null,bs=1e9;
  const test=(e,y,r,kind)=>{_aT.set(e.x-o.x,y-o.y,e.z-o.z);const L=_aT.length();if(L>range+12)return;const hd=Math.hypot(e.x-P.x,e.z-P.z);if(hd>range)return;
    const c=_aT.dot(d)/L;if(c<.9)return;const ang=Math.acos(Math.min(1,c)),tol=Math.atan((r+(OWS.aa!==0?.35:0))/L);if(ang>tol)return;if(kind!=='heli'&&!los(P.x,P.z,e.x,e.z))return;const sc=ang/tol+L*.004;if(sc<bs){bs=sc;best={e,kind}}};
  for(const c of cops)if(c.mode!=='dead')test(c,1.2,.5,'cop');
  for(const e of OWE)if(e.mode!=='dead')test(e,1.2,.5,'enemy');
  if(!assistOnly||true)for(const c of civs)if(!c.dead)test(c,1.2,.45,'civ');
  if(POL.heli&&!POL.heli.fall)test(POL.heli,POL.heli.y,2.6,'heli');
  return best}
// punt waar een schot zonder doelwit naartoe gaat (langs de camera-as)
function aimEnd(a,L){const d=aimDir();const hl=Math.hypot(d.x,d.z)||1;return {dx:d.x/hl,dz:d.z/hl,slope:d.y/hl}}
// helikopter raken
function heliHit(dmg,x,y,z){const h=POL.heli;if(!h||h.fall)return;h.hp-=dmg;puff(x,y,z,['#ffd27a','#fff3c0','#ff9a3a'],5,4,.05,.35,{g:6});if(AC)tone(now(),1800+Math.random()*600,.04,'square',.03,SFX);
  if(h.hp<h.max*.5&&Math.random()<.3)puff(h.x,h.y+.6,h.z,['#3a3436','#5a5456'],2,.8,.3,1.4,{g:-1,grow:2});
  if(h.hp<=0){h.fall=1;h.vy=0;toast('Helikopter neergehaald!',true);ST('heli');addXp(30);bang(1.2,.3)}}
// ---------- vizier en sniper-kijker
{const st=document.createElement('style');st.textContent=`#aimX{position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;pointer-events:none;z-index:6;display:none;opacity:0;transition:opacity .12s}
#aimX:before,#aimX:after{content:'';position:absolute;background:#fff;box-shadow:0 0 2px #000}
#aimX:before{left:16px;top:0;width:2px;height:34px;clip-path:polygon(0 0,100% 0,100% 38%,0 38%,0 62%,100% 62%,100% 100%,0 100%)}
#aimX:after{top:16px;left:0;height:2px;width:34px;clip-path:polygon(0 0,38% 0,38% 100%,0 100%,0 0,62% 0,100% 0,100% 100%,62% 100%)}
#aimX.hit:before,#aimX.hit:after{background:#ff4a5e}
#aimS{position:fixed;inset:0;pointer-events:none;z-index:5;display:none;background:radial-gradient(circle at 50% 50%,transparent 0,transparent calc(min(42vw,42vh)),#000 calc(min(42vw,42vh) + 2px))}
#aimS:before{content:'';position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(0,0,0,.8)}#aimS:after{content:'';position:absolute;top:50%;left:0;right:0;height:1px;background:rgba(0,0,0,.8)}
#bAim{right:176px;bottom:86px;width:54px;height:54px;background:#3a4a5a;display:none;font-size:22px}#bAim.on{background:#2ee6ff;color:#111}`;document.head.appendChild(st);
  const x=document.createElement('div');x.id='aimX';document.body.appendChild(x);const s=document.createElement('div');s.id='aimS';document.body.appendChild(s);
  const a=$('bF');if(a){const b=document.createElement('button');b.className='gb';b.id='bAim';b.textContent='🎯';b.setAttribute('aria-label','Richten');a.parentNode.appendChild(b);
    b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();AIM.btn=!AIM.btn})}}
function aimUi(){const x=$('aimX'),s=$('aimS');const on=AIM.z>.3&&AIM.sc<.5,sc=AIM.sc>.5;
  if(x){if(on!==(x.style.display==='block')){x.style.display=on?'block':'none'}x.style.opacity=Math.min(1,(AIM.z-.3)*2);x.classList.toggle('hit',AIM.fr)}
  if(s&&sc!==(s.style.display==='block'))s.style.display=sc?'block':'none'}
// ---------- muis (pc): rechtermuisknop ingedrukt = richten, muis bewegen = draaien
addEventListener('contextmenu',e=>{if(ready&&!busy)e.preventDefault()});
addEventListener('mousedown',e=>{if(e.button===2&&ready&&!busy){AIM.mouse=true}else if(e.button===0&&AIM.on&&e.target&&e.target.id==='touch'){fireHeld=true;fire()}});
addEventListener('mouseup',e=>{if(e.button===2)AIM.mouse=false;if(e.button===0)fireHeld=false});
addEventListener('mousemove',e=>{if(!AIM.mouse||!AIM.on)return;const s=(+OWS.asens||.8)*.0042;camYaw+=e.movementX*s;AIM.pitch=Math.max(-.35,Math.min(.95,AIM.pitch-e.movementY*s));CAMC.manual=0});
addEventListener('blur',()=>{AIM.mouse=false});
// ---------- vinger: tweede vinger slepen = camera draaien; bij richten mag ook de eerste vinger op de rechterhelft draaien
{const T=$('touch');let id=null,lx=0,ly=0;
  T.addEventListener('pointerdown',e=>{if(id!==null||busy||e.pointerType==='mouse')return;const q=TP(e);if(jid!==null||(AIM.on&&q.x>LW()*.45)){id=e.pointerId;lx=q.x;ly=q.y;try{T.setPointerCapture(id)}catch(_){}e.stopImmediatePropagation()}},{capture:true});
  T.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const q=TP(e),dx=q.x-lx,dy=q.y-ly;lx=q.x;ly=q.y;e.stopImmediatePropagation();
    const s=(AIM.on?(+OWS.asens||.8)*.0055:(+OWS.csens||1)*.007)*(AIM.on&&AIM.fr&&OWS.aa!==0?.5:1);camYaw+=dx*s;if(AIM.on)AIM.pitch=Math.max(-.35,Math.min(.95,AIM.pitch-dy*s));else CAMC.pitch=Math.max(-3,Math.min(6,CAMC.pitch+dy*.03));CAMC.manual=0;CAMC.used=true},{capture:true});
  const up=e=>{if(e.pointerId===id){id=null;e.stopImmediatePropagation()}};T.addEventListener('pointerup',up,{capture:true});T.addEventListener('pointercancel',up,{capture:true})}
// ---------- sterven: valt weg van de schutter (klap), lichte variatie in de val, bloedplas die groter wordt, bolletjes boven het hoofd weg
const DIE=[];
function owDie(e){if(!e||!e.g)return;const a=Math.atan2(P.z-e.z,P.x-e.x);e.a=a;e.g.rotation.y=Math.PI/2-a;const u=e.g.userData;
  if(u.acts&&u.acts.Death)u.acts.Death.timeScale=.75+Math.random()*.5;u.mood=5;e.g.traverse(o=>{if(o.isSprite)o.visible=false});
  const big=S.wcur==='shotgun'||S.wcur==='sniper'||S.wcur==='bazooka',f=big?3.6:1.8;DIE.push({e,vx:-Math.cos(a)*f,vz:-Math.sin(a)*f,t:0,b:0})}
function dieTick(dt){for(let i=DIE.length-1;i>=0;i--){const d=DIE[i],e=d.e;d.t+=dt;
  if(d.t<.5){const k=(1-d.t/.5)*dt,nx=e.x+d.vx*k,nz=e.z+d.vz*k;if(!blocked(nx,nz,.3)){e.x=nx;e.z=nz;if(e.g){e.g.position.x+=nx-e.g.position.x+(e.ox||0);e.g.position.z+=nz-e.g.position.z+(e.oz||0)}}}
  if(d.t>.9&&d.b===0){d.b=1;decInit();decPut(DEC.blood,e.x+(e.ox||0)-d.vx*.25,.036,e.z+(e.oz||0)-d.vz*.25,null,null,.9)}
  if(d.t>2.2&&d.b===1){d.b=2;decPut(DEC.blood,e.x+(e.ox||0)-d.vx*.3,.037,e.z+(e.oz||0)-d.vz*.3,null,null,1.5)}
  if(d.t>3)DIE.splice(i,1)}}
