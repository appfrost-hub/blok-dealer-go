// ================= OPEN WERELD 1: kern (toestand, instellingen, tijd, weer, plekken, menu's)
// Nieuw in "De Zilveren Klok". Bestaande spelregels blijven; dit bouwt erop verder.
function rng32(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function withSeed(seed,fn){const o=Math.random;Math.random=rng32(seed);try{return fn()}finally{Math.random=o}}
function owDef(){return{v:1,day:1,hour:16.5,wx:'clear',wxT:3,done:{},f:{},pos:null,cloth:{},owned:{},vup:{},props:{},col:{fv:{},gr:{},bv:{}},clues:{},msgs:[],gram:[],wijk:{},kassa:0,payDay:1,bench:0,ending:null,best:{},hint:0,ride:'brommer',started:false,playT:0,news:0}}
function owState(){if(!S.ow||typeof S.ow!=='object')S.ow=owDef();const d=owDef();for(const k in d)if(S.ow[k]===undefined)S.ow[k]=d[k];return S.ow}
function owBeforeSave(){const o=owState();if(ready&&!P.in&&!P.car&&!MS.id)o.pos=[Math.round(P.x*10)/10,Math.round(P.z*10)/10]}
const OWS={q:'auto',sub:1,vox:1,wx:1,spd:1,shake:1,vd:1.5,csens:1,cinv:0,crec:1,asens:.8,csm:1,aa:1};try{Object.assign(OWS,JSON.parse(localStorage.getItem('geelow_set')||'{}'))}catch(e){}
function owSetSave(){try{localStorage.setItem('geelow_set',JSON.stringify(OWS))}catch(e){}owQuality()}
const MOB=(matchMedia&&matchMedia('(pointer:coarse)').matches)||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
const DYN={pr:1,max:1,min:.55,acc:0,n:0,fast:0,t0:performance.now()};
// beeldkwaliteit: 'auto' past de resolutie vanzelf aan zodat het spel vlot blijft (vooral op gsm)
function owQuality(){const q=OWS.q,dpr=devicePixelRatio||1;DYN.max=q==='low'?Math.min(dpr,.75):q==='high'?Math.min(dpr,2):q==='mid'?Math.min(dpr,1.25):Math.min(dpr,MOB?1.1:1.5);DYN.min=q==='high'?DYN.max:Math.min(DYN.max,MOB?.5:.65);DYN.pr=DYN.max;R.setPixelRatio(DYN.pr);size();
  OWT.fogFar=((q==='low'||(q==='auto'&&MOB))?125:q==='high'?240:195)*(OWS.vd||1.5);if(RAIN){scene.remove(RAIN);RAIN=null}owShadows()}
// echte schaduwen: op pc standaard, op gsm alleen bij 'Hoog'
let SHAD=null;
function owShadows(){const q=OWS.q,on=q==='high'||(!MOB&&q!=='low');if(SHAD===on)return;SHAD=on;
  R.shadowMap.enabled=on;R.shadowMap.type=THREE.PCFSoftShadowMap;moon.castShadow=on;
  if(on){const sz=MOB?1024:2048,c=moon.shadow.camera;moon.shadow.mapSize.set(sz,sz);c.left=c.bottom=-48;c.right=c.top=48;c.near=1;c.far=260;c.updateProjectionMatrix();moon.shadow.bias=-.0006;moon.shadow.normalBias=.06;if(moon.shadow.map){moon.shadow.map.dispose();moon.shadow.map=null}}
  scene.traverse(o=>{if(o.material){const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(x=>x.needsUpdate=true)}});shadTag()}
function shadTag(){if(!SHAD)return;scene.traverse(o=>{if(!o.isMesh||o.userData._sh)return;o.userData._sh=1;const m=o.material;if(!m||m.isMeshBasicMaterial||m.transparent||m.fog===false||o.isSprite)return;
  const g=o.geometry;if(g&&!g.boundingSphere)g.computeBoundingSphere();const big=g&&g.boundingSphere&&g.boundingSphere.radius*Math.max(o.scale.x,o.scale.z)>120;o.receiveShadow=true;o.castShadow=!big})}
setInterval(shadTag,2500);
function dynRes(){const nw=performance.now(),dt=(nw-DYN.t0)/1000;DYN.t0=nw;if(OWS.q==='high'||document.hidden||dt>.5)return;DYN.acc+=dt;DYN.n++;if(DYN.acc<2)return;const fps=DYN.n/DYN.acc;DYN.acc=0;DYN.n=0;DYN.fps=fps;
  if(fps<45&&DYN.pr>DYN.min){DYN.pr=Math.max(DYN.min,DYN.pr-(fps<30?.2:.1));R.setPixelRatio(DYN.pr);size();DYN.fast=0}else if(fps>57&&DYN.pr<DYN.max){if(++DYN.fast>=3){DYN.fast=0;DYN.pr=Math.min(DYN.max,DYN.pr+.05);R.setPixelRatio(DYN.pr);size()}}else DYN.fast=0}

// ---------- extra stijl en schermen (in dezelfde pixelstijl als de rest)
(function(){const st=document.createElement('style');st.textContent=`
#owObj{display:none;background:rgba(20,16,25,.92);border:3px solid #ffcf3f;box-shadow:0 0 0 2px #000;padding:4px 10px;font:19px/1.1 var(--vt);color:#f6f1ff;max-width:calc(var(--vw)*94);text-align:center}
#owObj b{color:#ffcf3f;font:9px var(--px);display:block;margin-bottom:2px}
#owObj i{font-style:normal;color:#ff9be0}
#owClock{position:fixed;z-index:2;right:max(10px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 272px);width:76px;text-align:center;font:9px/1.5 var(--px);color:#ffcf3f;background:rgba(20,16,25,.85);border:3px solid #000;pointer-events:none}
#owMenuB,#owPhoneB{position:fixed;z-index:3;left:max(10px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + 190px);width:46px;height:46px;border:3px solid #000;background:#3d3050;color:#ffcf3f;font:16px var(--px);box-shadow:0 4px 0 #000;cursor:pointer}
#owPhoneB{top:calc(max(8px,env(safe-area-inset-top)) + 244px);font-size:20px}
#owDlg{position:fixed;z-index:12;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 8px);width:min(560px,calc(var(--vw)*96));background:#1f1829;border:4px solid #ffcf3f;box-shadow:0 0 0 3px #000;padding:10px 14px 12px;display:none;cursor:pointer}
#owDlg.on{display:block}#owDlg h4{margin:0 0 4px;font:10px var(--px);color:#ffcf3f}#owDlg p{margin:0;font:23px/1.15 var(--vt);color:#f6f1ff}#owDlg small{display:block;text-align:right;font:16px var(--vt);color:#c3b6d4;margin-top:4px}
#owDlg .ch{display:flex;flex-direction:column;gap:8px;margin-top:10px}
#owBox{position:fixed;inset:0;z-index:14;display:none;align-items:center;justify-content:center;background:rgba(10,6,14,.72);padding:16px}
#owBox.on{display:flex}#owBox .bx{width:min(520px,100%);max-height:calc(var(--vh)*90);overflow:auto;background:#1f1829;border:4px solid #3d3050;box-shadow:0 0 0 3px #000;padding:16px;touch-action:pan-y;user-select:text}
#owBox h2{color:#ffcf3f;margin:0 0 10px}#owBox p{margin:6px 0;font:21px/1.2 var(--vt);color:#f6f1ff}#owBox .muted{color:#c3b6d4}
#owBox .col{display:flex;flex-direction:column;gap:8px;margin-top:12px}#owBox .btn{width:100%}
#owBox .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#owBox .item{border:2px solid #3d3050;padding:8px;background:#141019;font:19px/1.15 var(--vt)}#owBox .item b{color:#ffcf3f;font:9px/1.6 var(--px);display:block}
#owBox .done{opacity:.55}
#owBox select{font:18px var(--vt);background:#141019;color:#f6f1ff;border:2px solid #3d3050;padding:4px}
#owTitle{position:fixed;inset:0;z-index:13;display:none;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(max(16px,env(safe-area-inset-top)) + 20px) 16px calc(max(16px,env(safe-area-inset-bottom)) + 16px);background:linear-gradient(rgba(10,6,14,.7),rgba(10,6,14,.35) 35%,rgba(10,6,14,.9))}
#owTitle.on{display:flex}#owTitle h1{font:clamp(18px,calc(var(--vw)*6),34px)/1.3 var(--px);color:#8ee05a;text-align:center;text-shadow:0 4px 0 #000}#owTitle h1 span{display:block;color:#ffcf3f;font-size:.62em;margin-top:6px}
#owTitle .col{display:flex;flex-direction:column;gap:10px;width:min(340px,calc(var(--vw)*90))}#owTitle .btn{width:100%;min-height:52px}
#owTitle small{font:16px var(--vt);color:#c3b6d4;text-align:center}
#owBars{position:fixed;inset:0;z-index:9;pointer-events:none;display:none}#owBars.on{display:block}#owBars:before,#owBars:after{content:'';position:fixed;left:0;right:0;height:calc(var(--vh)*11);background:#000}#owBars:before{top:0}#owBars:after{bottom:0}
#owBoss{position:fixed;z-index:3;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 230px);width:min(320px,calc(var(--vw)*80));display:none;text-align:center;font:9px var(--px);color:#ff4a5e}
#owBoss div{height:12px;border:3px solid #000;background:#141019;margin-top:3px}#owBoss i{display:block;height:100%;background:#ff4a5e}
#owRain{position:fixed;inset:0;z-index:1;pointer-events:none;background:rgba(40,50,70,0);transition:background 2s}
#owFlash{position:fixed;inset:0;z-index:8;pointer-events:none;background:#fff;opacity:0;transition:opacity .15s}
#owGame{position:fixed;inset:0;z-index:16;display:none;align-items:center;justify-content:center;background:rgba(8,5,12,.86);padding:14px}
#owGame.on{display:flex}#owGame .bx{width:min(460px,100%);background:#1f1829;border:4px solid #ffcf3f;box-shadow:0 0 0 3px #000;padding:14px;text-align:center}
#owGame h2{color:#ffcf3f;margin:0 0 8px}#owGame p{font:21px/1.2 var(--vt);margin:6px 0}
#owGame .arena{position:relative;height:240px;background:#141019;border:3px solid #3d3050;margin:10px 0;overflow:hidden;touch-action:none}
#owGame .tg{position:absolute;width:52px;height:52px;margin:-26px;border-radius:50%;border:3px solid #000;cursor:pointer;display:grid;place-items:center;font:20px var(--vt)}
#owGame .meter{position:relative;height:30px;border:3px solid #000;background:#3a2448;margin:12px 0}#owGame .meter i{position:absolute;top:0;bottom:0;width:6px;background:#fff}#owGame .meter u{position:absolute;top:0;bottom:0;background:rgba(142,224,90,.55)}
#owCred{position:fixed;inset:0;z-index:18;display:none;background:#000;overflow:hidden}#owCred.on{display:block}
#owCred .roll{position:absolute;left:0;right:0;text-align:center;color:#f6f1ff;font:22px/1.5 var(--vt);padding:0 20px}
#owCred h2{color:#ffcf3f;font:12px/2 var(--px);margin-top:28px}#owCred h1{color:#8ee05a;font:22px/1.4 var(--px)}
#owPhone{position:fixed;z-index:15;right:max(10px,env(safe-area-inset-right));bottom:calc(max(10px,env(safe-area-inset-bottom)) + 8px);width:min(330px,calc(var(--vw)*92));height:min(560px,calc(var(--vh)*78));display:none;flex-direction:column;background:#141019;border:6px solid #000;border-radius:26px;box-shadow:0 0 0 3px #3d3050,0 20px 40px rgba(0,0,0,.6);overflow:hidden}
#owPhone.on{display:flex}#owPhone .ph{padding:10px 14px;background:#1f1829;display:flex;justify-content:space-between;align-items:center;font:9px var(--px);color:#ffcf3f}
#owPhone .pb{flex:1;overflow:auto;padding:10px;touch-action:pan-y;user-select:text}#owPhone .apps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#owPhone .app{aspect-ratio:1;border:3px solid #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:8px var(--px);color:#fff;cursor:pointer}#owPhone .app span{font-size:26px}
#owPhone .msg{border:2px solid #3d3050;background:#1f1829;padding:8px;margin-bottom:8px;font:19px/1.15 var(--vt)}#owPhone .msg b{color:#ffcf3f;font:8px/1.8 var(--px);display:block}
#owPhone .post{border-bottom:2px dashed #3d3050;padding:8px 2px;font:19px/1.15 var(--vt)}#owPhone .post b{color:#8ee05a}#owPhone .post small{display:block;color:#c3b6d4;font-size:16px}
#owRadio{position:fixed;z-index:3;left:50%;transform:translateX(-50%);top:calc(max(8px,env(safe-area-inset-top)) + 150px);display:none;background:#3d3050;color:#ffcf3f;border:3px solid #000;font:9px var(--px);padding:6px 10px;cursor:pointer}
`;document.head.appendChild(st);
const add=h=>{const d=document.createElement('div');d.innerHTML=h;while(d.firstChild)document.body.appendChild(d.firstChild)};
add(`<div id="owRain"></div><div id="owFlash"></div><div id="owBars"></div><div id="owClock">--:--</div><button id="owMenuB" aria-label="Menu">☰</button><button id="owPhoneB" aria-label="Telefoon">📱</button><button id="owRadio">📻 RADIO</button>
<div id="owBoss"><span id="owBossN"></span><div><i id="owBossI"></i></div></div>
<div id="owDlg" role="dialog"><h4 id="owDlgN"></h4><p id="owDlgT"></p><div class="ch" id="owDlgC"></div><small id="owDlgH">tik om verder te gaan ▶</small></div>
<div id="owBox"><div class="bx" id="owBoxC"></div></div><div id="owTitle"></div><div id="owGame"><div class="bx" id="owGameC"></div></div><div id="owCred"><div class="roll" id="owCredR"></div></div>
<div id="owPhone"><div class="ph"><span id="owPhT">GEELFOON</span><button class="btn" id="owPhX" style="min-height:30px;padding:0 10px">✕</button></div><div class="pb" id="owPhB"></div></div>`);
document.querySelector('.top').insertAdjacentHTML('beforeend','<div id="owObj"></div>');
})();
const owBox=(html,cls)=>{const b=$('owBox');$('owBoxC').innerHTML=html;b.classList.add('on');return $('owBoxC')};
const owBoxClose=()=>$('owBox').classList.remove('on');
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])}
function fmtMoney(n){return Math.round(n).toLocaleString('nl-BE')}

// ---------- tijd en weer
const OWT={fogFar:200,rain:0,wet:0,fog:0,cloud:0,flash:0,thunder:0,day:0};
let RAIN=null;
function owTime(dt){const o=S.ow;o.hour+=dt/120*OWS.spd;o.playT+=dt;if(o.hour>=24){o.hour-=24;o.day++;owNewDay()}
  o.wxT-=dt/120*OWS.spd;if(o.wxT<=0&&!MS.lockWx){o.wxT=rnd(4,10);const r=Math.random();o.wx=!OWS.wx?'clear':r<.45?'clear':r<.68?'cloudy':r<.88?'rain':'fog'}}
function owNewDay(){const o=S.ow;let inc=0;for(const k in o.props)if(o.props[k])inc+=PROPS.find(p=>p.id===k)?.inc||0;if(inc){o.kassa+=inc;owMsg('Boekhouder Fons','Uw panden brachten vandaag '+inc+' munten op. Op te halen in de kassa van Frituur Moeke.')}
  if(owDow()===3)owGram('Markt Geel','Woensdag = markt! Kraampjes op de Markt tot 13 u. Kaas, kippen en kousen.',1)}
const owDow=()=>((S.ow.day-1)%7+7)%7; // 0=maandag
const DAYN=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
const hhmm=h=>String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor((h%1)*60)).padStart(2,'0');
function dayness(h){if(h<5||h>21.5)return 0;if(h<7)return (h-5)/2;if(h>19.5)return 1-(h-19.5)/2;return 1}
function duskness(h){const a=Math.max(0,1-Math.abs(h-6.3)/1.3),b=Math.max(0,1-Math.abs(h-20.2)/1.4);return Math.max(a,b)}
let SKYT=0;const _c1=new THREE.Color(),_c2=new THREE.Color(),_c3=new THREE.Color(),_c4=new THREE.Color(),_cw=new THREE.Color(0xfff4e8),_cg=new THREE.Color(0x6a6450),_cm=new THREE.Color(0xffb070),_cn=new THREE.Color(0xfff1d8);
function owSky(dt){
  const o=S.ow,h=o.hour,day=dayness(h),dusk=duskness(h),ins=!!P.in;
  const wR=o.wx==='rain'?1:0,wF=o.wx==='fog'?1:0,wC=o.wx==='cloudy'?.6:o.wx==='rain'?.9:o.wx==='fog'?.7:0;
  const k=Math.min(1,dt*.15);OWT.rain+=(wR-OWT.rain)*k;OWT.fog+=(wF-OWT.fog)*k;OWT.cloud+=(wC-OWT.cloud)*k;OWT.wet+=((OWT.rain>.3?1:0)-OWT.wet)*Math.min(1,dt*(OWT.rain>.3?.08:.01));OWT.day=day;
  if(sky){const u=sky.material.uniforms;if(u){u.day.value=day*(1-OWT.cloud*.25);u.dusk.value=dusk;u.cloud.value=OWT.cloud*.85}const mn=sky.children.find(c=>c.userData.moon);if(mn)mn.visible=day<.5&&OWT.cloud<.6}
  SKYT-=dt;const heavy=SKYT<=0;if(heavy)SKYT=.2;
  if(heavy){const fc=_c1.setHex(0x3a2244).lerp(_c2.setHex(0xb8c6d8),day).lerp(_c3.setHex(0xd09070),dusk*.5).lerp(_c4.setHex(0x8a8e96).multiplyScalar(.4+day*.6),OWT.cloud*.6);
  if(!ins){scene.fog.color.copy(fc);scene.background.copy(fc)}
  const far=OWT.fogFar*(1-OWT.fog*.72)*(1-OWT.rain*.25);scene.fog.far=far;scene.fog.near=Math.min(far*.35,90*(1-OWT.fog*.6));
  const cf=ins?400:Math.max(110,far+25);if(Math.abs(cam.far-cf)>6){cam.far=cf;cam.updateProjectionMatrix();if(sky)sky.scale.setScalar(Math.min(1,cf*.92/320))}
  HEMI.intensity=1.0+day*.55-OWT.cloud*.2*day;HEMI.color.setHex(0xa89ad0).lerp(_cw,day);HEMI.groundColor.setHex(0x3a2d46).lerp(_cg,day);
  moon.intensity=.55+day*(.75-OWT.cloud*.5);moon.color.setHex(0xbcc6ff).lerp(dusk>.3?_cm:_cn,day);if(SHAD){HEMI.intensity*=.8;moon.intensity*=1.35}
  const sa=(h-6)/12*Math.PI;moon.position.set(Math.cos(sa)*-80+P.x,Math.max(25,Math.sin(Math.abs(sa))*90),30+P.z);moon.target.position.set(P.x,0,P.z);moon.target.updateMatrixWorld();
  R.toneMappingExposure=1.05+day*.08;
  const night=1-day;for(const m of WINMATS)m.emissiveIntensity=.15+.8*night;
  if(LAMPS.bulb){LAMPS.bulb.visible=night>.25||OWT.fog>.5;LAMPS.pool.visible=night>.4}
  plight.intensity=.25+.85*night;
  if(ASPH){const w=OWT.wet;ASPH.specular.setRGB(.25*w,.27*w,.32*w);ASPH.color.setHex(0x34313c).multiplyScalar(1-.35*w)}
  {const rb=`rgba(40,50,70,${(OWT.rain*.12+OWT.fog*.08).toFixed(2)})`;if(OWT.rb!==rb){OWT.rb=rb;$('owRain').style.background=rb}}}
  // regen
  if(!RAIN){const N=MOB||OWS.q==='low'?600:1400,pos=new Float32Array(N*6);RAIN=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xaab8d0,transparent:true,opacity:.55,depthWrite:false}));RAIN.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));RAIN.frustumCulled=false;RAIN.userData.d=[];for(let i=0;i<N;i++)RAIN.userData.d.push([rnd(-30,30),rnd(0,26),rnd(-30,30)]);scene.add(RAIN)}
  RAIN.visible=OWT.rain>.05&&!ins;if(RAIN.visible){const a=RAIN.geometry.attributes.position.array,D=RAIN.userData.d,n=Math.floor(D.length*Math.min(1,OWT.rain));for(let i=0;i<D.length;i++){const d=D[i];d[1]-=dt*24;if(d[1]<0){d[1]+=26;d[0]=rnd(-30,30);d[2]=rnd(-30,30)}const j=i*6;if(i<n){const x=P.x+d[0],z=P.z+d[2];a[j]=x;a[j+1]=d[1];a[j+2]=z;a[j+3]=x+.06;a[j+4]=d[1]+.7;a[j+5]=z+.02}else a[j+1]=a[j+4]=-50}RAIN.geometry.attributes.position.needsUpdate=true}
  // onweer
  if(OWT.rain>.7&&!ins){OWT.thunder-=dt;if(OWT.thunder<=0){OWT.thunder=rnd(14,40);$('owFlash').style.opacity=.5;setTimeout(()=>$('owFlash').style.opacity=0,120);setTimeout(()=>bang(.9,.35),rnd(500,1800))}}
  // klok
  const el=$('owClock');const txt=hhmm(h)+'<br>'+DAYN[owDow()].slice(0,2).toUpperCase()+' '+({clear:'☀',cloudy:'☁',rain:'☂',fog:'≋'})[S.ow.wx];if(el.dataset.t!==txt){el.dataset.t=txt;el.innerHTML=txt}
}

// ---------- plekken in Geel
const LOC={},ROOMPOS={},ROOMBUILD={},ROOMOPEN={};
function freeNear(x,z,r0=0){for(let r=r0;r<40;r+=1.2)for(let k=0;k<12;k++){const a=k/12*6.283+r,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(inW(px,pz,3)&&!blocked(px,pz,.7)&&!wet(px,pz,.5))return{x:px,z:pz}}return{x,z}}
function centroidOf(list,name){const e=list.find(b=>b.n===name);if(!e)return null;const p=e.q||e.p.map(v=>v/10);if(!p.length)return null;let x=0,z=0;for(let i=0;i<p.length;i+=2){x+=p[i];z+=p[i+1]}return{x:x/(p.length/2),z:z/(p.length/2)}}
function streetPt(name,near){let best=null,bd=1e9;for(const s of named){if(s.n!==name||(LOCONLY&&s.o))continue;const x=(s.x1+s.x2)/2,z=(s.z1+s.z2)/2,d=near?Math.hypot(x-near.x,z-near.z):-s.len;if(d<bd){bd=d;best={x,z,s}}}if(!best)return null;const s=best.s,o=SWE(s.w)-.7,nx=-(s.z2-s.z1)/s.len,nz=(s.x2-s.x1)/s.len;return freeNear(best.x+nx*o,best.z+nz*o)}
function owLocs(){LOCONLY=true;try{owLocs2()}finally{LOCONLY=false}}
function owLocs2(){
  const mk={x:M.markt[0]/10,z:M.markt[1]/10};LOC.markt=freeNear(mk.x,mk.z);
  const ch=(n,fb)=>{const c=centroidOf(M.church,n)||centroidOf(M.bld,n);return c?freeNear(c.x,c.z,4):fb};
  LOC.kerk=ch('Sint-Dimpnakerk',LOC.markt);LOC.amands=ch('Sint-Amandskerk',LOC.markt);LOC.station=ch('Station Geel',LOC.markt);LOC.stadhuis=ch('Stadhuis Geel',LOC.markt);LOC.werft=ch('CC De Werft',LOC.markt);
  LOC.hosp=freeNear(M.hosp[0]/10,M.hosp[1]/10);
  LOC.flyover=BRG?{x:BRG.cx,z:BRG.cz}:LOC.markt;
  LOC.werf=BRG?freeNear(BRG.cx-BRG.uz*24+BRG.ux*35,BRG.cz+BRG.ux*24+BRG.uz*35):LOC.markt;
  LOC.onderbrug=BRG?freeNear(BRG.cx-BRG.uz*13,BRG.cz+BRG.ux*13):LOC.markt;
  withSeed(77,()=>{
    LOC.frituur=roadSpot(28,55,mk);LOC.kleren=streetPt('Nieuwstraat')||roadSpot(60,120,mk);LOC.seppe=streetPt('Pas')||roadSpot(120,200,mk);
    LOC.rita=streetPt('Kollegestraat',LOC.markt)||roadSpot(80,150,mk);LOC.kollege=streetPt('Kollegestraat')||roadSpot(150,250,mk);LOC.lode=streetPt('Gasthuisstraat')||roadSpot(120,220,mk);
    LOC.stationsplein=streetPt('Stationsplein')||LOC.station;LOC.laar=streetPt('Laar')||roadSpot(300,450,mk);LOC.diest=streetPt('Diestseweg')||roadSpot(250,400,mk);
    LOC.molseweg=streetPt('Molseweg',{x:1300,z:-40})||roadSpot(300,500,mk);LOC.depot=roadSpot(0,90,{x:2120,z:-120});LOC.boer=roadSpot(0,120,{x:1350,z:120});
    LOC.bos={x:1150,z:-300};LOC.bunker=freeNear(1160,-305);LOC.gunther=freeNear(mk.x+18,mk.z+12);LOC.jef=streetPt('Werft')||roadSpot(150,260,mk);
    LOC.taxi=LOC.stationsplein;LOC.brommerkoning=streetPt('Logen')||roadSpot(300,500,mk);LOC.woonzorg=streetPt('Lindenhof')||roadSpot(300,500,mk);LOC.voetbal=streetPt('Eegden')||roadSpot(250,450,mk);
    LOC.snack=streetPt('Stationsstraat')||roadSpot(150,260,mk);LOC.bank=streetPt('Markt',mk)||LOC.markt;LOC.tuin=LOC.kerk?freeNear(LOC.kerk.x-18,LOC.kerk.z-14):LOC.markt;LOC.spoorkamer=LOC.station?freeNear(LOC.station.x+30,LOC.station.z+10):LOC.markt;
  });
  for(const k in LOC)if(!LOC[k]||isNaN(LOC[k].x))LOC[k]={...LOC.markt};
}
const LOCN={markt:'de Markt',kerk:'de Sint-Dimpnakerk',amands:'de Sint-Amandskerk',station:'het station',stadhuis:'het stadhuis',werft:'De Werft',hosp:'het ziekenhuis',flyover:'de fly-over',werf:'de bouwwerf',onderbrug:'onder de fly-over',frituur:'Frituur Moeke',kleren:'Kleerkast Kempen',seppe:'Seppe\'s werkplaats',rita:'Tante Rita',kollege:'de Kollegestraat',lode:'Meester Lode',stationsplein:'het Stationsplein',depot:'het depot van Kempenrijk',boer:'de boerderij van Staf',bos:'het Kempens bos',bunker:'de bunker'};
const L=k=>typeof k==='string'?LOC[k]:typeof k==='function'?k():k;

// ---------- markeringen (lichtzuilen, iconen, minikaart)
const MARKS=[];
function beamTex(col){return canvasTex(16,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,col);c.fillStyle=g;c.fillRect(0,0,16,128)})}
const BEAMT={};
function mark(p,col='#ffcf3f',icon='',opt={}){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(opt.r||1.6,opt.r||1.6,opt.h||14,16,1,true),new THREE.MeshBasicMaterial({map:BEAMT[col]||(BEAMT[col]=beamTex(col)),transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));b.position.y=(opt.h||14)/2;g.add(b);
  const ring=new THREE.Mesh(new THREE.RingGeometry((opt.r||1.6)-.25,opt.r||1.6,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,depthWrite:false}));ring.position.y=.2;g.add(ring);
  if(icon){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,128,c=>{c.fillStyle='#000';c.beginPath();c.arc(64,64,58,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(64,64,50,0,7);c.fill();c.fillStyle='#141019';c.font='64px Bungee,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(icon,64,68)}),depthTest:false,fog:false}));s.scale.set(2.2,2.2,1);s.position.y=4.2;s.renderOrder=5;g.add(s);g.userData.spr=s}
  const P0=L(p);g.position.set(P0.x,gy(P0.x,P0.z),P0.z);scene.add(g);const m={g,col,icon,x:P0.x,z:P0.z,map:opt.map!==false,big:!!opt.big,lbl:opt.lbl||''};MARKS.push(m);return m}
function unmark(m){if(!m)return;scene.remove(m.g);const i=MARKS.indexOf(m);if(i>=0)MARKS.splice(i,1)}
function markTick(t){for(const m of MARKS){if(m.g.userData.spr)m.g.userData.spr.position.y=4.2+Math.sin(t*2.2+m.x)*.25;const d=Math.hypot(m.x-P.x,m.z-P.z);m.g.visible=d<260&&!P.in;m.g.children[0].material.opacity=Math.min(1,d/14)}}

// ---------- dialogen met ondertitels en stem
let DLG=null;
function say(lines,done){if(!lines.length)return done&&done();DLG={lines:lines.slice(),done,i:0};$('owDlg').classList.add('on');dlgShow()}
function dlgShow(){const [who,txt]=DLG.lines[DLG.i];const nx=DLG.lines[DLG.i+1];if(nx)voxPre(nx[1]);$('owDlgN').textContent=who;$('owDlgT').textContent=txt;$('owDlgC').innerHTML='';$('owDlgH').style.display='';if(OWS.vox&&who!=='Robke'&&who!==''&&!who.startsWith('📱'))speak(who,txt);else if(OWS.vox&&who==='Robke')speak('Robke',txt)}
function dlgNext(){if(!DLG||DLG.choice)return;DLG.i++;if(DLG.i>=DLG.lines.length){const d=DLG.done;DLG=null;$('owDlg').classList.remove('on');voxStop();d&&d()}else dlgShow()}
$('owDlg').addEventListener('click',e=>{if(e.target.closest('button'))return;dlgNext()});
addEventListener('keydown',e=>{if(DLG&&!DLG.choice&&(e.key===' '||e.key==='Enter'||e.key.toLowerCase()==='e')){e.stopImmediatePropagation();dlgNext()}},true);
function ask(who,q,opts,cb){DLG={lines:[[who,q]],i:0,choice:true};$('owDlg').classList.add('on');$('owDlgN').textContent=who;$('owDlgT').textContent=q;$('owDlgH').style.display='none';if(OWS.vox)speak(who,q);
  const c=$('owDlgC');c.innerHTML=opts.map((o,i)=>`<button class="btn${o.red?' red':''}" data-i="${i}">${esc(o.t)}</button>`).join('');c.querySelectorAll('button').forEach(b=>b.onclick=()=>{DLG=null;$('owDlg').classList.remove('on');cb(+b.dataset.i)})}

// ---------- telefoonberichten en Geelgram
function owMsg(from,txt,silent){S.ow.msgs.unshift({from,txt,d:S.ow.day,h:hhmm(S.ow.hour)});S.ow.msgs.length=Math.min(S.ow.msgs.length,40);if(!silent){toast('📱 Bericht van '+from);blip(1320)}PHONE.badge=1;$('owPhoneB').textContent='📱•'}
function owGram(who,txt,silent){S.ow.gram.unshift({who,txt,d:S.ow.day,likes:Math.floor(rnd(2,90))});S.ow.gram.length=Math.min(S.ow.gram.length,40);if(!silent)PHONE.badge=1}
const PHONE={badge:0};
