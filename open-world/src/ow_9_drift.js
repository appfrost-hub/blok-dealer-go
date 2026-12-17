// ================= OPEN WERELD: rijden en driften met punten
// Sturen: de auto heeft een richting (c.a) en een rijrichting (c.va). Gewoon rijden = veel grip (strak door de bocht).
// Driften (✕/A op de controller, spatie op het toetsenbord, DRIFT-knop op de gsm): weinig grip, de auto glijdt zijwaarts.
const DR={on:false,pts:0,t:0,calm:0,el:null};
function owSteer(c,K,st,dt){
  const sp=Math.abs(c.speed),two=!!K.two;if(c.va===undefined)c.va=c.a;
  const drift=DR.on&&!two&&sp>6;
  // sturen: rustiger bij hoge snelheid, wel genoeg om strak een bocht te nemen
  let rate=K.turn*(1+Math.min(.7,sp/12))*Math.min(1,sp/2.5+.15);if(drift)rate*=1.75;
  if(Math.abs(st)>.08)c.a+=st*rate*dt*(c.speed<0?-1:1);
  // grip: rijrichting volgt de neus van de auto
  let slip=((c.a-c.va)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
  if(c.speed<0){c.va=c.a;slip=0}
  const grip=drift?1.4:(two?14:10);c.va+=slip*Math.min(1,grip*dt);
  if(Math.abs(slip)>1.35)c.va=c.a-Math.sign(slip)*1.35; // niet helemaal rondtollen
  if(drift)c.speed*=Math.pow(.86,dt); // driften kost wat snelheid
  driftScore(c,Math.abs(slip),sp,dt);
  return c.va}
function driftScore(c,slip,sp,dt){
  if(!DR.el){DR.el=document.createElement('div');DR.el.id='owDrift';DR.el.style.cssText='position:fixed;z-index:4;left:50%;top:calc(max(8px,env(safe-area-inset-top)) + 70px);transform:translateX(-50%);font:16px var(--px);color:#ffcf3f;text-shadow:0 3px 0 #000;pointer-events:none;display:none;text-align:center';document.body.appendChild(DR.el)}
  if(slip>.22&&sp>6){DR.t+=dt;DR.calm=0;const mul=1+Math.floor(DR.t/2);DR.pts+=slip*sp*dt*6*mul;
    const h=`DRIFT ${Math.round(DR.pts)}<br><span style="font-size:11px">×${mul}${DR.t>=3?' · LANGE DRIFT!':''}</span>`;if(DR.el.dataset.h!==h){DR.el.dataset.h=h;DR.el.innerHTML=h}DR.el.style.display='block'}
  else if(DR.t>0){DR.calm+=dt;if(DR.calm>.7||sp<4)driftEnd(false)}}
function driftEnd(lost){if(DR.t<=0)return;const pts=Math.round(DR.pts),long=DR.t>=3;DR.t=0;DR.pts=0;DR.calm=0;
  if(DR.el){DR.el.style.display='none';DR.el.dataset.h=''}
  if(lost){if(pts>40)toast('Drift verloren! ('+pts+' punten weg)',true);return}
  if(pts<40)return;const o=S.ow;o.driftTot=(o.driftTot||0)+pts;const best=pts>(o.driftBest||0);if(best)o.driftBest=pts;
  if(long){S.rep+=1;hud();FX.level()}
  toast(`Drift: ${pts} punten${long?' · +1 respect':''}${best?' · NIEUW RECORD!':''}`)}
// bij een botsing tijdens een drift ben je de punten kwijt
function owDriftCrash(){if(DR.t>0)driftEnd(true)}
// bediening
addEventListener('keydown',e=>{if(e.key===' '&&P.car){DR.on=true;e.preventDefault()}});
addEventListener('keyup',e=>{if(e.key===' ')DR.on=false});
{const a=$('bA');if(a){const b=document.createElement('button');b.className='gb';b.id='bD';b.textContent='DRIFT';b.style.cssText='right:4px;bottom:146px;width:70px;height:56px;border-radius:14px;font-size:13px;background:#1e88e5;display:none';a.parentNode.appendChild(b);
  const on=e=>{e.preventDefault();DR.on=true;b.classList.add('on')},off=()=>{DR.on=false;b.classList.remove('on')};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off)}}
function driftUi(){const b=$('bD');if(!b)return;const show=!!(P.car&&!vkOf(P.car).two&&!busy);if((b.style.display!=='none')!==show)b.style.display=show?'block':'none';if(!P.car){DR.on=DR.on&&false;if(DR.t>0)driftEnd(false)}}
