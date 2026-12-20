// ================= OPEN WERELD 3: de stad (frituur, winkels, panden, kermis, bos, politie, telefoon, radio, gebeurtenissen, verzamelen)
// ---------- vaste vormen die je niet door kunt lopen
function addSolid(x,z,w,d,a=0){const ca=Math.cos(a),sa=Math.sin(a),pts=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].flatMap(([u,v])=>[x+u*ca-v*sa,z+u*sa+v*ca]);pts.bb=bbox(pts);
  for(let gx=Math.floor(pts.bb[0]/GS);gx<=Math.floor(pts.bb[2]/GS);gx++)for(let gz=Math.floor(pts.bb[1]/GS);gz<=Math.floor(pts.bb[3]/GS);gz++){const k=gx+','+gz;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(pts)}}
const B3=(w,h,d,col,x,y,z,par=scene,ry=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof col==='string'?MAT(col):col);m.position.set(x,y,z);m.rotation.y=ry;par.add(m);return m};

// ---------- Frituur Moeke (thuisbasis), Kleerkast Kempen
ROOMDEF.fri={n:'Frituur Moeke Vervloet',npc:'Moeke',skin:'#f0c8a8',shirt:'#c83a2a',floor:['#f2ead8','#d8c8a8'],wall:'#f4d890',hi:['Robke! Hebt ge al gegeten?','Ah, daar is mijne jongen.','Pas op, de friteuse is heet.'],bye:'En niet te laat thuis, he!'};
ROOMDEF.kle={n:'Kleerkast Kempen',npc:'Jolien',skin:'#e8b48a',shirt:'#7a3fa0',floor:['#e8e0f0','#d0c4e0'],wall:'#f0e8f4',hi:['Welkom! Alles aan halve prijs. Behalve wat ge wilt.','Hoi! Iets voor een feestje?'],bye:'Staat u goed, echt waar!'};
ROOMBUILD.fri=(box,add,lamp,g,obs)=>{box(7,1.1,1,'#d8d0c0',0,.55,-2.6);add(new THREE.BoxGeometry(7,.08,1.1),MAT('#b8b8c0'),0,1.12,-2.6);for(let i=0;i<3;i++){box(1,.9,.8,'#a8acb4',-2.5+i*1.3,1.5,-4.3);add(new THREE.BoxGeometry(.8,.05,.6),new THREE.MeshBasicMaterial({color:'#f0b040'}),-2.5+i*1.3,1.96,-4.3)}
  add(new THREE.PlaneGeometry(5.6,1.8),new THREE.MeshBasicMaterial({map:signTex(['FRITUUR MOEKE','Friet 3 · Bicky 4 · Frikandel 3','Stoofvlees 6 · Mayo gratis'],'#c83a2a','#fff1c8')}),2,2.7,-4.88);
  for(const [x,z] of [[-4.6,2.2],[4.6,2.2]]){box(1.3,.07,.9,'#c83a2a',x,.78,z,true);box(.45,.45,.45,'#f0f0f0',x-1,.23,z);box(.45,.45,.45,'#f0f0f0',x+1,.23,z)}
  box(1.2,2.2,.1,'#5a3a22',6.85,1.1,-1.5);add(new THREE.PlaneGeometry(1,.3),new THREE.MeshBasicMaterial({map:signTex(['KELDER'],'#2a1a10','#ffcf3f',256,80)}),6.78,2.4,-1.5,-Math.PI/2);
  box(.8,.7,.6,'#3a3a40',5.6,.35,3.8,true);add(new THREE.PlaneGeometry(.6,.3),new THREE.MeshBasicMaterial({map:signTex(['KASSA'],'#141019','#8ee05a',256,100)}),5.6,.9,3.49,Math.PI);lamp(0,2,'#fff0c0')};
ROOMBUILD.kle=(box,add,lamp,g,obs)=>{box(4,1,.9,'#d8d0e0',0,.5,-2.6);for(let r=0;r<2;r++)for(let i=0;i<6;i++){const col=['#c83a2a','#2a5ad0','#2a8a3a','#ffcf3f','#1e1d28','#e05aa0'][i];box(.5,.9,.1,col,-5.6+i*.55,1.4,-1.5+r*3);}
  for(const x of [-6,6])box(.2,2.4,3,'#b8a8c8',x,1.2,1,true);add(new THREE.PlaneGeometry(4,1.2),new THREE.MeshBasicMaterial({map:signTex(['KLEERKAST KEMPEN','Hoodies · Petten · Jassen'],'#7a3fa0','#fff1c8',512,150)}),0,2.6,-4.88);box(1.4,2.2,.1,new THREE.MeshLambertMaterial({color:'#cfefff',emissive:'#203040'}),5,1.1,-4.85)};
ROOMOPEN.fri=()=>openFrituur();ROOMOPEN.kle=()=>openKleren();
function owRoomEntered(k){if(k==='fri'&&!S.ow.f.firstHome){S.ow.f.firstHome=1}
  const gv=k==='fri'?'frituur':k==='kle'?'kleren':null;if(gv&&!MS.id){const g=GIVERS.find(x=>MIS[x.id].giver===gv);if(g)setTimeout(()=>{if(P.in===k&&!MS.id&&!$('owBox').classList.contains('on'))misIntro(g.id)},700)}}
function owRoomLeft(k){}
const OUTFITS=[{id:'std',n:'Zwarte hoodie',p:0,hood:'#1e1d28',neon:'#8ee05a'},{id:'kemp',n:'Kempense jager',p:120,hood:'#3a5a2a',neon:'#e8c22a',pants:'#4a3a2a'},{id:'rood',n:'Frituurrood',p:90,hood:'#c83a2a',neon:'#fff1c8'},{id:'chic',n:'Zondagspak',p:300,hood:'#2a2a3a',neon:'#e8e0d0',pants:'#1a1a22'},{id:'neon',n:'Kermisneon',p:180,hood:'#e05aa0',neon:'#2ee6ff'},{id:'wit',n:'Witte trainingsbroek',p:150,hood:'#f2f2f2',neon:'#2a5ad0',pants:'#e8e8e8'},{id:'gold',n:'Gouden frietvork-editie',p:0,hood:'#c8a040',neon:'#ffcf3f',secret:'fv'}];
function setOutfit(o){S.ow.cloth={hood:o.hood,neon:o.neon,pants:o.pants};const vis=P.g.visible;scene.remove(P.g);P.g=hero();silhouette(P.g);P.g.visible=vis;save()}
function openKleren(){pause();const own=S.ow.f.outfits||(S.ow.f.outfits={std:1});const html=OUTFITS.filter(o=>!o.secret||S.ow.f.gold).map(o=>`<div class="item"><b>${o.n}</b><span style="display:inline-block;width:18px;height:18px;background:${o.hood};border:2px solid #000;vertical-align:-3px"></span> ${own[o.id]?'In je kast':o.p+' munten'}<br><button class="btn" data-o="${o.id}" style="margin-top:6px">${own[o.id]?'Aantrekken':'Kopen'}</button></div>`).join('');
  owBox(`<h2>KLEERKAST KEMPEN</h2><p class="muted">"Wie goed gekleed is, wordt minder snel herkend door de politie." (Jolien, geen garantie)</p><div class="grid">${html}</div><div class="col"><button class="btn ghost" id="klX">Sluiten</button></div>`);
  $('owBoxC').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=OUTFITS.find(x=>x.id===b.dataset.o);if(!own[o.id]){if(S.coins<o.p)return toast('Niet genoeg munten.',true);S.coins-=o.p;own[o.id]=1;hud();FX.buy()}setOutfit(o);if(WANT.on&&WANT.stars<=2){WANT.out+=60;toast('Andere kleren: de politie herkent je minder snel.')}openKleren()});$('klX').onclick=()=>{owBoxClose();resume()}}
function openFrituur(){pause();const o=S.ow;const dm=MIS.k1&&S.ow.done.m1;
  owBox(`<h2>FRITUUR MOEKE</h2><p class="muted">Je thuisbasis. Hier kun je opslaan, geld ophalen en klussen doen.</p>
  <div class="col"><button class="btn" id="frS">Opslaan (bewaarplek ${SLOT})</button><button class="btn" id="frK" ${o.kassa>0?'':'disabled'}>Kassa leegmaken: ${fmtMoney(o.kassa)} munten</button>
  <button class="btn" id="frC" ${dm?'':'disabled'}>Frituurkoerier (bijverdienste)</button><button class="btn" id="frV">Mijn voertuigen</button><button class="btn" id="frL">Kelder: stash bekijken</button><button class="btn ghost" id="frX">Sluiten</button></div>`);
  $('frS').onclick=()=>{if(MS.id)return toast('Niet tijdens een missie.',true);SAVEOK=true;save();toast('Opgeslagen in bewaarplek '+SLOT+'.')};
  $('frK').onclick=()=>{S.coins+=o.kassa;S.got+=o.kassa;toast('+'+o.kassa+' munten uit de kassa.');o.kassa=0;hud();FX.sell();openFrituur()};
  $('frC').onclick=()=>{owBoxClose();resume();if(MS.id)return toast('Eerst je missie afwerken.',true);misStart('k1')};
  $('frV').onclick=()=>{owBoxClose();resume();phoneOpen('veh')};$('frL').onclick=()=>{owBoxClose();openStash2();pause()};$('frX').onclick=()=>{owBoxClose();resume()}}

// ---------- Seppe's werkplaats (voertuigen kopen en opfokken)
const VSHOP=[{k:'fiets',p:40,d:'Stil en overal door. Geen benzine, wel kuiten.'},{k:'brommer',p:250,d:'Snel optrekken, valt om bij een botsing.'},{k:'car',p:450,d:'Een oude Kempense gezinswagen. Ruikt naar hond.'},{k:'van',p:650,d:'Traag, maar er past een hele frituur in.'},{k:'tractor',p:900,d:'Rijdt door velden en duwt alles opzij.'},{k:'sport',p:1800,d:'Snel. Te snel voor de Kempen.'}];
function openSeppe(){pause();const o=S.ow;const rows=VSHOP.map(v=>{const own=o.owned[v.k],lv=o.vup[v.k]||0,up=[150,300,600][lv];return `<div class="item"><b>${VK[v.k].n}</b>${esc(v.d)}<br>${own?`Motor: ${'★'.repeat(lv)}${'☆'.repeat(3-lv)}<br><button class="btn" data-u="${v.k}" ${lv>=3?'disabled':''} style="margin-top:6px">${lv>=3?'Maximum':'Opfokken: '+up}</button>`:`<button class="btn" data-b="${v.k}" style="margin-top:6px">Kopen: ${v.p}</button>`}</div>`}).join('');
  owBox(`<h2>SEPPE'S WERKPLAATS</h2><p class="muted">"Ik maak alles sneller. Behalve mezelf." (Seppe)</p><div class="grid">${rows}</div><div class="col"><button class="btn ghost" id="seX">Sluiten</button></div>`);
  $('owBoxC').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const v=VSHOP.find(x=>x.k===b.dataset.b);if(S.coins<v.p)return toast('Niet genoeg munten.',true);S.coins-=v.p;o.owned[v.k]=1;hud();FX.buy();toast(VK[v.k].n+' gekocht! Roep hem op met je telefoon.');save();openSeppe()});
  $('owBoxC').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,lv=o.vup[k]||0,p=[150,300,600][lv];if(S.coins<p)return toast('Niet genoeg munten.',true);S.coins-=p;o.vup[k]=lv+1;hud();FX.tool();save();openSeppe()});$('seX').onclick=()=>{owBoxClose();resume()}}
let MYV=null;
function callVehicle(k){if(MS.id&&!MIS[MS.id].side&&MS.noCall)return toast('Niet nu.',true);if(P.car)return toast('Stap eerst uit.',true);if(MYV&&MYV!==P.car)removeVeh(MYV);const q=roadSpot(4,14);MYV=spawnVeh(k,q,P.a,{owned:1,keep:1});MYV.owned=1;S.ow.ride=k;toast(VK[k].n+' staat klaar.');save()}

// ---------- panden te koop
const PROPS=[{id:'garbox',n:'Garagebox Pas',p:400,inc:30,at:'seppe'},{id:'kot',n:'Studentenkot Kollegestraat',p:900,inc:70,at:'kollege'},{id:'nacht',n:'Nachtwinkel Stationsstraat',p:1600,inc:120,at:'snack'},{id:'cafe',n:'Café "De Zwarte Wilg" op de Markt',p:3000,inc:220,at:'gunther'},{id:'hoeve',n:'Hoeve aan de Molseweg',p:2400,inc:160,at:'boer'},{id:'loods',n:'Loods bij de fly-over',p:4000,inc:300,at:'werf'}];
const PROPM={};
function propMarks(){for(const p of PROPS){if(PROPM[p.id])unmark(PROPM[p.id]);const own=S.ow.props[p.id];const q=L(p.at),s=freeNear(q.x+6,q.z+4);p.x=s.x;p.z=s.z;PROPM[p.id]=mark(s,own?'#8ee05a':'#4ad8ff',own?'✓':'€',{h:5,r:1.1,lbl:p.n})}}
function openProp(p){pause();const own=S.ow.props[p.id];owBox(`<h2>${esc(p.n.toUpperCase())}</h2><p>${own?'Van jou. Brengt elke dag '+p.inc+' munten op (kassa in Frituur Moeke).':'Te koop voor '+fmtMoney(p.p)+' munten. Brengt elke dag '+p.inc+' munten op.'}</p><div class="col">${own?'':`<button class="btn" id="ppB">Kopen</button>`}<button class="btn ghost" id="ppX">Sluiten</button></div>`);
  if(!own)$('ppB').onclick=()=>{if(S.coins<p.p)return toast('Niet genoeg munten.',true);S.coins-=p.p;S.ow.props[p.id]=1;hud();FX.level();owGram('Robke','Nieuw pand: '+p.n+'. Ik ben nu officieel huisbaas. Mama is trots (denk ik).');toast('Gekocht! Dagelijkse opbrengst: '+p.inc);propMarks();save();owBoxClose();resume()};$('ppX').onclick=()=>{owBoxClose();resume()}}

// ---------- kermis op de Markt, woensdagmarkt, bos met bunker
let WHEEL=null,STALLS=null;
function buildKermis(){const mk=LOC.gunther;const c=freeNear(mk.x+10,mk.z-12,0);const g=new THREE.Group();g.position.set(c.x,0,c.z);scene.add(g);
  const leg=MAT('#d0d0d8');for(const s of [-1,1]){const l1=B3(.3,12,.3,leg,s*1.2,6,0,g);l1.rotation.z=s*.12}
  const wheel=new THREE.Group();wheel.position.set(0,11,0);g.add(wheel);const ring=new THREE.Mesh(new THREE.TorusGeometry(9,.18,6,40),new THREE.MeshBasicMaterial({color:'#ffcf3f'}));wheel.add(ring);
  for(let i=0;i<10;i++){const a=i/10*6.283;const sp=B3(.12,9,.12,'#e8e8f0',Math.cos(a)*4.5,Math.sin(a)*4.5,0,wheel);sp.rotation.z=a+Math.PI/2;const gon=B3(1.4,1.2,1.2,['#e05aa0','#2ee6ff','#8ee05a','#ff8a3a','#7a5cff'][i%5],Math.cos(a)*9,Math.sin(a)*9-.9,0,wheel);gon.userData.a=a}
  WHEEL=wheel;addSolid(c.x,c.z,4,3);
  const st=[['EENDJES VISSEN','#2ee6ff','eend'],['SCHIETKRAAM','#ff4a5e','schiet'],['KOP VAN JUT','#ffcf3f','jut']];STALLS=[];
  st.forEach(([n,col,game],i)=>{const p=freeNear(c.x-16+i*8,c.z+14);const s=new THREE.Group();s.position.set(p.x,0,p.z);scene.add(s);B3(4,2.6,2.4,'#f4eefa',0,1.3,-.6,s);B3(4.4,.5,3,col,0,2.85,-.4,s);const sg=sign(n,col);sg.position.set(0,4.1,0);sg.scale.set(5,1.75,1);s.add(sg);addSolid(p.x,p.z-.6,4,2.4);STALLS.push({x:p.x,z:p.z+1.4,n,game})});
  const bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.14,6,4),new THREE.MeshBasicMaterial(),40);const bc=new THREE.Color();for(let i=0;i<40;i++){dmy.position.set(c.x-20+i,4.2+Math.sin(i*.6)*.4,c.z+9);dmy.rotation.set(0,0,0);dmy.scale.setScalar(1);dmy.updateMatrix();bulbs.setMatrixAt(i,dmy.matrix);bulbs.setColorAt(i,bc.set(['#ffcf3f','#ff4a5e','#2ee6ff','#8ee05a'][i%4]))}scene.add(bulbs);
  // woensdagmarkt
  const m=new THREE.Group();scene.add(m);for(let i=0;i<6;i++){const p=freeNear(mk.x-20+i*6,mk.z-4);B3(3.6,.1,2.4,['#c83a2a','#2a8a3a','#2a5ad0'][i%3],p.x,2.4,p.z,m);B3(3,.9,1.6,'#a07a4a',p.x,.45,p.z,m)}m.visible=false;STALLS.mkt=m}
let FOREST=null;
function buildForest(){const pts=[];const rr=rng32(9);for(let i=0;i<900&&pts.length<420;i++){const x=1060+rr()*200,z=-372+rr()*150;if(!inW(x,z,6)||blocked(x,z,1.2)||wet(x,z,1)||gy(x,z)>0)continue;let road=false;const Lg=SEGG.get(Math.floor(x/20)+','+Math.floor(z/20));if(Lg)for(const sg of Lg)if(segD(sg,x,z)<sg.sw+2){road=true;break}if(!road)pts.push([x,z,.8+rr()*.7])}
  const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.25,3,6),MAT('#4a3628'),pts.length),cn=new THREE.InstancedMesh(new THREE.ConeGeometry(1.6,5,7),MAT('#1f4a2a'),pts.length),cn2=new THREE.InstancedMesh(new THREE.ConeGeometry(1.2,3.4,7),MAT('#2a5a32'),pts.length);
  pts.forEach(([x,z,s],i)=>{dmy.rotation.set(0,0,0);dmy.scale.set(s,s,s);dmy.position.set(x,1.5*s,z);dmy.updateMatrix();tr.setMatrixAt(i,dmy.matrix);dmy.position.set(x,4.6*s,z);dmy.updateMatrix();cn.setMatrixAt(i,dmy.matrix);dmy.position.set(x,6.6*s,z);dmy.updateMatrix();cn2.setMatrixAt(i,dmy.matrix);TREES.push([x,z])});scene.add(tr,cn,cn2);FOREST=pts;
  const b=LOC.bunker;B3(5,2.4,4,'#8a8a84',b.x,1.2,b.z-3);B3(1.4,1.8,.2,'#3a3a3a',b.x,.9,b.z-.95);addSolid(b.x,b.z-3,5,4)}

// ---------- verzamelobjecten, klokslagen, geheime plekken
const COLL={fv:[],gr:[],bv:[]};let COLLM=null;
function buildCollect(){withSeed(4242,()=>{for(let i=0;i<40;i++)COLL.fv.push(roadSpot(0,1e9));for(let i=0;i<20;i++)COLL.bv.push(roadSpot(20,260,LOC.markt));
    for(let i=0;i<25;i++){for(let t=0;t<40;t++){const s=segs[Math.floor(Math.random()*segs.length)];if(!s.c)continue;const f=Math.random(),sd=Math.random()<.5?1:-1,nx=-(s.z2-s.z1)/s.len*sd,nz=(s.x2-s.x1)/s.len*sd;const bx=s.x1+(s.x2-s.x1)*f,bz=s.z1+(s.z2-s.z1)*f;
      let w=null;for(let o=SWE(s.w);o<SWE(s.w)+4;o+=.4){if(blocked(bx+nx*o,bz+nz*o,.05)){w={x:bx+nx*(o-.7),z:bz+nz*(o-.7),a:Math.atan2(nz,nx)};break}}if(w&&!blocked(w.x,w.z,.3)){COLL.gr.push(w);break}}}});
  COLLM=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.32),new THREE.MeshBasicMaterial({color:'#ffcf3f'}),80);COLLM.frustumCulled=false;scene.add(COLLM)}
const GRAFF={};function grafMesh(w){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.1),new THREE.MeshBasicMaterial({map:BLOKTEX||(BLOKTEX=canvasTex(256,128,c=>{c.font='70px Bungee,Impact,sans-serif';c.textAlign='center';c.lineWidth=10;c.strokeStyle='#141019';c.strokeText('BLOK',128,88);c.fillStyle='#8ee05a';c.fillText('BLOK',128,88);c.fillStyle='#ff4a5e';c.fillRect(30,98,196,8)})),transparent:true}));m.position.set(w.x+Math.cos(w.a)*.65,1.6,w.z+Math.sin(w.a)*.65);m.rotation.y=-w.a-Math.PI/2;m.lookAt(w.x,1.6,w.z);m.rotateY(Math.PI);scene.add(m);return m}
let BLOKTEX=null;
let COLLT=0;const _cc=new THREE.Color();
function collTick(t){if(!COLLM)return;let n=0;const col=S.ow.col;
  const each=(arr,key,c,h,r)=>{arr.forEach((p,i)=>{if(col[key][i])return;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<70&&n<80){dmy.position.set(p.x,h+Math.sin(t*2+i)*.15,p.z);dmy.rotation.set(0,t*2+i,0);dmy.scale.setScalar(key==='bv'?.8:1);dmy.updateMatrix();COLLM.setMatrixAt(n,dmy.matrix);COLLM.setColorAt(n,_cc.set(c));n++}
    if(r&&d<r&&!P.in){col[key][i]=1;collGot(key)}})};
  each(COLL.fv,'fv','#ffcf3f',.8,1.6);each(COLL.bv,'bv','#ff9a3c',.6,1.6);COLLM.count=n;COLLM.instanceMatrix.needsUpdate=true;if(COLLM.instanceColor)COLLM.instanceColor.needsUpdate=true;
  COLL.gr.forEach((w,i)=>{if(col.gr[i]&&!GRAFF[i])GRAFF[i]=grafMesh(w)})}
const COLN={fv:['frietvorkje','frietvorkjes',40],bv:['bierviltje','bierviltjes',20],gr:['graffitiplek','graffitiplekken',25]};
function collGot(key){const c=Object.keys(S.ow.col[key]).length,[a,b,tot]=COLN[key];FX.coin(true);toast(`${c}/${tot} ${b}`);S.coins+=5;hud();
  if(c%10===0||c===tot){const r=c===tot?250:40;S.coins+=r;toast(c===tot?`Alle ${b}! +${r} munten`:`${c} ${b}! +${r} munten`);if(key==='fv'&&c===tot){S.ow.f.gold=1;owMsg('Jolien','Ge hebt alle frietvorkjes?! Kom naar Kleerkast Kempen: ik heb iets in goud voor u.')}}save()}
const CLUES=[{id:'raam',at:'kerk',d:[-6,3],t:'In het glasraam van de kerk: een klok boven golvend water. Eronder: "VII".'},{id:'brug',at:'onderbrug',d:[0,0],t:'Op een oude steen onder de fly-over: een klok en een pijl naar het oosten.'},{id:'menu',room:'keb',t:'Achter het menu van Al Medina hangt een oude tegel: "Waar de Nete buigt, zwijgt het zilver."'},{id:'duif',side:'s1',t:'De duivenring van Jefs kampioen draagt een nummer: 1586. Het jaar dat de klok verdween?'},{id:'krant',main:'m11',t:'Een krant uit 1952 bij Meester Lode: "Graafwerken aan de Nete stilgelegd na vondst van zilveren scherven."'},{id:'mist',at:'boer',d:[30,-20],fog:1,t:'Alleen in de mist zichtbaar: zeven stenen in een rij in het veld, wijzend naar de fly-over.'},{id:'kelder',room:'fri',t:'In de kelder van de frituur: een ingemetselde steen met een klokje. Opa wist het dus ook!'}];
function clueGot(id){if(S.ow.clues[id])return;const c=CLUES.find(x=>x.id===id);S.ow.clues[id]=1;const n=Object.keys(S.ow.clues).length;FX.tool();pause();
  owBox(`<h2>KLOKSLAG ${n}/7</h2><p>${esc(c.t)}</p><p class="muted">${n>=7?'Je hebt alle klokslagen! Iets zegt je dat de finale anders gaat aflopen...':'Meester Lode zal dit graag horen.'}</p><div class="col"><button class="btn" id="clOk">Verder</button></div>`);$('clOk').onclick=()=>{owBoxClose();resume()};
  if(n===7)owMsg('Meester Lode','Zeven klokslagen! Robbe, ge hebt gevonden wat ik mijn hele leven zocht. Hou het geheim tot het juiste moment.');save()}
const SECRETS=[{id:'tuin',at:'tuin',t:'De verborgen kloostertuin achter de kerk. Hier is het stil. Onder een steen: 300 munten.',r:300},{id:'spoor',at:'spoorkamer',t:'Een vergeten dienstkamer onder de spoorweg. Een oude seinlamp en een doos vol munten.',r:200},{id:'bunker',at:'bunker',t:'Een bunker in het Kempens bos. Een kist met een shotgun en kogels.',r:0,fn:()=>{S.weapons.shotgun=(S.weapons.shotgun||0)+16;S.wcur='shotgun';wpnUi()}}];

// ---------- politie: 1 ster blijft zoals voorheen (3 minuten uit de cirkels); vanaf 2 sterren zoekt de politie slim
const POL={seen:{x:0,z:0},hide:0,rbT:0,rb:[],extra:[],heli:null,lastKills:0,carT:0};
function polTick(dt,t){
  const kills=S.st.cops||0;if(kills>POL.lastKills){if(POL.lastKills>0||kills>0){wanted(Math.max(1,2-WANT.stars>0?2-WANT.stars:1))}POL.lastKills=kills}
  if(!WANT.on){if(POL.extra.length||POL.rb.length||POL.heli)polReset();return}
  const st=WANT.stars;MS.tension=Math.max(MS.tension,st>=2?1:0);
  // ziet de politie je?
  let seen=false;for(const c of cops){if(c.mode!=='chase')continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<(OWT.fog>.5?22:40)&&los(c.x,c.z,P.x,P.z)){seen=true;break}}
  for(const c of cars)if(c.police&&c!==P.car&&Math.hypot(c.x-P.x,c.z-P.z)<(OWT.fog>.5?20:34)&&los(c.x,c.z,P.x,P.z))seen=true;
  if(POL.heli&&!POL.heli.fall&&!P.in&&!(BRG&&bh(P.x,P.z)<=0&&Math.hypot(P.x-BRG.cx,P.z-BRG.cz)<14))seen=true;
  if(seen){POL.seen={x:P.x,z:P.z};POL.hide=0}else POL.hide+=dt;
  if(st>=2&&!inCircle()&&POL.hide>18+st*7){WANT.on=false;WANT.stars=0;WANT.out=0;for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0');c.w=null}toast('Je bent ze kwijt. De politie stopt met zoeken.');ST('escapes');polReset();return}
  // politiewagens rijden naar waar je het laatst gezien bent
  POL.carT-=dt;if(st>=1&&POL.carT<=0){POL.carT=2.5;for(const c of cars){if(!c.police||c===P.car||c.rb)continue;c.vmax=13+st;c.ign=1;c.driver=true;c.state='drive';const s=nearNode(c.x,c.z,c.a)||nearNode(c.x,c.z)||polNode(c.x,c.z),tg=(POL.hide<10||Math.hypot(c.x-P.x,c.z-P.z)<120)?{x:P.x,z:P.z}:POL.seen,g=nearNode(tg.x,tg.z)||polNode(tg.x,tg.z);if(c.polG===g&&c.path&&c.pi<c.path.length)continue;const r=s&&g&&astar(s,g);if(r){c.path=lanePts(r);c.pi=0;c.polG=g}
}}
  // politiewagen dichtbij: remmen, stoppen en een agent stapt uit (elke frame gecontroleerd)
  for(const c of cars){if(!c.police||c===P.car)continue;if(c.outT>0){c.outT-=dt;if(c.outT>8){c.speed=0}if(c.outT<=0)c.polG=null;continue}
    const d=Math.hypot(c.x-P.x,c.z-P.z),slow=!P.car||Math.abs(P.car.speed)<6;
    if(d<30&&slow&&!c.rb)c.speed=Math.min(c.speed,Math.max(0,(d-6)*.6));
    const atEnd=c.polG&&(!c.path||c.pi>=c.path.length-1)&&d<60;if((d<22||atEnd)&&slow&&POL.extra.filter(e=>e.mode!=='dead').length<st*2+2){c.outT=12;c.speed=0;const sd=Math.cos(c.a+1.57)*(P.x-c.x)+Math.sin(c.a+1.57)*(P.z-c.z)>0?1.57:-1.57;
      const e=polCop(c.x+Math.cos(c.a+sd)*2.2,c.z+Math.sin(c.a+sd)*2.2,st>=4);setChase(e);toast('Een agent stapt uit!')}}
  // geen agent in de buurt? dan komt er een politiewagen vlak bij je aanrijden (uit het zicht), die stopt en een agent stapt uit
  POL.dispT=(POL.dispT||4)-dt;const near=POL.extra.some(e=>e.mode!=='dead'&&Math.hypot(e.x-P.x,e.z-P.z)<45);
  if(POL.dispT<=0&&!near&&!P.in&&(!P.car||Math.abs(P.car.speed)<6)){POL.dispT=10;const pc=cars.filter(c=>c.police&&c!==P.car&&!c.rb&&!(c.outT>0)).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];
    if(pc&&Math.hypot(pc.x-P.x,pc.z-P.z)>40){let q=null;for(let k=0;k<8&&!q;k++){const t=roadSpot(26,40,{x:P.x,z:P.z});if(t&&!los(t.x,t.z,P.x,P.z))q=t;else if(k===7)q=t}
      if(q){pc.x=pc.rx=q.x;pc.z=pc.rz=q.z;pc.a=Math.atan2(P.z-q.z,P.x-q.x);pc.speed=8;pc.path=[[P.x,P.z]];pc.pi=0;pc.polG=null;pc.disp=1.4}}}
  for(const c of cars)if(c.disp>0){c.disp-=dt;if(c.disp<=0||Math.hypot(c.x-P.x,c.z-P.z)<14){c.disp=0;c.speed=0;c.outT=12;const sd=Math.cos(c.a+1.57)*(P.x-c.x)+Math.sin(c.a+1.57)*(P.z-c.z)>0?1.57:-1.57;const e=polCop(c.x+Math.cos(c.a+sd)*2.2,c.z+Math.sin(c.a+sd)*2.2,st>=4);setChase(e);toast('Een agent stapt uit!')}}
  // extra agenten
  const want=st>=4?3:st>=3?2:st>=2?1:0;if(POL.extra.length<want&&Math.random()<dt*.3){const q=roadSpot(50,90);const e=polCop(q.x,q.z,st>=4);setChase(e)}
  // wegversperring vanaf 3 sterren
  POL.rbT-=dt;if(st>=3&&P.car&&Math.abs(P.car.speed)>7&&POL.rbT<=0){POL.rbT=26;polRoadblock()}
  for(let i=POL.rb.length-1;i>=0;i--){const r=POL.rb[i];r.t-=dt;if(r.t<=0){r.cars.forEach(removeVeh);POL.rb.splice(i,1)}}
  // helikopter bij 5 sterren
  if(POL.heliCD>0)POL.heliCD-=dt;
  if(st>=5&&!POL.heli&&!(POL.heliCD>0)){const g=new THREE.Group();B3(2.4,1.4,4,'#203a78',0,0,0,g);B3(.5,.5,4,'#203a78',0,.2,-3.6,g);B3(1.9,.7,1.2,'#a8c0d8',0,.15,1.6,g);B3(.12,.6,.12,'#222',.8,-.9,.6,g);B3(.12,.6,.12,'#222',-.8,-.9,.6,g);B3(.1,.1,3,'#222',.8,-1.2,0,g);B3(.1,.1,3,'#222',-.8,-1.2,0,g);const rot=B3(9,.08,.3,'#111',0,1,0,g);B3(.3,9,.08,'#111',0,1,0,rot);const sp=new THREE.Mesh(new THREE.ConeGeometry(6,30,20,1,true),new THREE.MeshBasicMaterial({color:'#fff8c0',transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide}));sp.position.y=-15;g.add(sp);scene.add(g);POL.heli={g,rot,sp,x:P.x-60,z:P.z-60,y:26,hp:420,max:420,ang:Math.random()*6,heli:1};toast('Een helikopter! Schiet hem neer of zoek dekking.',true)}
  if(POL.heli){const h=POL.heli;
    if(h.fall){h.vy=(h.vy||0)-9.8*dt;h.y+=h.vy*dt;h.g.rotation.y+=dt*5;h.g.rotation.z=Math.min(.9,h.g.rotation.z+dt*.5);h.rot.rotation.y+=dt*8;if(typeof puff==='function'&&Math.random()<dt*25)puff(h.x,h.y+.5,h.z,['#2a2628','#4a4446','#ff7a2a'],1,.8,.4,1.6,{g:-1,grow:2.4});
      if(h.y<=1.2){scene.remove(h.g);POL.heli=null;POL.heliCD=70;if(typeof owExplode==='function')owExplode(h.x,1,h.z,7,220);return}}
    else{h.ang+=dt*.28;const tx=P.x+Math.cos(h.ang)*17,tz=P.z+Math.sin(h.ang)*17;h.x+=(tx-h.x)*Math.min(1,dt*.6);h.z+=(tz-h.z)*Math.min(1,dt*.6);h.g.rotation.y=Math.PI/2-Math.atan2(P.z-h.z,P.x-h.x);h.g.rotation.x=.12;h.rot.rotation.y+=dt*25;
      h.sp.rotation.x=0;}
    h.g.position.set(h.x,h.y,h.z);if(AC&&Math.random()<dt*6)nz(now(),.06,'lowpass',180,.05,SFX)}}
// dichtste kruispunt zonder afstandsgrens
function polNode(x,z){let b=null,bd=1e9;for(const n of NAV){const d=Math.hypot(n.x-x,n.z-z);if(d<bd){bd=d;b=n}}return b}
function polCop(x,z,swat){spawnCop(0);const e=cops[cops.length-1];const p=freeNear(x,z);e.x=p.x;e.z=p.z;e.w=null;if(swat&&e.g.userData.recolor){e.hp=160;e.g.userData.recolor('Shirt','#1a1a1e');e.g.userData.recolor('Vest','#2a2a2e');e.g.userData.recolor('Hat','#111')}else if(swat){e.hp=160;e.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHexString()==='203a78')o.material=MAT('#1a1a1e')})}POL.extra.push(e);return e}
function polRoadblock(){const c=P.car,ax=P.x+Math.cos(c.a)*75,az=P.z+Math.sin(c.a)*75;let best=null,bd=40;for(const s of segs){if(!s.c)continue;const d=segD(s,ax,az);if(d<bd){bd=d;best=s}}if(!best)return;
  const dx=best.x2-best.x1,dz=best.z2-best.z1,f=Math.max(0,Math.min(1,((ax-best.x1)*dx+(az-best.z1)*dz)/(best.len*best.len))),x=best.x1+dx*f,z=best.z1+dz*f,a=Math.atan2(dz,dx)+Math.PI/2;
  const cs=[-1,1].map(s=>{const v=spawnVeh('police',{x:x+Math.cos(a)*s*2.6,z:z+Math.sin(a)*s*2.6},a);v.rb=1;v.misV=0;return v});POL.rb.push({cars:cs,t:60});toast('Wegversperring verderop!',true)}
function polReset(){for(const e of POL.extra){if(e.mode!=='dead'){scene.remove(e.g);scene.remove(e.rg)}}cops=cops.filter(c=>!POL.extra.includes(c));POL.extra=[];for(const r of POL.rb)r.cars.forEach(removeVeh);POL.rb=[];if(POL.heli){scene.remove(POL.heli.g);POL.heli=null}POL.hide=0;
  for(const c of cars)if(c.police&&!c.rb){c.vmax=0}}

// ---------- telefoon
function phoneOpen(app){pause();$('owPhone').classList.add('on');PHONE.badge=0;$('owPhoneB').textContent='📱';phoneApp(app||'home')}
function phoneClose(){$('owPhone').classList.remove('on');resume()}
$('owPhX').onclick=phoneClose;$('owPhoneB').onclick=()=>{if(busy&&!$('owPhone').classList.contains('on'))return;$('owPhone').classList.contains('on')?phoneClose():phoneOpen()};
function phoneApp(a){const b=$('owPhB'),o=S.ow;$('owPhT').textContent=a==='home'?'GEELFOON · '+hhmm(o.hour):a.toUpperCase();
  const back='<button class="btn ghost" data-app="home" style="margin-top:0;margin-bottom:8px">← Terug</button>';
  if(a==='home'){const apps=[['msg','💬','Berichten','#2a8a3a'],['gram','📸','Geelgram','#e05aa0'],['mis','⭐','Missies','#c8a040'],['map','🗺','Kaart','#2a5ad0'],['veh','🛵','Voertuig','#e65a19'],['taxi','🚕','Taxi','#c8a020'],['col','🍟','Verzameld','#7a3fa0'],['stats','📊','Stats','#3d3050'],['save','💾','Opslaan','#555c6e'],['bass','🔊','Bassment','#111']];
    b.innerHTML=`<div class="apps">${apps.map(([k,i,n,c])=>`<div class="app" data-app="${k}" style="background:${c}"><span>${i}</span>${n}</div>`).join('')}</div><p class="small" style="font:17px var(--vt);color:#c3b6d4;margin-top:12px">Dag ${o.day} · ${DAYN[owDow()]} · ${hhmm(o.hour)}</p>`}
  else if(a==='msg')b.innerHTML=back+(o.msgs.map(m=>`<div class="msg"><b>${esc(m.from)} · dag ${m.d} ${m.h}</b>${esc(m.txt)}</div>`).join('')||'<p>Nog geen berichten.</p>');
  else if(a==='gram')b.innerHTML=back+(o.gram.map(g=>`<div class="post"><b>@${esc(g.who.replace(/\s/g,'').toLowerCase())}</b> ${esc(g.txt)}<small>♥ ${g.likes} · dag ${g.d}</small></div>`).join('')||'<p>Nog niets gepost in Geel.</p>');
  else if(a==='mis'){const list=Object.entries(MIS).filter(([k,m])=>!m.hidden);const main=MAIN.map(k=>[k,MIS[k]]),side=list.filter(([k,m])=>m.side);
    const row=([k,m])=>{const d=o.done[k],av=misAvailable(k);return `<div class="msg" style="${d?'opacity:.6':''}"><b>${m.side?'ZIJMISSIE':m.act===0?'PROLOOG':'AKTE '+m.act} ${d?'· ✓':av?'· beschikbaar':'· nog niet'}</b>${esc(m.t)}${av&&!d?`<br><small>Bij ${esc(typeof m.giver==='string'?LOCN[m.giver]||m.giver:'Al Medina')}</small>`:''}</div>`};
    b.innerHTML=back+`<p style="font:9px var(--px);color:#ffcf3f">HOOFDVERHAAL ${MAIN.filter(k=>o.done[k]).length}/${MAIN.length}</p>`+main.map(row).join('')+`<p style="font:9px var(--px);color:#ffcf3f;margin-top:12px">ZIJMISSIES ${side.filter(([k])=>o.done[k]).length}/${side.length}</p>`+side.map(row).join('')}
  else if(a==='bass'){bassApp(b,back);return}
  else if(a==='map'){phoneClose();bigOpen();return}
  else if(a==='veh'){const ks=Object.keys(o.owned).filter(k=>o.owned[k]);b.innerHTML=back+(ks.length?ks.map(k=>`<button class="btn" data-veh="${k}" style="width:100%;margin-bottom:8px">${VK[k].n} oproepen${o.vup[k]?' ('+'★'.repeat(o.vup[k])+')':''}</button>`).join(''):'<p>Je hebt nog geen voertuigen. Koop er een bij Seppe\'s werkplaats.</p>')}
  else if(a==='taxi'){const dst=['frituur','markt','station','kerk','kleren','seppe','flyover','bos'];b.innerHTML=back+`<p style="font:18px var(--vt)">Taxi Lowie brengt u overal voor 15 munten. "Gordel aan, of ook niet."</p>`+dst.map(k=>`<button class="btn" data-taxi="${k}" style="width:100%;margin-bottom:8px">${esc(LOCN[k])}</button>`).join('')}
  else if(a==='col'){const c=o.col,n=k=>Object.keys(c[k]).length;b.innerHTML=back+`<div class="msg"><b>FRIETVORKJES</b>${n('fv')}/40</div><div class="msg"><b>BIERVILTJES</b>${n('bv')}/20</div><div class="msg"><b>GRAFFITI "BLOK"</b>${n('gr')}/25</div><div class="msg"><b>KLOKSLAGEN</b>${Object.keys(o.clues).length}/7</div><div class="msg"><b>GEHEIME PLEKKEN</b>${SECRETS.filter(s=>o.f['sec_'+s.id]).length}/${SECRETS.length}</div><div class="msg"><b>PANDEN</b>${Object.keys(o.props).length}/${PROPS.length}</div>`}
  else if(a==='stats'){const w=o.wijk,zs=Object.keys(ZONES);b.innerHTML=back+`<div class="msg"><b>SPEELTIJD</b>${Math.floor(o.playT/60)} min</div><div class="msg"><b>VERHAAL</b>${MAIN.filter(k=>o.done[k]).length}/${MAIN.length} hoofdmissies</div><div class="msg"><b>WIJKRESPECT</b>${zs.map(z=>`${ZONES[z].n}: ${w[z]||0}`).join('<br>')}</div><div class="msg"><b>MUNTEN</b>${fmtMoney(S.coins)} · ${S.sold||0} g verkocht</div>`}
  else if(a==='save'){const ok=!MS.id&&!WANT.on;b.innerHTML=back+`<p style="font:19px var(--vt)">${ok?'Opslaan in bewaarplek '+SLOT+'.':'Opslaan kan niet tijdens een missie of als de politie je zoekt.'}</p><button class="btn" id="phS" ${ok?'':'disabled'} style="width:100%">Opslaan</button>`;if(ok)$('phS').onclick=()=>{save();toast('Opgeslagen.');phoneClose()}}
  b.querySelectorAll('[data-app]').forEach(x=>x.onclick=()=>phoneApp(x.dataset.app));
  b.querySelectorAll('[data-veh]').forEach(x=>x.onclick=()=>{phoneClose();callVehicle(x.dataset.veh)});
  b.querySelectorAll('[data-taxi]').forEach(x=>x.onclick=()=>{if(MS.id||WANT.on)return toast('Taxi Lowie rijdt niet met gezochte mensen of tijdens missies.',true);if(S.coins<15)return toast('15 munten nodig.',true);S.coins-=15;hud();phoneClose();fade(()=>{if(P.car)leaveCar(true);const q=freeNear(L(x.dataset.taxi).x,L(x.dataset.taxi).z,2);P.x=q.x;P.z=q.z;S.ow.hour+=.3;toast('Taxi Lowie: "Da\'s dan 15. Fooi mag ook."')})})}

// ---------- radio in de auto (fictieve zenders, rechtenvrije muziek, grappige reclames)
// alleen Bassment of uit
const RADIO=[{id:'bassment',n:'Bassment',cat:'bassment'},{id:'uit',n:'Radio uit',cat:null}];
let RI=0,ADT=60;
const ADS=['Kempense Zandtaart Deluxe: nu met nóg meer zand. Zandtaart. Ge proeft de Kempen.','Garage De Natte Spons: wij wassen uw auto, uw hond en desnoods uw schoonmoeder.','Verloren? Taxi Lowie vindt u. Meestal.','Brouwerij De Zwarte Wilg presenteert: Wilgenbloed. Drink met verstand, of met uw schoonbroer.','Kleerkast Kempen: kleren die passen. Bij uw fiets.','Frituur Moeke: frieten zoals vroeger. Want vroeger was alles beter, behalve de tandarts.','Kempenrijk Vastgoed: wij bouwen de toekomst. Uw huis staat toevallig in de weg.','Weerbericht: in de Kempen is het nat, behalve als het droog is. Daarna mist.'];
function radioCat(){return RADIO[RI].cat}
$('owRadio').onclick=()=>{RI=(RI+1)%RADIO.length;$('owRadio').textContent='📻 '+RADIO[RI].n.toUpperCase();toast(RADIO[RI].n)};
function radioTick(dt){if(!P.car||vkOf(P.car).two||!AC||!radioCat()||radioCat()==='bassment')return;ADT-=dt;if(ADT<=0){ADT=rnd(110,170);const ad=pick(ADS);if(MP.g)MP.g.gain.setTargetAtTime(.18,AC.currentTime,.3);nowBar(null);const el=$('nowP');el.innerHTML=`<b>📻 RECLAME</b><span>${esc(ad)}</span>`;el.classList.add('on');if(OWS.vox)speak('Omroeper',ad);setTimeout(()=>{if(MP.g)MP.g.gain.setTargetAtTime(1,AC.currentTime,.6);el.classList.remove('on')},9000)}}

// ---------- spannende muziek bij achtervolgingen (live opgewekt, zwelt aan en weer af)
const TENS={v:0,next:0,step:0};
function tensionTick(dt){if(!AC)return;const want=busy||P.in?0:Math.min(1,MS.tension*.6+(WANT.on?.25+WANT.stars*.15:0));TENS.v+=(want-TENS.v)*Math.min(1,dt*.6);if(TENS.v<.03)return;
  const t=AC.currentTime;if(TENS.next<t)TENS.next=t+.05;const bpm=118+WANT.stars*6,sx=60/bpm/4;
  while(TENS.next<t+.2){const s=TENS.step%16,v=TENS.v;if(s%4===0)tone(TENS.next,55,.18,'sine',.32*v,MUS,.002,38);if(s%8===4)nz(TENS.next,.12,'bandpass',1800,.16*v,MUS,1.2);if(s%2===1&&v>.4)nz(TENS.next,.03,'highpass',8000,.05*v,MUS);
    const bass=[41,41,44,41,39,39,36,39][Math.floor(TENS.step/4)%8];if(s%2===0)tone(TENS.next,mtf(bass),sx*1.6,'sawtooth',.05*v,MUS,.005);if(v>.6&&s===0&&Math.floor(TENS.step/16)%2)tone(TENS.next,mtf(bass+24),sx*6,'square',.03*v,MUS);TENS.next+=sx;TENS.step++}}

// ---------- willekeurige gebeurtenissen
const EV={cur:null,t:90};
const EVENTS=[
 {id:'koe',n:'Een koe op de weg',f(p){const g=new THREE.Group();B3(1,1.1,2,'#f4f4f4',0,1.1,0,g);B3(.6,.6,.6,'#f4f4f4',0,1.5,1.2,g);for(const [x,z] of [[.35,.7],[-.35,.7],[.35,-.7],[-.35,-.7]])B3(.2,.8,.2,'#3a2a20',x,.4,z,g);B3(.9,.6,.9,'#1a1a1a',.15,1.3,-.2,g);scene.add(g);g.position.set(p.x,0,p.z);
   const e={g,x:p.x,z:p.z,label:'Koe wegduwen',fn(){const gr=M.green[0];toast('Duw de koe naar het gras: blijf er dicht bij.');e.push=true}};e.tick=dt=>{if(e.push&&Math.hypot(P.x-e.x,P.z-e.z)<4){const a=Math.atan2(e.z-P.z,e.x-P.x);e.x+=Math.cos(a)*dt*2.2;e.z+=Math.sin(a)*dt*2.2;g.position.set(e.x,gy(e.x,e.z),e.z);g.rotation.y=Math.PI/2-a;if(onGrass(e.x,e.z)){evEnd(true,'De koe staat weer in de wei. De boer zwaait. +20 munten',20);owGram('BoerStaf','Bedankt aan die gast in de hoodie die mijn Clementine terugbracht 🐄')}}};return e}},
 {id:'toerist',n:'Een verdwaalde toerist',f(p){const g=human({shirt:'#f0e0a0',skin:'#f2d2bc',type:'old'});const e={g,x:p.x,z:p.z,label:'Praat met de toerist',fn(){ask('Toerist','Excusez-moi, monsieur... la Grand-Place de Geel, c\'est où?',[{t:'"Rechtdoor, dan links. De Markt, madame."'},{t:'"Euh... Brussel is die kant op."'}],i=>{evEnd(true,i?'Ze vertrekt richting Brussel. Ach, ook een mooie stad.':'Ze bedankt je met een doos pralines. +15 munten, +2 respect',i?0:15);if(!i)S.rep+=2})}};return e}},
 {id:'fietser',n:'Een gevallen fietser',f(p){const g=human({shirt:pick(CIVC),skin:pick(SKIN)});g.rotation.z=Math.PI/2;const bk=bikeMesh();bk.position.set(p.x+1,0,p.z);bk.rotation.z=1.4;const e={g,x:p.x,z:p.z,lie:1,extra:[bk],label:'Help de fietser',fn(){say([['Fietser','Au... die put was er gisteren nog niet. Merci, jong. Hier, voor de moeite.']],()=>evEnd(true,'+10 munten, +3 respect',10));S.rep+=3}};return e}},
 {id:'portefeuille',n:'Een verloren portefeuille',f(p){const m=new THREE.Mesh(new THREE.BoxGeometry(.4,.1,.3),MAT('#5a3a22'));m.position.set(p.x,.2,p.z);scene.add(m);const e={g:m,x:p.x,z:p.z,raw:1,label:'Portefeuille oprapen',fn(){ask('Robke','Er zit 80 munten in, en een identiteitskaart van een zekere Gilberte (82).',[{t:'Terugbrengen naar Gilberte'},{t:'Houden',red:1}],i=>{if(i){S.coins+=80;heat=Math.max(heat,10);evEnd(true,'+80 munten. Je geweten zegt niks. Of toch een beetje.',0);owGram('Gilberte82','Mijn portefeuille is weg. Als ge hem vindt: ik heb een rollator en een lange adem.')}else{S.rep+=6;evEnd(true,'Gilberte geeft je een zelfgebreide sjaal en 20 munten. +6 respect',20);owGram('Gilberte82','Er zijn nog brave jongens in Geel ❤️ #eerlijk')}})}};return e}},
 {id:'muzikant',n:'Een straatmuzikant',f(p){const g=human({shirt:'#7a5cff',skin:pick(SKIN),cap:1,capCol:'#c83a2a'});const e={g,x:p.x,z:p.z,label:'Fooi geven (5 munten)',fn(){if(S.coins<5)return toast('Je bent blut.',true);S.coins-=5;hud();if(AC){const t0=now();[0,4,7,12,7,4,0].forEach((n,i)=>tone(t0+i*.18,mtf(64+n),.25,'triangle',.08,SFX))}evEnd(true,'Hij speelt een Kempens liedje speciaal voor jou. +4 respect',0);S.rep+=4}};return e}},
 {id:'brand',n:'Een frituurpan in brand',f(p){const fire=new THREE.Mesh(new THREE.ConeGeometry(.8,2,8),new THREE.MeshBasicMaterial({color:'#ff7a2a',transparent:true,opacity:.8}));fire.position.set(p.x,1,p.z);scene.add(fire);const e={g:fire,x:p.x,z:p.z,raw:1,t:35,label:'Blussen met een natte handdoek',fn(){evEnd(true,'Brand geblust! De uitbater geeft je een levenslange korting op bicky\'s. +25 munten',25);owGram('SnackbarPol','Held van de dag blust onze friteuse. Bicky\'s voor het leven! 🍔🔥')}};e.tick=dt=>{fire.scale.y=1+Math.sin(performance.now()/90)*.2;e.t-=dt;if(e.t<=0)evEnd(false,'Te laat... de brandweer was er eerst.')};return e}},
 {id:'stoet',n:'Een trouwstoet',f(p){const cs=[];for(let i=0;i<3;i++){const q=roadSpot(20,60);const c=spawnVeh('car',q,0,{col:i?'#f4f4f4':'#e05aa0'});c.driver=true;c.state='drive';c.stolen=true;c.misV=0;cs.push(c)}const e={x:p.x,z:p.z,cars:cs,t:30,nolabel:1};e.tick=dt=>{e.t-=dt;if(AC&&Math.random()<dt*1.5)tone(now(),rnd(300,420),.25,'square',.05,SFX);if(e.t<=0){cs.forEach(removeVeh);evEnd(true,'',0,true)}};toast('🎉 Een trouwstoet toetert door de straat!');owGram('JolienEnKevin','Getrouwd!!! Toeteren tot we hees zijn 💍🚗');return e}},
 {id:'mistwijf',n:'Het Mistwijf',fog:1,f(p){const g=human({shirt:'#c8c8d0',skin:'#e8e8f0',type:'old'});g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.5}});const e={g,x:p.x,z:p.z,label:'Praat met de vrouw in de mist',fn(){say([['Mistwijf','Ge zoekt de klok, jongen. Ze zingt als de mist het dikst is. Ga naar het veld bij de hoeve van Staf.'],['Robke','Euh... wie zijt gij?'],['Mistwijf','...']],()=>{evEnd(true,'Ze is verdwenen. Brrr.',0);S.ow.f.mistHint=1})}};return e}},
];
function evTick(dt){if(MS.id||busy||P.in){return}if(EV.cur){const e=EV.cur;if(e.tick)e.tick(dt);if(e.g&&!e.raw){place(e.g,e.x,e.z,e.a||0);if(e.lie){e.g.position.y=.35}else animH(e.g,performance.now()/1000,false)}if(Math.hypot(e.x-P.x,e.z-P.z)>180)evEnd(false,'');return}
  EV.t-=dt;if(EV.t>0)return;EV.t=rnd(70,150);const list=EVENTS.filter(e=>!e.fog||OWT.fog>.5);const ev=pick(list);const p=roadSpot(30,70);EV.cur=ev.f(p);EV.cur.def=ev;if(EV.cur.g&&!EV.cur.raw)scene.add(EV.cur.g);if(!EV.cur.nolabel)toast('❗ '+ev.n+' in de buurt.');EV.mk=mark(p,'#ff8a3a','!',{h:6,r:1})}
function evEnd(ok,msg,coins=0,silent){const e=EV.cur;if(!e)return;if(e.g)scene.remove(e.g);(e.extra||[]).forEach(o=>scene.remove(o));unmark(EV.mk);EV.mk=null;EV.cur=null;if(coins){S.coins+=coins;S.got+=coins;hud()}if(msg)toast(msg,!ok);if(ok&&!silent)addXp(6);save()}

// ---------- A-knop: wat is er in de buurt?
function owNear(chk,inside){
  if(!inside&&ELEK&&!P.car&&Math.hypot(ELEK.x-P.x,ELEK.z-P.z)<2.8)return {k:'ow',e:{label:'Elektro Kempen binnengaan',fn:openElek}};
  if(ACTH&&Math.hypot(ACTH.x-P.x,ACTH.z-P.z)<3.2&&!P.car)return {k:'ow',e:{label:ACTH.label,fn:ACTH.fn}};
  if(inside){if(P.in==='keb'&&!S.ow.clues.menu&&S.ow.done.m3){const R=ROOMS.keb;chk('ow',{label:'Achter het menu kijken',fn:()=>clueGot('menu')},R.ox+1.2,R.oz-4.3,2.6)}
    if(P.in==='fri'){const R=ROOMS.fri;chk('ow',{label:'Naar de kelder',fn:openKelder},R.ox+6.4,R.oz-1.5,2.4)}
    if(P.in==='fri'||P.in==='kle'){const gv=P.in==='fri'?'frituur':'kleren',R=ROOMS[P.in];for(const g of GIVERS)if(MIS[g.id].giver===gv)chk('ow',{label:'Missie: '+MIS[g.id].t,fn:()=>misIntro(g.id)},P.x,P.z,1)}
    if(P.in==='fri'){const R=ROOMS.fri;chk('ow',{label:'Kassa en opslaan',fn:openFrituur},R.ox+5.6,R.oz+3.4,2)}return null}
  if(P.car)return null;
  for(const g of GIVERS)chk('ow',{label:(MIS[g.id].side?'Zijmissie: ':'Missie: ')+MIS[g.id].t,fn:()=>misIntro(g.id)},g.x,g.z,3);
  if(EV.cur&&!EV.cur.nolabel)chk('ow',{label:EV.cur.label,fn:EV.cur.fn},EV.cur.x,EV.cur.z,3);
  chk('ow',{label:'Seppe\'s werkplaats',fn:openSeppe},SEPPE.x,SEPPE.z,3.2);
  for(const p of PROPS)if(p.x)chk('ow',{label:(S.ow.props[p.id]?'':'Te koop: ')+p.n,fn:()=>openProp(p)},p.x,p.z,2.6);
  if(STALLS)for(const s of STALLS)chk('ow',{label:s.n+' (5 munten)',fn:()=>kermisPlay(s)},s.x,s.z,2.6);
  COLL.gr.forEach((w,i)=>{if(!S.ow.col.gr[i])chk('ow',{label:'Graffiti spuiten: BLOK',fn:()=>{S.ow.col.gr[i]=1;if(AC)nz(now(),.8,'highpass',3000,.15,SFX,.5);collGot('gr')}},w.x,w.z,2.4)});
  for(const c of CLUES)if(c.at&&!S.ow.clues[c.id]&&(c.id!=='mist'||OWT.fog>.5||S.ow.f.mistHint&&OWT.fog>.3)&&(c.id!=='raam'||S.ow.done.m3)&&(c.id!=='brug'||S.ow.done.m4)){const q=L(c.at),x=q.x+(c.d?c.d[0]:0),z=q.z+(c.d?c.d[1]:0);chk('ow',{label:'Iets vreemds bekijken',fn:()=>clueGot(c.id)},x,z,2.6)}
  for(const s of SECRETS)if(!S.ow.f['sec_'+s.id]){const q=L(s.at);chk('ow',{label:'Iets verborgens',fn:()=>{S.ow.f['sec_'+s.id]=1;if(s.r){S.coins+=s.r;hud()}if(s.fn)s.fn();FX.tool();pause();owBox(`<h2>GEHEIME PLEK</h2><p>${esc(s.t)}</p><div class="col"><button class="btn" id="seOk">Top</button></div>`);$('seOk').onclick=()=>{owBoxClose();resume()};save()}},q.x,q.z,2.2)}
  if(BENCH)chk('ow',{label:'Even op het bankje zitten',fn:benchSit},BENCH.x,BENCH.z,2.2);
  return null}
let BENCH=null,GNOME=null;
function benchSit(){S.ow.bench++;fade(()=>{S.ow.hour+=.5;P.hp=100});const n=S.ow.bench;toast(n<10?pick(['Je zit. Geel zit mee.','Een duif kijkt je aan. Jij kijkt terug.','Rust. Eindelijk.','Een oud vrouwtje zegt: "Schoon weer, he." Het regent.']):'');if(n===10&&!GNOME){GNOME=new THREE.Group();B3(.4,.6,.35,'#2a5ad0',0,.3,0,GNOME);const hat=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,8),MAT('#c83a2a'));hat.position.y=.95;GNOME.add(hat);B3(.3,.3,.3,'#f0c8a8',0,.7,0,GNOME);B3(.32,.2,.1,'#f4f4f4',0,.55,.15,GNOME);scene.add(GNOME);toast('Er staat ineens een kabouter naast je. Hij volgt je nu overal. Waarom? Niemand weet het.');owGram('Robke','Ik heb een kabouter. Of hij heeft mij. #geel #kabouter');save()}}
let GIVERS=[];const SEPPE={x:0,z:0};
function giverMarks(){for(const g of GIVERS)unmark(g.m);GIVERS=[];if(MS.id)return;const show=k=>{const m=MIS[k],q=typeof m.giver==='function'?m.giver():L(m.giver);const s=freeNear(q.x,q.z);GIVERS.push({id:k,x:s.x,z:s.z,m:mark(s,m.side?'#8ee05a':'#ffcf3f',m.side?'Z':m.icon||'M',{big:!m.side})})};
  const nx=MAIN.find(k=>!S.ow.done[k]);if(nx&&misAvailable(nx))show(nx);for(const k in MIS)if(MIS[k].side&&!MIS[k].rep&&misAvailable(k))show(k)}
function misIntro(id){const m=MIS[id];pause();owBox(`<h2>${esc(m.t.toUpperCase())}</h2><p class="muted">${m.side?'Zijmissie':m.act===0?'Proloog':'Hoofdmissie · Akte '+m.act}${m.kind?' · '+m.kind:''}</p><p>${esc(m.desc)}</p><div class="col"><button class="btn" id="miS">Starten</button><button class="btn ghost" id="miL">Later</button></div>`);
  $('miS').onclick=()=>{owBoxClose();resume();for(const g of GIVERS)unmark(g.m);GIVERS=[];misStart(id)};$('miL').onclick=()=>{owBoxClose();resume()}}

// ---------- spelcontroller (Xbox/PlayStation) en extra toetsen
const PAD={prev:[],on:false};
function padTick(){const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g):null;if(!gp)return;PAD.on=true;const b=i=>gp.buttons[i]&&gp.buttons[i].pressed,pr=i=>b(i)&&!PAD.prev[i];
  const ax=gp.axes[0]||0,ay=gp.axes[1]||0,m=Math.hypot(ax,ay);if(jid===null&&!inp.k){if(m>.18){inp.x=ax;inp.y=ay;inp.pad=1}else if(inp.pad){inp.x=inp.y=0;inp.pad=0}}
  if(P.car&&jid===null){const thr=(gp.buttons[7]?.value||0)-(gp.buttons[6]?.value||0);if(Math.abs(thr)>.1){inp.y=-thr;inp.x=Math.abs(ax)>.15?ax:0;inp.pad=1}}
  padTick2(gp,b,pr);
  if(pr(9)&&!$('owPhone').classList.contains('on')&&$('owBox').classList.contains('on')){const bb=[...$('owBoxC').querySelectorAll('button')].find(e=>/verder spelen/i.test(e.textContent));if(bb)bb.click()}
  else if(pr(9)){if($('owPhone').classList.contains('on'))phoneClose();else if(!TITLE.on)pauseMenu()}
  PAD.prev=gp.buttons.map(x=>x.pressed)}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='escape'||k==='p'){if($('owPhone').classList.contains('on'))phoneClose();else if(!TITLE.on&&!$('owBox').classList.contains('on'))pauseMenu()}else if(!busy&&k==='m')bigOpen();else if(!busy&&k==='t')phoneOpen();else if(!busy&&k==='g'&&(P.car||owEar()))$('owRadio').click()});
