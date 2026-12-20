// ================= OPEN WERELD: cheats/admin, elektronicawinkel met gadgets, controller als PS/Xbox

// ---------- cheats en admin-modus
function CH(){return S.ow?(S.ow.cheat||(S.ow.cheat={})):{}}
function chSave(){save()}
const chSp=()=>CH().turbo?1.9:1,chVsp=()=>CH().turbo?1.5:1;
const CODES={
  MOLOEMOLOE:{d:'+10.000 munten',fn:()=>{S.coins+=10000;hud();return '+10.000 munten!'}},
  MAXLEVEL:{d:'Meteen level 60',fn:()=>{addXp(Math.max(0,xpFor(MAXL)-S.xp));hud();return 'Level '+level()+'!'}},
  GANNOES:{d:'Alle wapens, vol geladen, beste versie',fn:()=>{for(const k in WEAP){S.weapons[k]=999;S.wtier[k]=tierMax()}S.wcur=S.wcur||'pistol';wpnUi();hud();return 'Alle wapens!'}},
  TURBO:{d:'Supersnel lopen en rijden (aan/uit)',t:'turbo'},
  ONSTERFELIJK:{d:'Je raakt geen leven meer kwijt (aan/uit)',t:'god'},
  ZENNEKLAP:{d:'Politie negeert je (aan/uit)',t:'nocops',fn:()=>{WANT.on=false;WANT.stars=0;WANT.out=0;polReset();for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false}}},
  ZONNEKEN:{d:'Mooi weer en middag',fn:()=>{S.ow.wx='clear';S.ow.hour=13;return 'Zonneken!'}},
  SLIMJIM:{d:'De slim jim: elke auto openen, ook onder level 5',fn:()=>{S.tool=1;CH().jim=1;if(tool){scene.remove(tool.g);scene.remove(tool.beam);tool=null}FX.tool();save();return 'Slim jim! Elke auto gaat nu open.'}},
  GARAGE:{d:'Alle voertuigen, met alle upgrades erop',fn:()=>{const o=S.ow;for(const k in VK){o.owned[k]=1;o.vup[k]=3}S.up.car=UPMAX;S.up.walk=Math.max(S.up.walk||0,UPMAX);S.up.stam=Math.max(S.up.stam||0,UPMAX);S.tool=1;CH().jim=1;save();return 'Alle voertuigen, volledig getuned! Roep ze op via je telefoon (Voertuigen).'}},
  GADGETS:{d:'Alle gadgets van Elektro Kempen',fn:()=>{for(const g of GADGETS)owGad()[g.id]=1;return 'Alle gadgets!'}},
};
function chRun(code){code=String(code||'').toUpperCase().replace(/[^A-Z]/g,'');if(code==='ADMIN'){CH().admin=1;chSave();return 'Admin-modus aan.'}
  const c=CODES[code];if(!c)return null;let msg='';if(c.t){CH()[c.t]=CH()[c.t]?0:1;msg=c.d.replace(/ \(aan\/uit\)/,'')+': '+(CH()[c.t]?'AAN':'UIT')}const r=c.fn&&(c.t?CH()[c.t]&&c.fn():c.fn());if(r)msg=r;chSave();FX.level();return msg}
function cheatBox(back){
  const rows=CH().admin?Object.entries(CODES).map(([k,c])=>`<button class="btn ${c.t&&CH()[c.t]?'':'ghost'}" data-ch="${k}">${k}: ${esc(c.d)}${c.t?(CH()[c.t]?' · AAN':' · UIT'):''}</button>`).join(''):'';
  owBox(`<h2>CHEATS</h2><p class="muted">Typ een code. Tip: <b>ADMIN</b> zet de admin-modus aan, dan zie je alle codes als knoppen. Cheats zijn om te testen en te spelen; ze worden mee opgeslagen.</p>
    <p><input id="chIn" autocomplete="off" autocapitalize="characters" placeholder="CODE" style="width:100%;font:18px var(--px);padding:8px;background:#141019;color:#ffcf3f;border:3px solid #3d3050"></p>
    <div class="col"><button class="btn" id="chGo">Code invoeren</button>${rows}${CH().admin?'<button class="btn ghost red" id="chOff">Admin-modus uit en alle cheats uit</button>':''}<button class="btn ghost" id="chX">Terug</button></div>`);
  const go=c=>{const m=chRun(c);if(m===null)return toast('Onbekende code.',true);toast(m);cheatBox(back)};
  $('chGo').onclick=()=>go($('chIn').value);$('chIn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go($('chIn').value)};
  $('owBoxC').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>go(b.dataset.ch));
  if(CH().admin)$('chOff').onclick=()=>{Object.assign(CH(),{god:0,turbo:0,nocops:0,admin:0});chSave();toast('Cheats uit.');cheatBox(back)};
  $('chX').onclick=()=>{owBoxClose();back?back():resume()}}

// ---------- Elektro Kempen: oortjes, horloge, politiescanner
const GADGETS=[{id:'ear',n:'Draadloze oortjes',p:60,d:'Luister overal naar de radio, ook te voet en op de brommer. Zender wisselen: G, de 📻-knop of pijltje rechts op de controller.'},
  {id:'watch',n:'Slim horloge',p:120,d:'Toont je snelheid in km/u en de afstand tot je doel.'},
  {id:'scan',n:'Politiescanner',p:220,d:'Piept als er politie in de buurt is.'},
  {id:'pb',n:'Powerbank',p:90,d:'Je telefoon en conditie gaan langer mee: sprinten duurt langer.'}];
const owGad=()=>S.ow.gad||(S.ow.gad={});
let ELEK=null;
function buildElek(){const f=owFacadeSpot(()=>roadSpot(60,220,LOC.markt));ELEK={x:f.x,z:f.z};
  const s=sign('ELEKTRO','#2ee6ff','Elektro Kempen');owPlaceDoor(s,f,4.6);scene.add(s);
  const d=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.6,.3),new THREE.MeshBasicMaterial({color:'#2ee6ff'}));owPlaceDoor(d,f,1.3);scene.add(d);LOC.elektro=ELEK;LOCN.elektro='Elektro Kempen'}
function openElek(){pause();const g=owGad();
  owBox(`<h2>ELEKTRO KEMPEN</h2><p class="muted">"Alles met een stekker of een batterij, jong." Je hebt ${fmtMoney(S.coins)} munten.</p><div class="col">${GADGETS.map(x=>`<button class="btn ${g[x.id]?'ghost':''}" data-g="${x.id}" ${g[x.id]?'disabled':''}>${esc(x.n)} · ${g[x.id]?'GEKOCHT':x.p+' munten'}<br><small style="font:15px var(--vt)">${esc(x.d)}</small></button>`).join('')}<button class="btn ghost" id="elX">Sluiten</button></div>`);
  $('owBoxC').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const x=GADGETS.find(y=>y.id===b.dataset.g);if(S.coins<x.p)return toast('Niet genoeg munten.',true);S.coins-=x.p;g[x.id]=1;if(x.id==='pb')S.up.stam=Math.min(UPMAX,S.up.stam+2);FX.buy();hud();save();toast(x.n+' gekocht!');openElek()});
  $('elX').onclick=()=>{owBoxClose();resume()}}
function owEar(){return !!(S.ow&&S.ow.gad&&S.ow.gad.ear)}
let GADT=0,SCANT=0;
function gadTick(dt){const g=owGad(),rb=$('owRadio'),show=!P.in&&(P.car&&!vkOf(P.car).two||owEar());if(rb&&(rb.style.display!=='none')!==show)rb.style.display=show?'block':'none';
  GADT-=dt;if(GADT>0)return;GADT=.25;let w=$('owWatch');
  if(g.watch&&!P.in){if(!w){w=document.createElement('div');w.id='owWatch';w.style.cssText='position:fixed;z-index:3;right:max(10px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 150px);background:#141019;border:3px solid #2ee6ff;color:#2ee6ff;font:11px var(--px);padding:6px 8px;pointer-events:none;text-align:right';document.body.appendChild(w)}
    const sp=P.car?Math.abs(P.car.speed)*3.6:(P.mv?(P.run?10:4.8)*3.6*chSp():0),tg=NAVG,txt=`⌚ ${Math.round(sp)} km/u`+(tg?`<br>DOEL ${Math.round(Math.hypot(tg.x-P.x,tg.z-P.z))} m`:'');if(w.dataset.t!==txt){w.dataset.t=txt;w.innerHTML=txt}w.style.display='block'}else if(w)w.style.display='none';
  SCANT-=.25;if(g.scan&&!P.in&&SCANT<=0){let n=1e9;for(const c of cops)if(c.mode!=='dead')n=Math.min(n,Math.hypot(c.x-P.x,c.z-P.z));for(const c of cars)if(c.police&&c!==P.car)n=Math.min(n,Math.hypot(c.x-P.x,c.z-P.z));
    if(n<55){SCANT=12;bang(.12,.08)}}}

// ---------- controller: menu's bedienen met de pijltjes, knoppen zoals op PS/Xbox
const PADN={el:null};
function padClickables(c){const out=[];for(const e of c.querySelectorAll('*')){if(e.disabled||e.offsetParent===null)continue;const r=e.getBoundingClientRect();if(r.width<6||r.height<6)continue;
    const t=e.tagName,ok=t==='BUTTON'||t==='SELECT'||t==='INPUT'||t==='A'||t==='CANVAS'&&e.onclick||e.onclick||Object.keys(e.dataset).length||e.classList.contains('app')||getComputedStyle(e).cursor==='pointer';
    if(!ok)continue;if(out.some(o=>o.contains(e)))continue;out.push(e)}return out}
function padMenu(){for(const id of ['owGame','owPhone','owBox','dead','deal','shop','gar','keb','stash','owTitle','bigmap','owDlg']){const el=$(id);if(!el)continue;const on=el.classList.contains('on')||(id==='owTitle'&&TITLE.on);if(!on)continue;
    const c=id==='owBox'?$('owBoxC'):el;const L=padClickables(c);if(L.length||id==='bigmap')return {id,c,L}}return null}
function padFocus(e){if(PADN.el)PADN.el.classList.remove('padf');PADN.el=e;if(e){e.classList.add('padf');e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}}
function padMove(m,dx,dy){const L=m.L;if(!L.length)return;if(!L.includes(PADN.el))return padFocus(L.find(e=>!/^\s*[✕×]\s*$/.test(e.textContent))||L[0]);
  if(PADN.el.tagName==='SELECT'&&dx){const s=PADN.el;s.selectedIndex=(s.selectedIndex+dx+s.options.length)%s.options.length;s.dispatchEvent(new Event('change'));return}
  const r0=PADN.el.getBoundingClientRect(),cx=r0.x+r0.width/2,cy=r0.y+r0.height/2;let best=null,bs=1e9;
  for(const e of L){if(e===PADN.el)continue;const r=e.getBoundingClientRect(),ex=r.x+r.width/2-cx,ey=r.y+r.height/2-cy,along=ex*dx+ey*dy;if(along<=4)continue;const sc=along+Math.abs(ex*dy+ey*dx)*2.5;if(sc<bs){bs=sc;best=e}}
  if(best)return padFocus(best);
  if(dy){const sc=padScroller(m.c);if(sc&&(dy>0?sc.scrollTop+sc.clientHeight<sc.scrollHeight-2:sc.scrollTop>0)){sc.scrollTop+=dy*90;return}padFocus(L[(L.indexOf(PADN.el)+dy+L.length)%L.length])}}
function padScroller(c){for(const e of [c,...c.querySelectorAll('*')]){if(e.scrollHeight>e.clientHeight+4){const o=getComputedStyle(e).overflowY;if(o==='auto'||o==='scroll')return e}}return null}
function padBack(m){if(m.id==='owPhone'){const b=[...m.c.querySelectorAll('button')].find(e=>/terug|←|‹/i.test(e.textContent)&&e.offsetParent);if(b)b.click();else phoneClose();return}if(m.id==='bigmap'){bigClose();return}
  const b=[...m.L].reverse().find(e=>e.tagName==='BUTTON'&&/sluit|terug|verder|klaar|annul|nee|later|stop|weg|ok\b|✕|×/i.test(e.textContent));if(b)b.click();else if(['deal','shop','gar','keb','stash'].includes(m.id)){const l=[...m.L].reverse().find(e=>e.tagName==='BUTTON');if(l)l.click()}}
// knoppen (standaard-indeling): 0 ✕/A, 1 ○/B, 2 □/X, 3 △/Y, 4 L1/LB, 5 R1/RB, 6 L2/LT, 7 R2/RT, 8 Share/View, 9 Options/Menu, 10 L3, 11 R3, 12-15 pijltjes
let L3RUN=false;
function padTick2(gp,b,pr){const m=padMenu();
  if(WW.open){wwPad(b,pr);return true}
  if(m){if(m.L.length<=2&&(b(12)||b(13))){const sc=padScroller(m.c);if(sc)sc.scrollTop+=(b(13)?1:-1)*14}
    if(pr(12))padMove(m,0,-1);if(pr(13))padMove(m,0,1);if(pr(14))padMove(m,-1,0);if(pr(15))padMove(m,1,0);
    if(pr(0)){if(m.id==='owDlg'&&DLG&&!DLG.choice)dlgNext();else if(PADN.el&&m.L.includes(PADN.el))PADN.el.click();else if(m.L[0])padFocus(m.L[0])}
    if(pr(1))padBack(m);if(pr(9)&&m.id==='owPhone')phoneClose();return true}
  if(PADN.el)padFocus(null);
  if(DLG&&!DLG.choice&&pr(0)){dlgNext();return true}
  if(busy)return true;
  if(pr(10))L3RUN=!L3RUN;const mv=Math.hypot(gp.axes[0]||0,gp.axes[1]||0)>.25;if(!mv&&!P.car)L3RUN=false;
  sprint=P.car?(b(5)||b(1)):(b(1)||b(5)||L3RUN);
  if(P.car){DR.on=b(0)}else if(pr(0)){if(nearestAct())act();else owJump()}if(pr(3))act();
  if(pr(2)||(!P.car&&pr(7))){fireHeld=true;fire()}if(!b(2)&&!(!P.car&&b(7)))fireHeld=false;
  if(pr(4))wwOpen(true);if(pr(12))phoneOpen();if(pr(14)||pr(8))bigOpen();if(pr(15)&&(P.car||owEar()))$('owRadio').click();
  if(pr(13)){const g=owGad();if(g.watch){GADT=0;toast('⌚ '+hhmm(S.ow.hour)+' · '+DAYN[owDow()])}else toast(hhmm(S.ow.hour))}
  owCamPad(gp);
  return true}
{const st=document.createElement('style');st.textContent='.padf{outline:4px solid #2ee6ff!important;outline-offset:2px}';document.head.appendChild(st)}

// ---------- camera met de rechterstick: dode zone, zachte curve, afvlakken, instelbaar
const CAMC={sx:0,sy:0,manual:1e9,pitch:0,t:performance.now(),used:false};
function owCamPad(gp){const nw=performance.now(),dt=Math.min(.1,(nw-CAMC.t)/1000);CAMC.t=nw;
  const dz=.13,cv=v=>{const a=Math.abs(v);return a<dz?0:Math.sign(v)*Math.pow((a-dz)/(1-dz),1.8)};
  let rx=cv(gp.axes[2]||0),ry=cv(gp.axes[3]||0);const inv=+OWS.cinv||0;if(inv&1)rx=-rx;if(inv&2)ry=-ry;
  // L2 = richten (inzoomen over de schouder)
  AIM.pad=!P.car&&(gp.buttons[6]?.value||0)>.35;
  owLook(rx,ry,dt,true)}
// gemeenschappelijke camerabesturing voor stick, muis en vinger: afvlakken, versnellen bij volle uitslag, trager en preciezer bij richten
function owLook(rx,ry,dt,stick){const sm=[30,14,8,5][OWS.csm??1]||14,k=Math.min(1,dt*sm);CAMC.sx+=(rx-CAMC.sx)*k;CAMC.sy+=(ry-CAMC.sy)*k;
  const m=Math.hypot(CAMC.sx,CAMC.sy);CAMC.ramp=m>.85?Math.min(1.7,(CAMC.ramp||1)+dt*1.6):Math.max(1,(CAMC.ramp||1)-dt*4);
  if(m<.01)return;const aim=AIM.on;let sens=(aim?(+OWS.asens||.8)*.62:(+OWS.csens||1))*(stick?CAMC.ramp:1);if(aim&&OWS.aa!==0&&AIM.fr)sens*=.45;
  camYaw+=CAMC.sx*2.4*sens*dt;if(aim)AIM.pitch=Math.max(-.35,Math.min(.95,AIM.pitch-CAMC.sy*1.5*sens*dt));else CAMC.pitch=Math.max(-3,Math.min(6,CAMC.pitch+CAMC.sy*7*sens*dt));
  CAMC.manual=0;CAMC.used=true}
// hoe sterk de camera vanzelf achter je draait (0 = even niet, net zelf gedraaid)
function owCamFollow(dt){CAMC.manual+=dt;const rec=OWS.crec===undefined?1:+OWS.crec;
  if(rec===0&&CAMC.used&&!P.car)return 0;const d=rec||1;
  if(CAMC.manual<d)return 0;if(CAMC.manual>d)CAMC.pitch*=Math.pow(.4,dt);return Math.min(1,(CAMC.manual-d)*1.5)}
function owCamPitch(){return P.in?0:CAMC.pitch}

// ---------- wapenwiel: L1 (of tik op het wapen), kies met de pijltjes, loslaten of ✕ = kiezen
const WW={open:false,i:0,t:0,list:[]};
function wwList(){return ['',...Object.keys(S.weapons)]}
function wwDraw(){let el=$('owWW');if(!el){el=document.createElement('div');el.id='owWW';el.style.cssText='position:fixed;z-index:6;left:max(10px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + 70px);background:#141019;border:4px solid #000;box-shadow:0 0 0 3px #ffcf3f;padding:8px;min-width:200px;font:18px var(--vt);color:#f4eefa';document.body.appendChild(el)}
  el.innerHTML=`<div style="font:9px var(--px);color:#ffcf3f;margin-bottom:6px">WAPENS · ↑↓ kiezen</div>`+WW.list.map((k,i)=>{const w=k&&wstat(k);return `<div data-ww="${i}" style="padding:6px 8px;margin:3px 0;cursor:pointer;border:2px solid ${i===WW.i?'#2ee6ff':'#3d3050'};background:${i===WW.i?'#2a2238':'transparent'}">${k?esc(w.n)+` <span style="color:#ffcf3f">· ${S.weapons[k]} kogels</span>`:'👊 Vuisten'}${k===S.wcur?' ✓':''}</div>`}).join('');
  el.querySelectorAll('[data-ww]').forEach(d=>d.onclick=()=>{WW.i=+d.dataset.ww;wwPick()});el.style.display='block'}
function wwOpen(pad){if(busy&&!WW.open)return;WW.list=wwList();WW.i=Math.max(0,WW.list.indexOf(S.wcur||''));WW.open=true;WW.t=performance.now();WW.pad=pad;wwDraw()}
function wwClose(){WW.open=false;const el=$('owWW');if(el)el.style.display='none'}
function wwPick(){const k=WW.list[WW.i];S.wcur=k||'';save();wpnUi();toast(k?wstat(k).n:'Vuisten');wwClose()}
function wwPad(b,pr){const n=WW.list.length;if(pr(12)||pr(14)){WW.i=(WW.i-1+n)%n;wwDraw()}if(pr(13)||pr(15)){WW.i=(WW.i+1)%n;wwDraw()}
  if(pr(0)){wwPick();return}if(pr(1)){wwClose();return}
  // L1 ingedrukt houden en loslaten = kiezen; kort tikken laat het vakje open
  if(!b(4)&&performance.now()-WW.t>350&&WW.held){wwPick();return}if(b(4)&&performance.now()-WW.t>350)WW.held=true;if(!b(4)&&performance.now()-WW.t<=350)WW.held=false}
{const w=$('wpn');if(w)w.addEventListener('click',()=>{if(WW.open)wwClose();else wwOpen(false)})}
addEventListener('keydown',e=>{if(e.key==='Tab'&&!busy){e.preventDefault();if(WW.open)wwPick();else wwOpen(false)}else if(WW.open&&(e.key==='ArrowUp'||e.key==='ArrowDown')){const n=WW.list.length;WW.i=(WW.i+(e.key==='ArrowUp'?-1:1)+n)%n;wwDraw();e.preventDefault()}else if(WW.open&&e.key==='Escape')wwClose()});
