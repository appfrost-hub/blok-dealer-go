// ================= OPEN WERELD 2: voertuigen, vijanden en het missiesysteem
// ---------- voertuigsoorten (elk eigen rijgedrag)
const VK={car:{n:'Auto',top:16,acc:12,turn:1,r:1.4},brommer:{n:'Brommer',top:18.5,acc:23,turn:1.55,r:.8,two:1},fiets:{n:'Fiets',top:10,acc:10,turn:1.7,r:.6,two:1,quiet:1},
  van:{n:'Bestelwagen',top:12.5,acc:7,turn:.78,r:1.6},tractor:{n:'Tractor',top:7.8,acc:5,turn:.72,r:1.6,push:1},police:{n:'Politiewagen',top:18,acc:13,turn:1.05,r:1.4},sport:{n:'Raceauto',top:21,acc:16,turn:1.15,r:1.4}};
const vkOf=c=>VK[c.kind]||(c.police?VK.police:VK.car);
function brommerMesh(col='#e8c22a'){const g=new THREE.Group(),b=MAT(col),d=MAT('#18161c'),ch=MAT('#c0c4cc');const B=(w,h,l,m,x,y,z,rx=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y,z);o.rotation.x=rx;g.add(o);return o};
  const wg=new THREE.CylinderGeometry(.3,.3,.14,14).rotateZ(Math.PI/2);for(const z of [.62,-.6]){const w=new THREE.Mesh(wg,d);w.position.set(0,.3,z);g.add(w)}
  B(.42,.3,1.1,b,0,.5,-.1);B(.36,.18,.62,MAT('#2a2030'),0,.74,-.25);B(.4,.5,.22,b,0,.62,.5,-.25);B(.08,.6,.08,ch,0,.95,.6,-.3);B(.7,.06,.06,ch,0,1.24,.66);const hl=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:'#fff4c8'}));hl.position.set(0,1.02,.74);g.add(hl);
  B(.3,.25,.3,MAT('#141016'),0,.82,-.72);mergeParts(g,null,'bro'+col);g.scale.setScalar(1.25);scene.add(g);return g}
function fietsMesh(){const g=bikeMesh();g.scale.multiplyScalar(1);return g}
function vanMesh(col='#e8e4dc',txt){const g=new THREE.Group(),b=MAT(col),d=MAT('#18161c'),gl=new THREE.MeshLambertMaterial({color:'#5a7088',emissive:'#101820'});const B=(w,h,l,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y,z);g.add(o);return o};
  B(1.95,1.9,3.2,b,0,1.35,-.75);B(1.9,1.15,1.35,b,0,.95,1.55);B(1.8,.55,.08,gl,0,1.35,2.2);B(1.92,.5,1.2,gl,0,1.42,1.5);B(1.96,.2,4.6,d,0,.4,0);
  const wg=new THREE.CylinderGeometry(.38,.38,.28,14).rotateZ(Math.PI/2);for(const [x,z] of [[.9,1.5],[-.9,1.5],[.9,-1.5],[-.9,-1.5]]){const w=new THREE.Mesh(wg,d);w.position.set(x,.38,z);g.add(w)}
  for(const x of [-.65,.65]){B(.36,.14,.06,new THREE.MeshBasicMaterial({color:'#fff4c8'}),x,.8,2.24);B(.3,.14,.06,new THREE.MeshBasicMaterial({color:'#ff3040'}),x,.8,-2.36)}
  if(txt){const t=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1),new THREE.MeshBasicMaterial({map:signTex([txt],'#ffffff','#2a3a7a',512,180)}));for(const s of [-1,1]){const m=t.clone();m.position.set(s*.99,1.5,-.75);m.rotation.y=s*Math.PI/2;g.add(m)}}
  mergeParts(g,null,txt?null:'van'+col);g.scale.setScalar(1.22);scene.add(g);return g}
function tractorMesh(col='#2f8a3a'){const g=new THREE.Group(),b=MAT(col),d=MAT('#18161c'),y=MAT('#e8c22a');const B=(w,h,l,m,x,y2,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y2,z);g.add(o);return o};
  B(1.1,.9,2.2,b,0,1.1,.5);B(1.4,1.4,1.3,new THREE.MeshLambertMaterial({color:'#9ab8c8',transparent:true,opacity:.55}),0,2.1,-.7);B(1.5,.1,1.4,b,0,2.85,-.7);B(.12,.7,.12,d,.35,2.0,1.25);
  const big=new THREE.CylinderGeometry(.85,.85,.5,16).rotateZ(Math.PI/2),sm=new THREE.CylinderGeometry(.45,.45,.32,14).rotateZ(Math.PI/2);
  for(const s of [-1,1]){const w=new THREE.Mesh(big,d);w.position.set(s*.95,.85,-.8);g.add(w);const h=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.52,10).rotateZ(Math.PI/2),y);h.position.copy(w.position);g.add(h);const f=new THREE.Mesh(sm,d);f.position.set(s*.75,.45,1.3);g.add(f)}
  mergeParts(g,null,'tr'+col);g.scale.setScalar(1.15);scene.add(g);return g}
function digMesh(){const g=tractorMesh('#e8a020');const arm=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,3.2),MAT('#e8a020'));arm.position.set(0,2.4,2.2);arm.rotation.x=-.5;g.add(arm);const sc=new THREE.Mesh(new THREE.BoxGeometry(1.2,.8,.8),MAT('#5a5a60'));sc.position.set(0,1.5,3.6);g.add(sc);g.userData.arm=arm;g.scale.setScalar(1.5);return g}
function spawnVeh(kind,p,a=0,opt={}){const q=L(p);const mk={car:()=>carMesh(opt.col||pick(CARC)),police:()=>carMesh('#fff',true),brommer:()=>brommerMesh(opt.col),fiets:fietsMesh,van:()=>vanMesh(opt.col,opt.txt),tractor:()=>tractorMesh(opt.col),sport:()=>carMesh(opt.col||'#d81b60'),dig:digMesh}[kind]||(()=>carMesh(pick(CARC)));
  const c={x:q.x,z:q.z,rx:q.x,rz:q.z,a,w:null,speed:0,driver:false,ph:0,kind:kind==='dig'?'tractor':kind,state:'parked',park:1e9,g:mk(),...opt};if(kind==='police'){c.police=1}cars.push(c);return c}
function removeVeh(c){if(!c)return;if(P.car===c)leaveCar(true);scene.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1);if(c.spot){c.spot.occ=null;c.spot=null}}
function owEnteredCar(c){const K=vkOf(c);c.va=c.a;if(K.two){P.g.visible=true}if(c.owned)S.ow.ride=c.kind;MS.onEnter&&MS.onEnter(c);$('owRadio').style.display=K.two?'none':'block'}
function owCrash(c,sp){const K=vkOf(c);if(K.two&&sp>(c.kind==='fiets'?9:14)){leaveCar(true);hurt(sp>15?14:8);toast(c.kind==='fiets'?'Gevallen! Au, mijn knie.':'Van je brommer gevlogen!',true)}if(c.misV&&MS.vdmg!==undefined){MS.vdmg+=sp}}
// geparkeerde voertuigen van de speler of van een missie nooit wegtoveren
function vehOwnedFix(){for(const c of cars)if((c.owned||c.misV)&&c!==P.car){c.driver=false;c.state='parked';c.park=1e9}}

// ---------- vijanden (bendeleden, lijfwachten, eindbaas)
const OWE=[];
function spawnEnemy(p,o={}){const q=L(p);const g=human({shirt:o.shirt||pick(['#2a2a32','#3a2a2a','#1e2a3a','#4a1e2a']),skin:o.skin||pick(SKIN),cap:o.cap??1,capCol:o.capCol||'#111',gun:o.gun!==false?1:0,pants:'#18161c'});
  g.add(bubble(o.boss?'#ff4a5e':'#ff8a3a',o.boss?'☠':'✖'));const e={x:q.x,z:q.z,a:0,hp:o.hp||60,max:o.hp||60,enemy:1,g,mode:'idle',cool:rnd(1,2),aggro:o.aggro||26,name:o.name||'Bendelid',boss:!!o.boss,acc:o.acc||.28,dmg:o.dmg||7,sp:o.sp||4.4,keep:o.keep||10,ph:rnd(0,6),melee:!!o.melee,flee:0,unarmed:o.gun===false};OWE.push(e);return e}
function killEnemy(e){e.mode='dead';e.dead=0;ST('enemies');owDie(e);setTimeout(()=>{scene.remove(e.g);const i=OWE.indexOf(e);if(i>=0)OWE.splice(i,1)},9000)}
function owHitEnemy(e){if(e.g&&e.g.userData)e.g.userData.hurt=.5;if(e.hp<=0&&e.mode!=='dead')killEnemy(e);else if(e.mode==='idle')e.mode='attack';FX.hurt&&tone&&AC&&tone(now(),300,.06,'square',.05,SFX)}
function owPunch(){if(P.car)return;P.fireT=.42;const u=P.g.userData;u.punch=.45;u.punchN=(u.punchN||0)+1;let tgt=null,bs=1e9;
  for(const e of [...OWE,...cops,...civs,...dealers,...klanten]){if(e.mode==='dead'||(e.dead&&civs.includes(e)))continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d>2.5)continue;const da=Math.abs(((Math.atan2(e.z-P.z,e.x-P.x)-P.a)%6.2832+9.4248)%6.2832-3.1416);if(da>1.4&&d>1.1)continue;const sc=d+da;if(sc<bs){bs=sc;tgt=e}}
  if(AC)nz(now(),.07,'bandpass',900,.05,SFX);if(!tgt)return;P.a=Math.atan2(tgt.z-P.z,tgt.x-P.x);
  // de klap komt aan als de arm gestrekt is
  setTimeout(()=>{if(busy||Math.hypot(tgt.x-P.x,tgt.z-P.z)>2.8)return;if(AC){nz(now(),.09,'lowpass',380,.5,SFX);tone(now(),95,.08,'sine',.25,SFX)}
    const kx=Math.cos(P.a)*.55,kz=Math.sin(P.a)*.55;if(!blocked(tgt.x+kx,tgt.z+kz,.4)){tgt.x+=kx;tgt.z+=kz}if(tgt.g&&tgt.g.userData)tgt.g.userData.hurt=.45;
    if(typeof puff==='function')puff(tgt.x,1.45,tgt.z,['#fff3c0','#ffd27a','#ffffff'],3,1.5,.04,.25,{g:2});if(typeof camShake!=='undefined')camShake=Math.max(camShake||0,.12);
    if(tgt.enemy){tgt.hp-=22;owHitEnemy(tgt)}
    else if(cops.includes(tgt)){setChase(tgt);wanted(1);toast('Een agent slaan... slim.',true)}
    else if(civs.includes(tgt)){hitCiv(tgt,11);heat=Math.max(heat,6);if(!tgt.dead&&Math.random()<.4)toast(pick(['"Ola! Zijt ge zot?"','"Ik bel de flikken!"','"Amai, wat een manieren."']))}
    else{tgt.flee=6;heat=Math.max(heat,6)}},160)}
function inCover(sx,sz){const a=Math.atan2(sz-P.z,sx-P.x);for(const r of [.8,1.3]){const x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(blocked(x,z,.15)||carAt(x,z,.1))return true}return false}
function enemyTick(dt){for(const e of OWE){if(e.mode==='dead'){e.dead+=dt;continue}const d=Math.hypot(e.x-P.x,e.z-P.z);
    if(e.mode==='idle'&&d<e.aggro&&(d<8||los(e.x,e.z,P.x,P.z)))e.mode='attack';
    if(e.mode!=='attack'){e.mv=false;continue}
    e.a=Math.atan2(P.z-e.z,P.x-e.x);const want=e.melee||e.unarmed?1.4:e.keep;
    if(d>want+2||!los(e.x,e.z,P.x,P.z)){toward(e,P.x,P.z,e.sp,dt);e.mv=true}else if(d<want-3){toward(e,e.x-(P.x-e.x),e.z-(P.z-e.z),e.sp*.6,dt);e.mv=true}else e.mv=false;
    e.cool-=dt;if(e.cool<=0&&d<(e.melee||e.unarmed?2:30)&&los(e.x,e.z,P.x,P.z)){e.cool=e.melee||e.unarmed?1:rnd(.9,1.7);if(e.melee||e.unarmed){const gu=e.g.userData;gu.punch=.45;gu.punchN=(gu.punchN||0)+1;if(AC)nz(now(),.06,'lowpass',500,.25,SFX)}if(!(e.melee||e.unarmed)){tracer(e.x,e.z,P.x+rnd(-1,1),P.z+rnd(-1,1),0xff8a5a);bang(.35,.9)}
      let ch=e.acc*(P.car?.6:1)*(P.run?.7:1);if(inCover(e.x,e.z))ch*=.3;if(Math.random()<ch)hurt(e.dmg*(MS.easy?.6:1))}}}
function enemyRender(t){for(const e of OWE){if(e.mode==='dead'){if(e.g.userData.mx){e.g.userData.dead=1;animH(e.g,t+e.ph,false)}else e.g.rotation.x=-Math.min(Math.PI/2,e.dead*4);continue}place(e.g,e.x,e.z,e.a);e.g.userData.mood=e.mode==='attack'?4:0;animH(e.g,t+e.ph,e.mv,12,e.mode==='attack'&&!e.unarmed)}}
function clearEnemies(){for(const e of OWE.slice())scene.remove(e.g);OWE.length=0}

// ---------- bewakers met kijkhoek (infiltratie)
const GUARDS=[];
function spawnGuard(pts,o={}){const g=human({shirt:o.shirt||'#1a1a22',skin:pick(SKIN),cap:1,capCol:'#000',pants:'#111'});const cone=new THREE.Mesh(new THREE.CircleGeometry(o.r||11,20,-.6,1.2).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffcf3f',transparent:true,opacity:.18,depthWrite:false}));scene.add(cone);
  const q=L(pts[0]);const e={x:q.x,z:q.z,a:o.a||0,pts:pts.map(L),i:0,wait:0,g,cone,r:o.r||11,seen:0,sp:o.sp||1.3,look:o.look||0};GUARDS.push(e);return e}
function guardTick(dt,t){let spotted=false;for(const e of GUARDS){if(e.pts.length>1){const tg=e.pts[e.i];const d=Math.hypot(tg.x-e.x,tg.z-e.z);if(d<.6){e.wait-=dt;if(e.wait<=0){e.i=(e.i+1)%e.pts.length;e.wait=rnd(1.5,3)}}else{e.a=Math.atan2(tg.z-e.z,tg.x-e.x);e.x+=Math.cos(e.a)*e.sp*dt;e.z+=Math.sin(e.a)*e.sp*dt}}else e.a+=Math.sin(t*.5+e.x)*dt*.6;
    const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz);let da=Math.abs(((Math.atan2(dz,dx)-e.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);const r=e.r*(OWT.fog>.5?.65:1)*(dayness(S.ow.hour)<.3?.8:1);
    const sees=(d<r&&da<.6&&los(e.x,e.z,P.x,P.z))||d<1.6;e.seen=sees?e.seen+dt*(P.run?2:1):Math.max(0,e.seen-dt);e.cone.material.color.set(e.seen>0?'#ff4a5e':'#ffcf3f');if(e.seen>.7)spotted=true}
  return spotted}
function guardRender(t){for(const e of GUARDS){place(e.g,e.x,e.z,e.a);animH(e.g,t,e.pts.length>1&&e.wait<=0,6);e.cone.position.set(e.x,gy(e.x,e.z)+.08,e.z);e.cone.rotation.y=-e.a}}
function clearGuards(){for(const e of GUARDS){scene.remove(e.g);scene.remove(e.cone)}GUARDS.length=0}

// ---------- ophaalvoorwerpen
const PICK=[];
function spawnPick(p,col='#6fd3ff',lbl=''){const q=L(p);const m=new THREE.Mesh(new THREE.OctahedronGeometry(.45),new THREE.MeshBasicMaterial({color:col}));m.position.set(q.x,1,q.z);scene.add(m);const e={x:q.x,z:q.z,m,lbl};PICK.push(e);return e}
function clearPicks(){for(const e of PICK)scene.remove(e.m);PICK.length=0}

// ---------- missiesysteem
// Een missie = lijst stappen. Elke stap: begin(st), tick(st,dt) -> true als klaar, txt (doel op het scherm).
const MS={id:null,steps:null,i:0,cp:0,st:null,cleanup:[],v:{},timer:0,tmax:0,cpPos:null,mk:null,vdmg:0,easy:false,lockWx:false,noArrest:false,quiet:false,tension:0};
const MIS={};
function misAvailable(id){const m=MIS[id];if(!m||S.ow.done[id])return false;return !m.req||m.req()}
function misStart(id){const m=MIS[id];if(!m)return;if($('owBox').classList.contains('on')){owBoxClose();resume()}MS.id=id;MS.st=null;MS.steps=m.steps();MS.i=0;MS.cp=0;MS.v={};MS.cleanup=[];MS.timer=0;MS.tmax=0;MS.vdmg=0;MS.easy=false;MS.cpPos={x:P.x,z:P.z};MS.tension=0;MS.cpState=JSON.stringify(S.ow.f);
  if(WANT.on&&!m.keepWanted){WANT.on=false;WANT.stars=0;WANT.out=0;for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0')}}
  owTitleCard(m.t,m.side?'ZIJMISSIE':m.act===0?'PROLOOG':'AKTE '+m.act,()=>misBegin());if(!m.side)S.ow.started=true}
function misBegin(){const s=MS.steps[MS.i];if(!s)return misComplete();MS.st={t:0};if(s.cp||MS.i===0){MS.cp=MS.i;MS.cpPos={x:P.x,z:P.z};MS.cpState=JSON.stringify(S.ow.f)}if(s.time){MS.timer=s.time;MS.tmax=s.time}else if(!s.keepTimer){MS.timer=0;MS.tmax=0}
  try{s.begin&&s.begin(MS.st)}catch(e){console.error(e)}objUi()}
function misTick(dt){if(!MS.id||!MS.st||DLG||busy&&!MS.st?.busyOk)return;const s=MS.steps[MS.i];if(!s)return;MS.st.t+=dt;
  if(MS.tmax){MS.timer-=dt;if(MS.timer<=0)return misFail(s.timeFail||'Te laat!')}
  let r=false;try{r=s.tick?s.tick(MS.st,dt):true}catch(e){console.error(e);r=true}
  if(r===true){try{s.end&&s.end(MS.st)}catch(e){}MS.i++;if(MS.mk&&!s.keepMark){unmark(MS.mk);MS.mk=null}misBegin()}
  else if(typeof r==='string')misFail(r)}
function misCleanup(){for(const f of MS.cleanup)try{f()}catch(e){}MS.cleanup=[];for(const k in MS.v)if(MS.v[k]&&!MS.v[k].keep)removeVeh(MS.v[k]);MS.v={};clearEnemies();clearGuards();clearPicks();if(MS.mk){unmark(MS.mk);MS.mk=null}
  MS.lockWx=false;MS.noArrest=false;MS.quiet=false;MS.tension=0;OWCAM.on=false;$('owBars').classList.remove('on');$('owBoss').style.display='none';MS.onEnter=null;MS.easy=false}
function misFail(reason){const id=MS.id,m=MIS[id];if(!id)return;misCleanup();pause();FX.lose();
  owBox(`<h2>MISSIE MISLUKT</h2><p>${esc(reason)}</p><p class="muted">${esc(m.t)}</p><div class="col"><button class="btn" id="mfR">Opnieuw vanaf het laatste punt</button><button class="btn ghost" id="mfE">Opnieuw, maar makkelijker</button><button class="btn ghost" id="mfS">Stoppen</button></div>`);
  const retry=easy=>{owBoxClose();resume();if(P.car)leaveCar(true);if(P.in){P.in=null;$('mini').style.display=''}P.hp=100;MS.easy=easy;S.ow.f=JSON.parse(MS.cpState||'{}');const p=freeNear(MS.cpPos.x,MS.cpPos.z);P.x=p.x;P.z=p.z;
    const cp=MS.cp;MS.steps=m.steps();MS.v={};MS.i=0;
    // voertuigen en zaken die vóór het checkpoint gezet werden opnieuw opbouwen (stappen met 'setup')
    for(let i=0;i<cp;i++){const s=MS.steps[i];if(s.setup)try{s.setup()}catch(e){}}MS.i=cp;MS.easy=easy;misBegin()};
  $('mfR').onclick=()=>retry(false);$('mfE').onclick=()=>retry(true);$('mfS').onclick=()=>{owBoxClose();resume();MS.id=null;objUi()}}
function misComplete(){const id=MS.id,m=MIS[id];misCleanup();MS.id=null;S.ow.done[id]=S.ow.day;const r=m.reward||{};if(r.coins){S.coins+=r.coins;S.got+=r.coins}if(r.rep)S.rep+=r.rep;addXp(r.xp||20);hud();FX.level();
  if(m.after)try{m.after()}catch(e){console.error(e)}save();objUi();
  owBox(`<h2>${m.side?'ZIJMISSIE':'MISSIE'} GESLAAGD</h2><p><b style="color:#8ee05a">${esc(m.t)}</b></p>${r.coins?`<p>+${r.coins} munten</p>`:''}${r.rep?`<p>+${r.rep} respect</p>`:''}<p>+${r.xp||20} ervaring</p>${m.outro?`<p class="muted">${esc(m.outro)}</p>`:''}<div class="col"><button class="btn" id="mcOk">Verder</button></div>`);
  pause();$('mcOk').onclick=()=>{owBoxClose();resume();if(m.then)m.then()}}
function objUi(){const el=$('owObj');if(!MS.id){const g=NAVG;if(g&&g.t&&!P.in){const h=`<b>VOLGENDE MISSIE</b>${esc(g.t)} · ${Math.round(Math.hypot(g.x-P.x,g.z-P.z))} m · volg de gele pijl`;if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}if(el.style.display!=='block')el.style.display='block';return}el.style.display='none';el.dataset.h='';return}const s=MS.steps[MS.i];const txt=s&&(typeof s.txt==='function'?s.txt(MS.st):s.txt);if(!txt){el.style.display='none';el.dataset.h='';return}
  const tm=MS.tmax?` <i>⏱ ${Math.ceil(MS.timer)} s</i>`:'';const h=`<b>${esc(MIS[MS.id].t.toUpperCase())}</b>${esc(txt)}${tm}`;if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}if(el.style.display!=='block')el.style.display='block'}
// doelpijl naar het missiedoel
let MARROW=null;
function misArrow(){if(!MARROW){const ag=new THREE.Shape();ag.moveTo(.9,0);ag.lineTo(-.45,-.62);ag.lineTo(-.18,0);ag.lineTo(-.45,.62);ag.closePath();MARROW=new THREE.Mesh(new THREE.ShapeGeometry(ag).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffcf3f',transparent:true,opacity:.95}));MARROW.renderOrder=2;scene.add(MARROW)}
  const tg=NAVG;MARROW.visible=!!tg&&!P.in;if(!tg)return;const d=Math.hypot(tg.x-P.x,tg.z-P.z);if(d<8){MARROW.visible=false;return}const a=Math.atan2(tg.z-P.z,tg.x-P.x),r=P.car?6.2:4;MARROW.position.set(P.x+Math.cos(a)*r,gy(P.x,P.z)+.2,P.z+Math.sin(a)*r);MARROW.rotation.y=-a}

// ---------- filmcamera voor tussenfilmpjes
const OWCAM={on:false,x:0,y:0,z:0,lx:0,ly:0,lz:0,orbit:0};
function owCam(dt,t){if(TITLE.on){const a=t*.05,mk=LOC.markt||{x:0,z:0};cam.position.set(mk.x+Math.cos(a)*70,38,mk.z+Math.sin(a)*70);cam.lookAt(mk.x,4,mk.z);if(sky)sky.position.copy(cam.position);return true}
  if(!OWCAM.on)return false;let x=OWCAM.x,z=OWCAM.z;if(OWCAM.orbit){const a=t*OWCAM.orbit;x=OWCAM.lx+Math.cos(a)*OWCAM.rad;z=OWCAM.lz+Math.sin(a)*OWCAM.rad}
  const k=Math.min(1,dt*2.5);cam.position.x+=(x-cam.position.x)*k;cam.position.y+=(OWCAM.y-cam.position.y)*k;cam.position.z+=(z-cam.position.z)*k;cam.lookAt(OWCAM.lx,OWCAM.ly,OWCAM.lz);if(sky)sky.position.copy(cam.position);if(CUT){CUT.uP.value.set(OWCAM.lx,1.6,OWCAM.lz);CUT.uC.value.copy(cam.position)}return true}
function cutTo(look,opt={}){const q=typeof look==='function'?look():L(look);OWCAM.on=true;OWCAM.lx=q.x;OWCAM.ly=opt.ly??1.6;OWCAM.lz=q.z;const r=opt.r??12;let a=opt.a??(camYaw+Math.PI*.75);if(opt.a===undefined){let best=a,bs=-1;for(let k=0;k<16;k++){const aa=a+k*Math.PI/8;let sc=0;for(let f=.15;f<=1;f+=.12){const x=q.x+Math.cos(aa)*r*f,z=q.z+Math.sin(aa)*r*f;if(blocked(x,z,.3))break;sc=f}if(sc>bs){bs=sc;best=aa}if(sc>=.99)break}a=best}OWCAM.rad=r;OWCAM.x=q.x+Math.cos(a)*r;OWCAM.z=q.z+Math.sin(a)*r;OWCAM.y=opt.y??5;OWCAM.orbit=opt.orbit||0;$('owBars').classList.add('on')}
function cutEnd(){OWCAM.on=false;$('owBars').classList.remove('on')}

// ---------- stappenbibliotheek
const T={
  say:(lines,o={})=>({cp:o.cp,txt:'',begin(st){st.done=false;if(o.cut)cutTo(o.cut,o.cam||{});if(o.who){}say(typeof lines==='function'?lines():lines,()=>{st.done=true;if(o.cut&&!o.keepCam)cutEnd()})},tick(st){return st.done}}),
  run:(fn,o={})=>({cp:o.cp,setup:o.setup?fn:null,begin(){fn()},tick(){return true}}),
  wait:(s,txt='')=>({txt,tick(st){return st.t>=s}}),
  go:(p,txt,o={})=>({cp:o.cp,time:o.time,keepTimer:o.keepTimer,txt,timeFail:o.timeFail,begin(st){const q=typeof p==='function'?p():L(p);st.tgt=q;MS.mk=mark(q,o.col||'#ffcf3f','',{r:o.r||2.2});if(o.onBegin)o.onBegin(st)},
    tick(st){const q=st.tgt,d=Math.hypot(q.x-P.x,q.z-P.z);if(o.veh&&o.veh!=='any'&&!(P.car&&(P.car===MS.v[o.veh]||P.car.kind===o.veh)))return false;if(o.veh==='any'&&!P.car)return false;if(o.foot&&P.car)return false;if(o.fail){const f=o.fail(st);if(f)return f}return d<(o.r||2.2)+(P.car?1.5:0)}}),
  vehicle:(id,kind,p,o={})=>{const mk=()=>{const q=typeof p==='function'?p():L(p);const fp=freeNear(q.x,q.z);MS.v[id]=spawnVeh(kind,fp,o.a??0,{misV:1,col:o.col,txt:o.txt,keep:o.keep,owned:o.owned});if(o.owned){MS.v[id].owned=1;MS.v[id].keep=1}};return{setup:mk,begin(){mk()},tick(){return true}}},
  enter:(id,txt)=>({txt,begin(st){st.tgt=MS.v[id]},tick(st){st.tgt=MS.v[id];return P.car===MS.v[id]}}),
  leave:(txt='Stap uit.')=>({txt,tick(){return !P.car}}),
  deliver:(pts,txt,o={})=>({cp:o.cp,time:o.time,txt:st=>txt+` (${(st.k||0)}/${st.pts?st.pts.length:'?'})`,timeFail:o.timeFail||'De klanten wachten niet meer. Te laat!',begin(st){st.k=0;st.pts=(typeof pts==='function'?pts():pts).map(L);st.tgt=st.pts[0];MS.mk=mark(st.tgt,'#6fd3ff','',{r:2.4})},
    tick(st){if(o.veh&&!(P.car&&(P.car.kind===o.veh||P.car===MS.v[o.veh])))return false;const q=st.pts[st.k],d=Math.hypot(q.x-P.x,q.z-P.z);if(d<4.2){st.k++;FX.sell();if(o.each)o.each(st.k);unmark(MS.mk);MS.mk=null;if(st.k>=st.pts.length)return true;st.tgt=st.pts[st.k];MS.mk=mark(st.tgt,'#6fd3ff','',{r:2.4});objUi()}return false}}),
  chase:(o)=>({cp:o.cp,time:o.time,txt:o.txt,begin(st){let f0=L(o.from);if(!f0||Math.hypot(f0.x-P.x,f0.z-P.z)>70)f0=roadSpot(25,55);const from=freeNear(f0.x,f0.z);const c=spawnVeh(o.kind||'car',from,o.a||0,{misV:1,col:o.col});c.misV=0;c.ign=1;c.driver=true;c.state='drive';c.vmax=(o.vmax||13)*(MS.easy?.8:1);c.target=1;MS.v.chase=c;st.c=c;st.hold=0;st.route=(o.route||[]).map(L);st.ri=0;this.path(st);
      const b=bubble('#ff4a5e','!');b.position.y=3;c.g.add(b);MS.cleanup.push(()=>{})},
    path(st){const c=st.c,dst=st.route.length?st.route[st.ri%st.route.length]:roadSpot(200,400,c);const s=nearNode(c.x,c.z,c.a)||nearNode(c.x,c.z),g=nearNode(dst.x,dst.z);const r=s&&g&&astar(s,g);c.path=r?lanePts(r):null;c.pi=0;st.ri++},
    tick(st,dt){const c=st.c;st.tgt=c;if(!c.path||c.pi>=c.path.length-1)this.path(st);c.state='drive';const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<(o.catchR||7)){st.hold+=dt}else st.hold=Math.max(0,st.hold-dt*.5);
      if(st.hold>=(o.catchT||1.6)){c.vmax=0;c.speed=0;c.driver=false;c.state='parked';c.park=1e9;return true}if(d>(o.lose||140))return o.loseTxt||'Je bent ze kwijt.';return false}}),
  tail:(o)=>({cp:o.cp,txt:o.txt,begin(st){let f0=L(o.from);if(!f0||Math.hypot(f0.x-P.x,f0.z-P.z)>80)f0=roadSpot(30,60);const from=freeNear(f0.x,f0.z);const c=spawnVeh(o.kind||'car',from,0,{misV:1,col:o.col});c.misV=0;c.ign=1;c.driver=true;c.state='drive';c.vmax=o.vmax||8;MS.v.tail=c;st.c=c;st.close=0;const dst=L(o.to);const s=nearNode(c.x,c.z),g=nearNode(dst.x,dst.z);const r=s&&g&&astar(s,g);c.path=r?lanePts(r):[[dst.x,dst.z]];c.pi=0;st.dst=dst;st.path=c.path},
    tick(st,dt){const c=st.c;st.tgt=c;if(Math.hypot(c.x-st.dst.x,c.z-st.dst.z)<10||!c.path||c.path!==st.path||c.pi>=c.path.length-1){c.driver=false;c.state='parked';c.park=1e9;c.speed=0;c.path=null;return true}
      c.state='drive';const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<(o.near||9))st.close+=dt;else st.close=Math.max(0,st.close-dt);if(st.close>2.5)return 'Te dicht! Ze hebben je gezien.';if(d>(o.far||95))return 'Je bent ze uit het oog verloren.';return false}}),
  escape:(stars,txt)=>({txt:txt||'Ontsnap aan de politie.',begin(){wanted(stars);alertCops(P.x,P.z,120);MS.tension=1},tick(){return !WANT.on}}),
  fight:(p,n,o={})=>({cp:o.cp,txt:st=>(o.txt||'Schakel de tegenstanders uit')+` (${st.n-OWE.filter(e=>e.mode!=='dead').length}/${st.n})`,begin(st){const q=L(p);st.n=n;st.tgt=q;MS.quiet=o.quiet!==false;MS.tension=1;
      if(!Object.keys(S.weapons).some(k=>S.weapons[k]>0)&&o.gun!==false){S.weapons.pistol=(S.weapons.pistol||0)+24;S.wcur='pistol';wpnUi();toast('Je krijgt een pistool met 24 kogels.')}
      for(let i=0;i<n;i++){const a=i/n*6.283,s=freeNear(q.x+Math.cos(a)*(o.spread||7),q.z+Math.sin(a)*(o.spread||7));const e=spawnEnemy(s,{hp:(o.hp||55)*(MS.easy?.7:1),name:o.name,shirt:o.shirt,melee:o.melee,gun:o.melee?false:true,acc:o.acc});if(o.aggro)e.mode='attack'}},
    tick(st){return OWE.every(e=>e.mode==='dead')},end(){MS.tension=0}}),
  stealth:(o)=>({cp:o.cp,txt:o.txt,begin(st){for(const g of o.guards())spawnGuard(g.pts,g);st.tgt=L(o.to);MS.mk=mark(st.tgt,'#ff9be0','',{r:1.8});MS.noArrest=true;st.act=false;owActHook(st.tgt,o.act||'Doorzoeken',()=>{st.act=true})},
    tick(st,dt){if(guardTick(dt,performance.now()/1000))return o.seenTxt||'Gezien! De bewaking slaat alarm.';return st.act},end(){clearGuards();owActHookClear();MS.noArrest=false}}),
  collect:(pts,txt,o={})=>({cp:o.cp,time:o.time,txt:st=>txt+` (${st.n-PICK.length}/${st.n})`,begin(st){const L2=(typeof pts==='function'?pts():pts);st.n=L2.length;for(const p of L2)spawnPick(p,o.col||'#6fd3ff')},
    tick(st){for(let i=PICK.length-1;i>=0;i--){const e=PICK[i];e.m.rotation.y+=.05;if(Math.hypot(e.x-P.x,e.z-P.z)<(P.car?3.2:1.8)){scene.remove(e.m);PICK.splice(i,1);FX.coin(true);objUi()}}const n=PICK[0];st.tgt=n?{x:n.x,z:n.z}:null;return PICK.length===0}}),
  choice:(who,q,opts)=>({begin(st){st.done=false;ask(who,q,opts,i=>{const o=opts[i];if(o.flag)S.ow.f[o.flag]=o.val;if(o.fn)o.fn();st.done=true})},tick(st){return st.done}}),
  game:(name,txt,o={})=>({txt,begin(st){st.done=false;st.res=null;pause();MS.st.busyOk=true;MINI[name]({...o,easy:MS.easy},ok=>{resume();st.res=ok})},tick(st){if(st.res===null)return false;return st.res?true:(o.failTxt||'Mislukt!')}}),
  wx:(w,h)=>({begin(){if(w){S.ow.wx=w;MS.lockWx=true}if(h!==undefined)S.ow.hour=h},tick(){return true}}),
  give:(fn)=>({begin(){fn()},tick(){return true}}),
  cam:(p,o={})=>({begin(st){cutTo(p,o)},tick(st){return st.t>(o.dur||2.5)},end(){if(!o.keep)cutEnd()}}),
  act:(p,label,txt,o={})=>({cp:o.cp,txt,begin(st){st.tgt=L(p);st.done=false;MS.mk=mark(st.tgt,o.col||'#ff9be0','',{r:1.6});owActHook(st.tgt,label,()=>{st.done=true})},tick(st){return st.done},end(){owActHookClear()}}),
};
// A-knop in een missie op een bepaalde plek
let ACTH=null;function owActHook(p,label,fn){ACTH={x:p.x,z:p.z,label,fn}}function owActHookClear(){ACTH=null}
function owNoArrest(){return MS.noArrest||!!OWCAM.on}
function owQuietGuns(){return !!MS.quiet}
