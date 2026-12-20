// ================= OPEN WERELD 4: menu's, minigames, opstarten en de koppelingen met het basisspel
// ---------- titelscherm en bewaarplekken
const TITLE={on:false};
function slotInfo(n){try{const s=JSON.parse(localStorage.getItem('geelow_s'+n)||'null');if(!s||!s.ow)return null;const d=Object.keys(s.ow.done||{}).filter(k=>/^m\d/.test(k)).length;return{day:s.ow.day,main:d,coins:s.coins,min:Math.floor((s.ow.playT||0)/60),end:s.ow.ending}}catch(e){return null}}
function loadSlot(n){SLOT=n;try{localStorage.setItem('geelow_cur',n)}catch(e){}for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(JSON.stringify(S0)));let sv=null;try{sv=JSON.parse(localStorage.getItem('geelow_s'+n)||'null')}catch(e){}
  if(sv){Object.assign(S,sv);S.up={walk:0,stam:0,car:0,...(sv.up||{})};S.st=S.st||{};S.wtier=S.wtier||{};S.trust=S.trust||{}}S.tut=99;owState();return !!sv}
function owMenu(){TITLE.on=true;busy=true;$('owTitle').classList.add('on');document.body.classList.add('owT');titleMain()}
function titleMain(){const el=$('owTitle'),cur=slotInfo(SLOT);
  el.innerHTML=`<div><h1>DE ZILVEREN KLOK</h1><small>Een verhaal uit Geel · alle personages en bedrijven zijn verzonnen</small></div>
  <div class="col">${cur?`<button class="btn" id="tiC">Verder spelen<br><small style="color:#141019">Plek ${SLOT} · dag ${cur.day} · ${cur.main}/17 verhaal</small></button>`:''}<button class="btn ${cur?'ghost':''}" id="tiN">Nieuw spel</button><button class="btn ghost" id="tiL">Bewaarplekken</button><button class="btn ghost" id="tiS">Instellingen</button><button class="btn ghost" id="tiH">Hoe speel je?</button><button class="btn ghost" id="tiK">Credits</button></div>
  <small>Werkt met aanraken, toetsenbord of een spelcontroller.</small>`;
  if(cur)$('tiC').onclick=()=>{audio();loadSlot(SLOT);titleGo(false)};
  $('tiN').onclick=()=>{audio();titleSlots(true)};$('tiL').onclick=()=>titleSlots(false);$('tiS').onclick=()=>settingsBox(titleMain);$('tiH').onclick=()=>helpBox(titleMain);$('tiK').onclick=()=>{$('owTitle').classList.remove('on');credits(null,()=>{$('owTitle').classList.add('on');titleMain()})}}
function titleSlots(nw){const el=$('owTitle');el.innerHTML=`<div><h1>${nw?'NIEUW SPEL':'BEWAARPLEKKEN'}</h1><small>${nw?'Kies een plek. Wat er al op staat wordt overschreven.':'Kies een plek om verder te spelen.'}</small></div><div class="col">${[1,2,3].map(n=>{const i=slotInfo(n);return `<button class="btn ${i?'':'ghost'}" data-sl="${n}">Plek ${n}: ${i?`dag ${i.day}, ${i.main}/17 verhaal, ${i.min} min${i.end?' ✓':''}`:'leeg'}</button>`}).join('')}<button class="btn ghost" id="tiB">Terug</button></div><small></small>`;
  el.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const n=+b.dataset.sl,i=slotInfo(n);if(nw){if(i&&!confirm('Plek '+n+' overschrijven?'))return;try{localStorage.removeItem('geelow_s'+n)}catch(e){}loadSlot(n);titleGo(true)}else if(i){loadSlot(n);titleGo(false)}});$('tiB').onclick=titleMain}
function titleGo(nw){TITLE.on=false;$('owTitle').classList.remove('on');document.body.classList.remove('owT');SAVEOK=true;
  if(nw){S.ow=owDef();S.tut=99;S.coins=20;const f=LOC.frituur,q=f?roadSpot(16,30,f):freeNear(LOC.stationsplein.x,LOC.stationsplein.z,1);P.x=q.x;P.z=q.z}else if(S.ow.pos){const q=freeNear(S.ow.pos[0],S.ow.pos[1]);P.x=q.x;P.z=q.z}
  scene.remove(P.g);P.g=hero();silhouette(P.g);if(P.car)leaveCar(true);owWorldSync();resume();hud();wpnUi();tutUi();camYaw=P.a||camYaw;
  if(nw)setTimeout(()=>misStart('m0'),400);else{toast('Welkom terug in Geel. Dag '+S.ow.day+'.');if(S.ow.ride&&S.ow.owned[S.ow.ride])setTimeout(()=>{if(!MS.id)callVehicle(S.ow.ride)},800)}save()}
function helpBox(back){const el=$('owTitle').classList.contains('on')?null:1;const html=`<h2>HOE SPEEL JE?</h2><p><b>Lopen:</b> joystick links, of WASD/ZQSD. <b>Sprinten:</b> Shift of de sprintknop.</p><p><b>Actie (A):</b> praten, instappen, deuren, missies starten. Toets E of Enter.</p><p><b>Springen:</b> spatie, ✕/A of de groene springknop. <b>Schieten/slaan:</b> F. Zonder wapen sla je met je vuisten. <b>Wapen wisselen:</b> R.</p><p><b>Telefoon:</b> T of de 📱-knop: berichten, Geelgram, missies, voertuig oproepen, taxi. <b>Kaart:</b> M of tik op de minikaart. <b>Radio:</b> G in een auto. <b>Pauze:</b> Esc, P of ☰.</p><p><b>Controller (PS / Xbox):</b> linkerstick = lopen/sturen, rechterstick = camera. ✕/A = actie of springen, △/Y = in- en uitstappen, □/X of R2/RT = schieten, ○/B ingedrukt houden of L3 klikken = sprinten. In een voertuig: R2/RT gas, L2/LT rem, R1/RB of ○/B turbo, ✕/A ingedrukt houden = driften (spatie op het toetsenbord, DRIFT-knop op de gsm). Een lange drift (3 s of meer) geeft 1 respect. L1/LB = wapenwiel (pijltjes kiezen, loslaten of ✕/A = nemen; op toetsenbord Tab, op de gsm tik op je wapen). Pijltjes: ↑ telefoon, ← kaart, → radio, ↓ klok. Options/Menu = pauze, Share/View = kaart. In menu's en de telefoon: pijltjes kiezen, ✕/A bevestigen, ○/B terug.</p><p><b>Verhaal:</b> gele zuilen met een ster = hoofdmissie, groene met Z = zijmissie. Opslaan doe je in Frituur Moeke of via de telefoon. <b>Cheats:</b> in het pauzemenu.</p><p><b>Politie:</b> 1 ster = deal gezien; uit de cirkels blijven en 3 minuten wachten. Bij 2+ sterren zoekt de politie je: verdwijn uit het zicht, verander van kleren of ga binnen.</p><div class="col"><button class="btn" id="hbX">Terug</button></div>`;
  if($('owTitle').classList.contains('on')){$('owTitle').innerHTML=`<div class="bx" style="background:#1f1829;border:4px solid #3d3050;padding:14px;max-height:calc(var(--vh)*84);overflow:auto;width:min(520px,100%)">${html}</div><div></div>`;$('hbX').onclick=back}else{owBox(html);$('hbX').onclick=()=>{owBoxClose();back&&back()}}}
function settingsBox(back){const inT=$('owTitle').classList.contains('on');const sel=(id,v,opts)=>`<select id="${id}">${opts.map(([k,n])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${n}</option>`).join('')}</select>`;
  const html=`<h2>INSTELLINGEN</h2><p>Beeldkwaliteit ${sel('seQ',OWS.q,[['low','Laag (snel)'],['mid','Normaal'],['high','Hoog (met schaduwen)']])}</p><p>Stemmen ${sel('seV',OWS.vox,[[1,'Aan'],[0,'Uit']])}</p><p>Weer ${sel('seW',OWS.wx,[[1,'Wisselend'],[0,'Altijd droog']])}</p><p>Zichtafstand ${sel('seZ',OWS.vd,[[1,'Kort (snelst)'],[1.5,'Normaal'],[2,'Ver'],[2.6,'Heel ver (zware gsm nodig)']])}</p><p>Camera-gevoeligheid (controller) ${sel('seCS',OWS.csens,[[.5,'Heel traag'],[.75,'Traag'],[1,'Normaal'],[1.4,'Snel'],[2,'Heel snel']])}</p><p>Richtsnelheid (joystick bij richten) ${sel('seAS',OWS.asens,[[.4,'Heel traag'],[.6,'Traag'],[.8,'Normaal'],[1.1,'Snel'],[1.5,'Heel snel']])}</p><p>Joystick afvlakken ${sel('seSM',OWS.csm,[[0,'Direct (scherp)'],[1,'Normaal'],[2,'Zacht'],[3,'Heel zacht']])}</p><p>Richthulp ${sel('seAA',OWS.aa,[[1,'Aan'],[0,'Uit']])}</p><p>Camera omkeren ${sel('seCI',OWS.cinv,[[0,'Nee'],[1,'Links-rechts'],[2,'Op-neer'],[3,'Beide']])}</p><p>Camera draait terug achter je ${sel('seCR',OWS.crec,[[1,'Na 1 seconde'],[2,'Na 2 seconden'],[4,'Na 4 seconden'],[0,'Nooit (te voet)']])}</p><p>Dagsnelheid ${sel('seD',OWS.spd,[[.5,'Traag (dag = 96 min)'],[1,'Normaal (dag = 48 min)'],[2,'Snel (dag = 24 min)']])}</p><p class="muted">Muziek en geluid regel je met de balk onderaan het scherm.</p><div class="col"><button class="btn" id="seOk">Klaar</button><button class="btn ghost red" id="seDel">Alle bewaarplekken wissen</button></div>`;
  if(inT){$('owTitle').innerHTML=`<div class="bx" style="background:#1f1829;border:4px solid #3d3050;padding:14px;width:min(460px,100%)">${html}</div><div></div>`}else owBox(html);
  const done=()=>{OWS.q=$('seQ').value;OWS.vox=+$('seV').value;OWS.wx=+$('seW').value;OWS.spd=+$('seD').value;OWS.vd=+$('seZ').value;OWS.csens=+$('seCS').value;OWS.cinv=+$('seCI').value;OWS.asens=+$('seAS').value;OWS.csm=+$('seSM').value;OWS.aa=+$('seAA').value;OWS.crec=+$('seCR').value;owSetSave();if(!inT)owBoxClose();back&&back()};$('seOk').onclick=done;
  $('seDel').onclick=()=>{if(!confirm('Echt alle drie de bewaarplekken wissen?'))return;for(const n of [1,2,3])try{localStorage.removeItem('geelow_s'+n)}catch(e){}toast('Gewist.');location.reload()}}
// ---------- pauzemenu
function pauseMenu(){if(TITLE.on||$('owCred').classList.contains('on'))return;if($('owBox').classList.contains('on')||$('owGame').classList.contains('on')||DLG)return;pause();const m=MS.id&&MIS[MS.id];
  owBox(`<h2>PAUZE</h2><p class="muted">Dag ${S.ow.day} · ${DAYN[owDow()]} ${hhmm(S.ow.hour)}${m?' · missie: '+esc(m.t):''}</p><div class="col"><button class="btn" id="pmC">Verder spelen</button><button class="btn ghost" id="pmP">Telefoon</button><button class="btn ghost" id="pmM">Kaart</button><button class="btn ghost" id="pmS">Instellingen</button><button class="btn ghost" id="pmH">Hoe speel je?</button><button class="btn ghost" id="pmX">Cheats</button>${m?'<button class="btn ghost" id="pmQ">Missie stoppen</button>':'<button class="btn ghost" id="pmV">Opslaan</button>'}<button class="btn ghost" id="pmT">Naar het hoofdmenu</button></div>`);
  $('pmC').onclick=()=>{owBoxClose();resume()};$('pmP').onclick=()=>{owBoxClose();phoneOpen()};$('pmM').onclick=()=>{owBoxClose();resume();bigOpen()};$('pmS').onclick=()=>settingsBox(pauseMenuRe);$('pmH').onclick=()=>helpBox(pauseMenuRe);$('pmX').onclick=()=>cheatBox(pauseMenuRe);
  if(m)$('pmQ').onclick=()=>{misCleanup();MS.id=null;objUi();owBoxClose();resume();toast('Missie gestopt. Je kunt ze later opnieuw doen.')};else $('pmV').onclick=()=>{if(WANT.on)return toast('Niet als de politie je zoekt.',true);save();toast('Opgeslagen in plek '+SLOT+'.')};
  $('pmT').onclick=()=>{if(!MS.id)save();location.reload()}}
function pauseMenuRe(){owBoxClose();busy=false;pauseMenu()}
$('owMenuB').onclick=()=>pauseMenu();

// ---------- titelkaart bij het begin van een missie
function owTitleCard(t,sub,cb){let el=$('owTC');if(!el){el=document.createElement('div');el.id='owTC';el.style.cssText='position:fixed;inset:0;z-index:17;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;background:rgba(0,0,0,.55);transition:opacity .5s;text-align:center;padding:20px';document.body.appendChild(el)}
  el.innerHTML=`<div style="font:10px var(--px);color:#ffcf3f;letter-spacing:2px">${esc(sub)}</div><div style="font:clamp(18px,calc(var(--vw)*6),30px)/1.3 var(--px);color:#fff;text-shadow:0 4px 0 #000;margin-top:10px">${esc(t)}</div>`;el.style.opacity=1;el.style.display='flex';FX.level();setTimeout(()=>{el.style.opacity=0;setTimeout(()=>{el.style.display='none';cb&&cb()},500)},1900)}

// ---------- aftiteling (met bronnenlijst)
const CREDITS=[['h1','DE ZILVEREN KLOK'],['p','Een verhaal uit Geel'],['h2','SPEL, VERHAAL EN CODE'],['p','Gemaakt met Claude Code (Anthropic) in opdracht van de speler-regisseur'],['h2','PERSONAGES'],['p','Robke Vervloet · Moeke Vervloet · Tante Rita · Bilal en Ilyas · Karim van Al Medina'],['p','Hoofdinspecteur Hilde Claes · Agent Dirk Boeckx · Meester Lode · Seppe · Jolien'],['p','Victor Mertens en Kempenrijk Vastgoed'],['p','Alle personages, bedrijven en merken zijn verzonnen. Gelijkenissen met echte personen zijn toevallig.'],
  ['h2','KAART'],['p','Straten en gebouwen van Geel: © OpenStreetMap-bijdragers (ODbL)'],['h2','MUZIEK'],['p','Kevin MacLeod (incompetech.com), CC BY 4.0'],['p','Overige muziek: zie README.md, bronnenlijst'],['h2','GELUID'],['p','Geluidseffecten en spanningsmuziek: live opgewekt in de browser (WebAudio)'],['p','Stemmen: spraak van je eigen toestel'],['h2','TECHNIEK'],['p','three.js (MIT-licentie)'],['p','Lettertypes: Press Start 2P, VT323, Bungee, Rubik (SIL Open Font License)'],['h2','MET DANK AAN'],['p','Iedereen in Geel die al eeuwen goed zorgt voor wie anders is.'],['p','En aan jou, om te spelen.'],['h1','EINDE']];
function credits(ending,cb){const el=$('owCred'),r=$('owCredR');pause();el.classList.add('on');const top=ending?`<h1>${esc(ending)}</h1><p>&nbsp;</p>`:'';r.innerHTML=top+CREDITS.map(([t,x])=>`<${t}>${esc(x)}</${t}>`).join('')+'<p style="margin-top:40px;color:#c3b6d4">(tik om over te slaan)</p>';
  let y=LH(),stop=false;const step=()=>{if(stop)return;y-=1.1;r.style.top=y+'px';if(y<-r.offsetHeight)return fin();requestAnimationFrame(step)};const fin=()=>{if(stop)return;stop=true;el.classList.remove('on');el.onclick=null;resume();cb&&cb()};el.onclick=fin;requestAnimationFrame(step)}

// ---------- minigames
function gameBox(html){$('owGame').classList.add('on');$('owGameC').innerHTML=html;return $('owGameC')}
function gameClose(){$('owGame').classList.remove('on')}
// tikspel: tik op bewegende doelen
function tapGame(o,cb){const need=o.easy?Math.ceil(o.need*.7):o.need;let got=0,left=o.time,alive=true;const b=gameBox(`<h2>${esc(o.t)}</h2><p>${esc(o.d)}</p><p id="tgS">0/${need} · ${left} s</p><div class="arena" id="tgA"></div><button class="btn ghost" id="tgQ">Opgeven</button>`);const A=$('tgA'),W=A.clientWidth||300,H=A.clientHeight||240;
  const tg=[];const spawn=()=>{const e=document.createElement('div');e.className='tg';e.style.background=o.col||'#ffcf3f';e.textContent=o.icon||'';const d={el:e,x:Math.random()*(W-60)+30,y:Math.random()*(H-60)+30,vx:(Math.random()<.5?-1:1)*(o.speed||60)*(.7+Math.random()*.6),vy:(o.vy||0)*(Math.random()-.5),bad:o.bad&&Math.random()<o.bad};if(d.bad){e.style.background='#ff4a5e';e.textContent='✖'}
    e.onpointerdown=ev=>{ev.preventDefault();if(!alive)return;e.remove();tg.splice(tg.indexOf(d),1);if(d.bad){got=Math.max(0,got-1);FX.hurt&&blip(200)}else{got++;blip(900+got*40)}upd();if(got>=need)end(true)};A.appendChild(e);tg.push(d)};
  const upd=()=>{$('tgS').textContent=`${got}/${need} · ${Math.ceil(left)} s`};let last=performance.now();
  const loop=now=>{if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;left-=dt;if(left<=0)return end(false);while(tg.length<(o.n||3))spawn();for(const d of tg){d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.x<26||d.x>W-26)d.vx*=-1;if(d.y<26||d.y>H-26)d.vy*=-1;d.el.style.left=d.x+'px';d.el.style.top=d.y+'px'}upd();requestAnimationFrame(loop)};
  const end=ok=>{if(!alive)return;alive=false;setTimeout(()=>{gameClose();cb(ok,got)},ok?500:300);$('tgS').textContent=ok?'Gelukt!':'Mislukt...'};$('tgQ').onclick=()=>end(false);requestAnimationFrame(loop)}
// tijdspel: stop de balk in het groene vak (meerdere keren)
function meterGame(o,cb){const rounds=o.rounds||3,need=o.easy?Math.max(1,(o.need||rounds)-1):(o.need||rounds);let r=0,hits=0,pos=0,dir=1,alive=true,w=(o.w||.18)*(o.easy?1.5:1),zone=Math.random()*(1-w),sp=o.speed||1.1;
  const b=gameBox(`<h2>${esc(o.t)}</h2><p>${esc(o.d)}</p><p id="mgS">Ronde 1/${rounds} · raak ${need}</p><div class="meter" id="mgM"><u id="mgZ"></u><i id="mgI"></i></div><button class="btn" id="mgB">${esc(o.btn||'NU!')}</button> <button class="btn ghost" id="mgQ">Opgeven</button>`);
  const show=()=>{$('mgZ').style.left=zone*100+'%';$('mgZ').style.width=w*100+'%'};show();let last=performance.now();
  const loop=now=>{if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;pos+=dir*sp*dt*(1+r*.12);if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}$('mgI').style.left=`calc(${pos*100}% - 3px)`;requestAnimationFrame(loop)};
  const hit=()=>{if(!alive)return;const ok=pos>=zone&&pos<=zone+w;if(ok){hits++;blip(1200)}else blip(220);r++;if(o.each)o.each(ok,r);if(hits>=need)return end(true);if(r>=rounds||rounds-r<need-hits)return end(false);zone=Math.random()*(1-w);show();$('mgS').textContent=`Ronde ${r+1}/${rounds} · ${hits} raak`};
  const key=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();hit()}};addEventListener('keydown',key,true);
  const end=ok=>{alive=false;removeEventListener('keydown',key,true);$('mgS').textContent=ok?'Gelukt!':'Mislukt...';setTimeout(()=>{gameClose();cb(ok,hits)},600)};$('mgB').onpointerdown=e=>{e.preventDefault();hit()};$('mgQ').onclick=()=>end(false);requestAnimationFrame(loop)}
// volgordespel: tik de kleuren in de juiste volgorde (draden, cijferslot)
function seqGame(o,cb){const cols=o.cols||['#ff4a5e','#2ee6ff','#ffcf3f','#8ee05a'],len=o.easy?Math.max(3,o.len-1):o.len;const seq=[...Array(len)].map(()=>Math.floor(Math.random()*cols.length));let i=0,alive=true,showing=true;
  const b=gameBox(`<h2>${esc(o.t)}</h2><p>${esc(o.d)}</p><p id="sqS">Kijk goed...</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0">${cols.map((c,k)=>`<button class="btn" data-k="${k}" style="background:${c};min-height:64px;color:#141019">${o.lbl?o.lbl[k]:''}</button>`).join('')}</div><button class="btn ghost" id="sqQ">Opgeven</button>`);
  const btns=[...b.querySelectorAll('[data-k]')];const flash=(k,on)=>btns[k].style.filter=on?'brightness(1.8)':'';
  (async()=>{await new Promise(r=>setTimeout(r,600));for(const k of seq){if(!alive)return;flash(k,1);blip(500+k*180);await new Promise(r=>setTimeout(r,520));flash(k,0);await new Promise(r=>setTimeout(r,200))}showing=false;$('sqS').textContent='Jouw beurt: '+len+' stappen'})();
  btns.forEach(bt=>bt.onclick=()=>{if(showing||!alive)return;const k=+bt.dataset.k;blip(500+k*180);if(k!==seq[i])return end(false);i++;$('sqS').textContent=i+'/'+len;if(i>=len)end(true)});
  const end=ok=>{alive=false;$('sqS').textContent=ok?'Gelukt!':'Fout!';setTimeout(()=>{gameClose();cb(ok)},600)};$('sqQ').onclick=()=>end(false)}
const MINI={
  eend:(o,cb)=>tapGame({t:'EENDJES VISSEN',d:'Tik 6 eendjes voor de tijd op is.',need:6,time:15,icon:'🦆',col:'#ffcf3f',speed:70,n:4,...o},cb),
  schiet:(o,cb)=>tapGame({t:'SCHIETKRAAM',d:'Raak 10 schijven. Niet op de rode!',need:10,time:18,icon:'◎',col:'#f4f4f4',speed:110,vy:80,n:3,bad:.25,...o},cb),
  jut:(o,cb)=>meterGame({t:'KOP VAN JUT',d:'Sla als de balk in het groen staat. 3 keer raak = de bel!',rounds:4,need:3,w:.18,speed:1.15,btn:'SLAAN',...o},cb),
  darts:(o,cb)=>meterGame({t:'DARTS IN DE ZWARTE WILG',d:'3 pijlen, 2 in de roos om te winnen.',rounds:3,need:2,w:.16,speed:1.0,btn:'GOOIEN',...o},cb),
  duif:(o,cb)=>meterGame({t:'DUIVEN LOSLATEN',d:'Laat de duif los als de wind goed zit.',rounds:3,need:2,w:.2,speed:.9,btn:'LOSLATEN',...o},cb),
  friet:(o,cb)=>meterGame({t:'FRIETEN BAKKEN',d:'Haal de mand uit het vet als ze goudbruin zijn.',rounds:4,need:3,w:.2,speed:.8,btn:'MAND OMHOOG',...o},cb),
  slot:(o,cb)=>meterGame({t:'SLOT OPENPEUTEREN',d:'Zet elke pin vast als hij in het groen staat.',rounds:5,need:4,w:.2,speed:1.05,btn:'PIN',...o},cb),
  draad:(o,cb)=>seqGame({t:'DRADEN KNIPPEN',d:'Onthoud de volgorde van de lampjes en knip in die volgorde.',len:5,lbl:['ROOD','BLAUW','GEEL','GROEN'],...o},cb),
  code:(o,cb)=>seqGame({t:'CIJFERSLOT',d:'Onthoud de code en tik ze na.',len:6,cols:['#c3b6d4','#c3b6d4','#c3b6d4','#c3b6d4'],lbl:['1','5','8','6'],...o},cb),
  foto:(o,cb)=>tapGame({t:'FOTO NEMEN',d:'Tik op het doel om een scherpe foto te nemen. 4 goede foto\'s nodig.',need:4,time:14,icon:'📷',col:'#ff9be0',speed:140,vy:120,n:1,...o},cb),
  bal:(o,cb)=>meterGame({t:'PENALTY',d:'Schiet als de balk in het groen staat. 3 van de 5 erin.',rounds:5,need:3,w:.18,speed:1.15,btn:'SCHIETEN',...o},cb),
};
function kermisPlay(s){if(S.coins<5)return toast('5 munten nodig.',true);S.coins-=5;hud();pause();MINI[s.game]({},ok=>{resume();const k='k_'+s.game;S.ow.best[k]=(S.ow.best[k]||0)+(ok?1:0);if(ok){S.coins+=18;hud();toast('Gewonnen! +18 munten en een knuffel die je niet wilt.');FX.level()}else toast('Verloren. De kermisbaas lacht.',true);save()})}

// ---------- gebouwen van het verhaal in de stad zetten
function doorAt(p,txt,col,sub){const s=sign(txt,col,sub),d=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.6,.3),new THREE.MeshBasicMaterial({color:col}));if(p.ry!==undefined){owPlaceDoor(s,p,4.6);owPlaceDoor(d,p,1.3)}else{s.position.set(p.x,4.6,p.z);d.position.set(p.x,1.3,p.z)}scene.add(s,d)}
function owInit(){owState();owLocs();
  for(const k of ['frituur','kleren']){const f=owFacade(LOC[k]);if(f)LOC[k]=f}
  buildElek();ROOMPOS.fri=LOC.frituur;ROOMPOS.kle=LOC.kleren;doorAt(LOC.frituur,'FRITUUR','#ff8a3a','Moeke Vervloet');doorAt(LOC.kleren,'KLEREN','#b07ae0','Kleerkast Kempen');
  const sp=freeNear(LOC.seppe.x,LOC.seppe.z);SEPPE.x=sp.x;SEPPE.z=sp.z;const s=sign('WERKPLAATS','#e65a19','Seppe: brommers & co');s.position.set(sp.x,4.6,sp.z+.01);scene.add(s);
  const sm=human({shirt:'#3a4a6a',skin:'#f0c8a8',cap:1,capCol:'#e65a19',pants:'#2a3040'});scene.add(sm);place(sm,sp.x+1.2,sp.z+1.2,0);SEPPE.g=sm;
  for(const k of ['seppe'])mark(sp,'#e65a19','🔧',{h:4,r:1,lbl:'Seppe'});
  try{buildKermis()}catch(e){console.error('kermis',e)}try{buildForest()}catch(e){console.error('bos',e)}try{owChunkify();owSplitMeshes();owWarm()}catch(e){console.error('vakken',e)}try{buildCollect()}catch(e){console.error('verzamel',e)}
  propMarks();const b=freeNear(LOC.markt.x-8,LOC.markt.z+6);BENCH=b;const bg=new THREE.Group();B3(1.8,.12,.5,'#6a4a2a',0,.45,0,bg);B3(1.8,.5,.1,'#6a4a2a',0,.75,-.25,bg);B3(.1,.45,.4,'#2a2a2a',-.8,.22,0,bg);B3(.1,.45,.4,'#2a2a2a',.8,.22,0,bg);bg.position.set(b.x,0,b.z);scene.add(bg);
  owQuality();owSky(1);
  const cs=document.createElement('style');cs.textContent='body.owT #owMenuB,body.owT #owPhoneB,body.owT #owClock,body.owT .top,body.owT #tut{visibility:hidden}';document.head.appendChild(cs)}
// wereld bijwerken na laden of een nieuw spel (verzamelde graffiti, panden, kleding)
function owWorldSync(){for(const k in GRAFF){scene.remove(GRAFF[k]);delete GRAFF[k]}propMarks();if(MYV){removeVeh(MYV);MYV=null}if(GNOME&&S.ow.bench<10){scene.remove(GNOME);GNOME=null}EV.t=60;giverKey='';POL.lastKills=S.st.cops||0}


// ---------- snelheid: grote groepen (bomen, lampen...) opdelen in vakken van 160 m en alleen tekenen wat in beeld en binnen de mist is
const CHUNKS=[];
function owChunkify(){const CS=240,list=[];scene.traverse(o=>{if(o.isInstancedMesh&&o.count>=150&&o!==BLOB&&o!==coinMesh&&o!==COLLM)list.push(o)});
  const m4=new THREE.Matrix4(),v=new THREE.Vector3(),c=new THREE.Color();
  for(const im of list){const cells=new Map();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);const k=Math.floor(v.x/CS)+','+Math.floor(v.z/CS);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
    const grp=new THREE.Group();grp.visible=im.visible;let geo=im.geometry;if(MOB&&geo.type==='IcosahedronGeometry'&&geo.parameters.detail>0)geo=new THREE.IcosahedronGeometry(geo.parameters.radius,0);
    for(const [k,ids] of cells){const ch=new THREE.InstancedMesh(geo,im.material,ids.length);ch.frustumCulled=false;ch.renderOrder=im.renderOrder;let sx=0,sz=0,r=0;
      ids.forEach((i,j)=>{im.getMatrixAt(i,m4);ch.setMatrixAt(j,m4);v.setFromMatrixPosition(m4);sx+=v.x;sz+=v.z;if(im.instanceColor){im.getColorAt(i,c);ch.setColorAt(j,c)}});
      const cx=sx/ids.length,cz=sz/ids.length;ids.forEach(i=>{im.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);r=Math.max(r,Math.hypot(v.x-cx,v.z-cz))});
      ch.userData.sph=new THREE.Sphere(new THREE.Vector3(cx,4,cz),r+10);grp.add(ch);CHUNKS.push(ch)}
    (im.parent||scene).add(grp);im.parent&&im.parent.remove(im);if(LAMPS.bulb===im)LAMPS.bulb=grp;if(LAMPS.pool===im)LAMPS.pool=grp}}

// grote samengevoegde vormen (gebouwen, stoepen, straten) ook opdelen in vakken
function owSplitMeshes(){const CS=320,list=[];for(const o of scene.children)if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry.attributes.position&&o.geometry.attributes.position.count>9000){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(b.max.x-b.min.x>2*CS||b.max.z-b.min.z>2*CS)list.push(o)}
  for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry,pos=g.attributes.position,n=pos.count/3,names=Object.keys(g.attributes),cells=new Map();o.updateMatrixWorld();
    for(let t=0;t<n;t++){const i=t*3,cx=(pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/3,cz=(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3,k=Math.floor(cx/CS)+','+Math.floor(cz/CS);let c=cells.get(k);if(!c)cells.set(k,c=[]);c.push(t)}
    if(cells.size<3)continue;const grp=new THREE.Group();grp.position.copy(o.position);grp.rotation.copy(o.rotation);grp.scale.copy(o.scale);grp.visible=o.visible;
    for(const [k,tris] of cells){const ng=new THREE.BufferGeometry();for(const nm of names){const a=g.attributes[nm],sz=a.itemSize,arr=new a.array.constructor(tris.length*3*sz);let w=0;for(const t of tris){const base=t*3*sz;for(let q=0;q<3*sz;q++)arr[w++]=a.array[base+q]}ng.setAttribute(nm,new THREE.BufferAttribute(arr,sz,a.normalized))}
      ng.computeBoundingSphere();for(const nm of names)ng.attributes[nm].onUpload(owFreeArr);const m=new THREE.Mesh(ng,o.material);m.frustumCulled=false;m.renderOrder=o.renderOrder;m.name=o.name;Object.assign(m.userData,o.userData);const sp=ng.boundingSphere.clone();sp.center.add(o.position);m.userData.sph=sp;grp.add(m);CHUNKS.push(m)}
    grp.name=o.name;scene.add(grp);scene.remove(o);o.geometry.dispose();if(g!==o.geometry)g.dispose()}}
function owFreeArr(){this.array=null}
// alles 1 keer naar de grafische kaart sturen, dan zijn de kopieen in het geheugen weg
function owWarm(){const v=CHUNKS.map(c=>c.visible);CHUNKS.forEach(c=>c.visible=true);try{R.render(scene,cam)}catch(e){}CHUNKS.forEach((c,i)=>c.visible=v[i]);CHT=0}
const FRU=new THREE.Frustum(),FRM=new THREE.Matrix4();let CHT=0;
function chunkCull(dt){CHT-=dt;if(CHT>0)return;CHT=.15;cam.updateMatrixWorld();FRM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);FRU.setFromProjectionMatrix(FRM);const far=cam.far,p=cam.position;
  for(const ch of CHUNKS){const s=ch.userData.sph;ch.visible=!!P.in?false:(Math.hypot(s.center.x-p.x,s.center.z-p.z)-s.radius<far&&FRU.intersectsSphere(s))}}

// ---------- rijden op brommer en fiets: zitten, handen aan het stuur, trappen, meeleunen in bochten
const RIDE={a:0,lean:0,ph:0};
function rideTick(dt,t){const g=P.g,u=g.userData,c=P.car;
  if(!(c&&vkOf(c).two)){if(u.ride)u.ride=0;if(RIDE.on){RIDE.on=0;g.rotation.x=g.rotation.z=0;g.rotation.order='XYZ';RIDE.lean=0;rideReset()}return}
  if(!RIDE.on){RIDE.on=1;RIDE.a=c.a}
  let da=((c.a-RIDE.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;RIDE.a=c.a;const sp=Math.abs(c.speed||0),rate=dt>0?da/dt:0;
  const want=Math.max(-.38,Math.min(.38,rate*sp*.045));RIDE.lean+=(want-RIDE.lean)*Math.min(1,dt*6);
  const fiets=c.kind==='fiets',seat=.98,back=fiets?-.62:-.3,ry=c.g.rotation.y;
  u.ride=u.mx?1:0;const hip=u.mx?.754*g.scale.y:(u.lL?u.lL.position.y:.9)*g.scale.y;
  g.visible=true;g.position.set(c.g.position.x+Math.sin(ry)*back,u.mx?c.g.position.y+(fiets?.86:seat)-hip+.04:fiets?c.g.position.y-.1:c.g.position.y+seat-hip+.06,c.g.position.z+Math.cos(ry)*back);
  g.rotation.order='YXZ';g.rotation.set(fiets?.32:.05,ry,RIDE.lean);c.g.rotation.z=RIDE.lean*.85;
  if(u.lL&&u.lR){if(fiets){RIDE.ph+=dt*sp*1.6;const k=Math.sin(RIDE.ph)*.55;u.lL.rotation.x=-1.25+k;u.lR.rotation.x=-1.25-k}else{u.lL.rotation.x=-1.35;u.lR.rotation.x=-1.35}
    u.lL.rotation.z=-.12;u.lR.rotation.z=.12}
  if(u.aL&&u.aR){u.aL.rotation.x=-1.15;u.aR.rotation.x=-1.15;u.aL.rotation.z=.18;u.aR.rotation.z=-.18}}
function rideReset(){const u=P.g.userData;for(const k of ['lL','lR','aL','aR'])if(u[k])u[k].rotation.z=0}

// ---------- koppelingen met de spellus van het basisspel
let giverKey='',owT2=0,OBJT=0;
function owIdle(dt,t){padTick();if(!TITLE.on&&ready&&!$('owBox').classList.contains('on')&&!$('owPhone').classList.contains('on'))owSky(dt);else if(TITLE.on)owSky(dt)}
function owUpdate(dt,t){owTime(dt);padTick();misTick(dt);enemyTick(dt);polTick(dt,t);evTick(dt);collTick(t);radioTick(dt);tensionTick(dt);
  owT2-=dt;if(owT2<=0){owT2=1;vehOwnedFix();const key=MS.id?'-':Object.keys(MIS).filter(k=>misAvailable(k)&&(!MIS[k].side||!MIS[k].rep)).join(',')+'|'+MAIN.find(k=>!S.ow.done[k]);if(key!==giverKey){giverKey=key;giverMarks()}
    if(STALLS&&STALLS.mkt)STALLS.mkt.visible=owDow()===2&&S.ow.hour>7&&S.ow.hour<13;
    if(BRG&&!S.ow.f.egg_mid&&S.ow.hour<.25&&onBr(P.x,P.z)&&!MS.id){S.ow.f.egg_mid=1;say([['???','...'],['Stem uit de Nete','Twaalf slagen... nog niet. Nog niet, Vervloet.'],['Robke','Wie zei dat?! ...Ik moet minder frieten eten voor het slapengaan.']]);owGram('Robke','Iemand anders ook stemmen gehoord om middernacht op de fly-over? Vraag voor een vriend.')}}
  owNavTick(dt);gadTick(dt);driftUi();jumpUi();owJumpTick(dt);skTick(dt);owUnstuck(dt);owCopAnim(dt);
  OBJT-=dt;if(OBJT<=0){OBJT=MS.id?.2:.5;objUi()}if(WHEEL)WHEEL.rotation.z+=dt*.12;
  if(GNOME){const gx=GNOME.position.x,gz=GNOME.position.z,d=Math.hypot(P.x-gx,P.z-gz);if(d>60){GNOME.position.set(P.x-2,0,P.z-2)}else if(d>2.2&&!P.car){GNOME.position.x+=(P.x-gx)/d*dt*3.4;GNOME.position.z+=(P.z-gz)/d*dt*3.4;GNOME.rotation.y=Math.atan2(P.x-gx,P.z-gz)}GNOME.position.y=gy(GNOME.position.x,GNOME.position.z)}
  if(SEPPE.g)animH(SEPPE.g,t,false)}
function owUpdateIn(dt,t){owTime(dt);padTick();misTick(dt);tensionTick(dt)}
function owRender(dt,t){if(!ready)return;gunFxTick(dt);dynRes();owSky(dt);chunkCull(dt);markTick(t);misArrow();enemyRender(t);guardRender(t);
  rideTick(dt,t);
  if(EV.cur&&EV.cur.g&&!EV.cur.raw&&EV.cur.g.parent)place(EV.cur.g,EV.cur.x,EV.cur.z,EV.cur.a||0),EV.cur.lie&&(EV.cur.g.position.y=.35)}
function owCaught(kind){if(MS.id){const m=MIS[MS.id];P.hp=100;WANT.on=false;WANT.stars=0;WANT.out=0;polReset();for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false}misFail(kind==='dood'?'Je bent neergegaan.':'De politie heeft je opgepakt.');return true}
  polReset();if(kind==='dood'){owDeath();return true}return false}
