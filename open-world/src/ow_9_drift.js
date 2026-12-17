// ================= OPEN WERELD: rijden en driften met punten
// Sturen: de auto heeft een richting (c.a) en een rijrichting (c.va). Gewoon rijden = veel grip (strak door de bocht).
// Driften (✕/A op de controller, spatie op het toetsenbord, DRIFT-knop op de gsm): weinig grip, de auto glijdt zijwaarts.
const DR={on:false,auto:0,pts:0,t:0,calm:0,el:null,chain:0,chainT:0,mul:1,kick:0};
// Gecontroleerde drift: je stuurt de rijrichting door de bocht, de neus hangt schuin naar binnen.
// Hoe harder je stuurt, hoe schuiner. Gas geven houdt je snelheid, loslaten remt de slide af.
function owSteer(c,K,st,dt){
  const sp=Math.abs(c.speed),two=!!K.two,thr=Math.max(0,-inp.y);if(c.va===undefined)c.va=c.a;
  if(c.speed<0){c.va=c.a;DR.auto=0}
  // zelf in een slide gaan: vol sturen met vol gas op hoge snelheid (zonder knop)
  if(!two&&!DR.on&&sp>15&&Math.abs(st)>.85&&thr>.6){DR.kick+=dt;if(DR.kick>.35)DR.auto=.6}else DR.kick=Math.max(0,DR.kick-dt*2);
  if(DR.auto>0)DR.auto-=dt;
  const drift=(DR.on||DR.auto>0)&&!two&&sp>5&&c.speed>0;
  let slip=((c.a-c.va)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
  if(drift){
    if(!c.dr){c.dr=1;if(Math.abs(slip)<.2)c.a+=(Math.sign(st)||Math.sign(slip)||1)*.28} // inzet: kontje uit
    // de rijrichting volgt het stuur: zo neem je de bocht
    const turn=K.turn*1.15*Math.min(1,sp/8);c.va+=st*turn*dt;
    // de neus: gewenste hoek volgt het stuur, maar blijft binnen veilige grenzen
    const maxA=DR.on?.95:.45;let want=Math.abs(st)>.1?st*maxA:Math.sign(slip)*Math.min(Math.abs(slip),.3);
    // muur vooruit? dan helpt de wagen recht te trekken
    const ax=c.x+Math.cos(c.va)*6,az=c.z+Math.sin(c.va)*6;if(blocked(ax,az,1))want*=.4;
    c.a+=((c.va+want)-c.a)*Math.min(1,dt*4.5);
    c.speed*=Math.pow(thr>.3?.96:.82,dt);}
  else{c.dr=0;
    let rate=K.turn*(1+Math.min(.7,sp/12))*Math.min(1,sp/2.5+.15);
    if(Math.abs(st)>.08)c.a+=st*rate*dt*(c.speed<0?-1:1);
    slip=((c.a-c.va)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
    // grip komt vloeiend terug (geen schok na een drift)
    const grip=two?14:(Math.abs(slip)>.3?5:10);c.va+=slip*Math.min(1,grip*dt)}
  slip=((c.a-c.va)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
  if(Math.abs(slip)>1.3){c.va=c.a-Math.sign(slip)*1.3;slip=Math.sign(slip)*1.3}
  // mini-turbo na een goede drift
  if(c.boost>0){c.boost-=dt;if(thr>.2)c.speed+=9*dt}
  driftScore(c,Math.abs(slip),sp,dt);
  return c.va}
function driftScore(c,slip,sp,dt){
  if(!DR.el){DR.el=document.createElement('div');DR.el.id='owDrift';DR.el.style.cssText='position:fixed;z-index:4;left:50%;top:calc(max(8px,env(safe-area-inset-top)) + 70px);transform:translateX(-50%);font:16px var(--px);color:#ffcf3f;text-shadow:0 3px 0 #000;pointer-events:none;display:none;text-align:center';document.body.appendChild(DR.el)}
  if(slip>.2&&sp>6){if(DR.t===0&&DR.chainT<=0){DR.chain=0;DR.mul=1}DR.t+=dt;DR.calm=0;DR.chainT=1.6;
    const ang=Math.min(1,slip/.9);DR.mul=Math.min(8,1+Math.floor((DR.chain+DR.t)/2));DR.pts+=(.4+ang)*sp*dt*5*DR.mul;
    const bar='▮'.repeat(Math.round(ang*8))+'▯'.repeat(8-Math.round(ang*8));
    const P0=DR.pts,ttl=P0>6000?'LEGENDE VAN GEEL!':P0>3000?'BEEST!':P0>1500?'ZALIG!':P0>500?'NETJES!':'';const h=`${ttl?`<div style="font-size:12px;color:#c6ff3d">${ttl}</div>`:''}DRIFT ${Math.round(DR.pts)}<br><span style="font-size:11px">×${DR.mul} · ${bar}${DR.chain+DR.t>=3?' · LANGE DRIFT!':''}</span>`;if(DR.el.dataset.h!==h){DR.el.dataset.h=h;DR.el.innerHTML=h}DR.el.style.display='block'}
  else{if(DR.t>0){DR.calm+=dt;if(DR.calm>.45||sp<4){DR.chain+=DR.t;DR.t=0;DR.calm=0;c.boost=Math.min(1.6,DR.chain*.25)}}
    else if(DR.chainT>0){DR.chainT-=dt;if(DR.chainT<=0||sp<3)driftEnd(false)}}}
function driftEnd(lost){const pts=Math.round(DR.pts),long=DR.chain+DR.t>=3;const had=DR.t>0||DR.chain>0;DR.t=0;DR.pts=0;DR.calm=0;DR.chain=0;DR.chainT=0;DR.mul=1;
  if(DR.el){DR.el.style.display='none';DR.el.dataset.h=''}if(!had)return;
  if(lost){if(pts>40)toast('Drift verloren! ('+pts+' punten weg)',true);return}
  if(pts<40)return;const o=S.ow;o.driftTot=(o.driftTot||0)+pts;const best=pts>(o.driftBest||0);if(best)o.driftBest=pts;
  const coins=Math.floor(pts/80);if(coins>0){S.coins+=coins}if(long){S.rep+=1;FX.level()}hud();
  toast(`Drift: ${pts} punten${coins?' · +'+coins+' munten':''}${long?' · +1 respect':''}${best?' · NIEUW RECORD!':''}`)}
// bij een botsing tijdens een drift ben je de punten kwijt
function owDriftCrash(){if(DR.t>0||DR.chain>0)driftEnd(true)}
// bediening
addEventListener('keydown',e=>{if(e.key===' '&&P.car){DR.on=true;e.preventDefault()}});
addEventListener('keyup',e=>{if(e.key===' ')DR.on=false});
{const a=$('bA');if(a){const b=document.createElement('button');b.className='gb';b.id='bD';b.textContent='DRIFT';b.style.cssText='right:4px;bottom:146px;width:70px;height:56px;border-radius:14px;font-size:13px;background:#1e88e5;display:none';a.parentNode.appendChild(b);
  const on=e=>{e.preventDefault();DR.on=true;b.classList.add('on')},off=()=>{DR.on=false;b.classList.remove('on')};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off)}}
function driftUi(){const b=$('bD');if(!b)return;const show=!!(P.car&&!vkOf(P.car).two&&!busy);if((b.style.display!=='none')!==show)b.style.display=show?'block':'none';if(!P.car){DR.on=false;if(DR.t>0||DR.chain>0)driftEnd(false)}}
