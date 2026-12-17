// ================= OPEN WERELD: Bassment (de muziekapp van de speler) in de game
// Radio "Bassment" (auto, oortjes) en een gsm-app die overal kan spelen (gsm-speaker).
// Nummers: bassment.json, elke 3 uur vernieuwd door .github/workflows/bassment.yml (tak bassment-data); terugval = de kopie in open-world/.
const BM={list:[],i:-1,hist:[],a:null,force:false,want:false,fails:0,last:'',loaded:false,url:'https://bassmentapp.github.io/Bassment/'};
async function bmLoad(){if(BM.loaded)return BM.loaded;BM.loaded=(async()=>{
  for(const u of ['https://raw.githubusercontent.com/appfrost-hub/blok-dealer-go/bassment-data/bassment.json?t='+Math.floor(Date.now()/6e5),'bassment.json']){
    try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)continue;const d=await r.json();const now=Date.now()/1000;BM.list=(d.n||[]).filter(x=>x.s&&(!x.e||x.e>now+120));if(BM.list.length)break}catch(e){}}})();return BM.loaded}
function bmAudio(){if(BM.a)return BM.a;const a=BM.a=new Audio();a.preload='auto';
  a.addEventListener('ended',()=>bmNext());a.addEventListener('error',()=>{if(!BM.want)return;if(++BM.fails<8)setTimeout(bmNext,300);else{BM.want=false;toast('Bassment: geen nummer kon spelen. Probeer later opnieuw.',true)}});
  a.addEventListener('playing',()=>{BM.fails=0;bmBar()});return a}
const bmGenre=x=>(x&&(x.k||(x.g&&x.g[0])))||'?';
// elke keer een ander genre, helemaal willekeurig welk; ook een ander label en geen recent nummer
function bmPick(){const L=BM.list;if(!L.length)return -1;const cur=bmGenre(BM.list[BM.i]),gs=[...new Set(L.map(bmGenre))].filter(g=>g!==cur&&g!==BM.lastG);const g=gs.length?gs[Math.random()*gs.length|0]:null;
  const pool=[];L.forEach((x,i)=>{if((!g||bmGenre(x)===g)&&x.l!==BM.last&&!BM.hist.includes(i))pool.push(i)});BM.lastG=cur;return pool.length?pool[Math.random()*pool.length|0]:Math.random()*L.length|0}
function bmPlay(i){const a=bmAudio(),x=BM.list[i];if(!x)return;if(BM.i>=0)BM.hist.push(BM.i);if(BM.hist.length>30)BM.hist.shift();BM.i=i;BM.last=x.l;a.src=x.s;bmVol();a.play().catch(()=>{});bmBar();if($('owPhone').classList.contains('on')&&BM.app)phoneApp('bass')}
function bmNext(){const i=bmPick();if(i>=0)bmPlay(i)}
function bmPrev(){const a=bmAudio();if(a.currentTime>5||!BM.hist.length){a.currentTime=0;return}const i=BM.hist.pop();BM.i=-1;bmPlay(i);BM.hist.pop()}
let BMV=(()=>{const v=parseFloat(localStorage.getItem('geelow_bmv'));return isNaN(v)?1:v})();
function bmSetV(v){BMV=Math.max(0,Math.min(1,Math.round(v*20)/20));try{localStorage.setItem('geelow_bmv',BMV)}catch(e){}bmVol();const r=$('bmV'),t=$('bmVt');if(r)r.value=Math.round(BMV*100);if(t)t.textContent=Math.round(BMV*100)+'%'}
function bmVol(){if(BM.a)BM.a.volume=SND.mus?Math.min(1,.95*SND.mv*BMV):0}
function bmBar(){const x=BM.list[BM.i],el=$('nowP');if(!x||!el||!BM.want)return;el.innerHTML=`<b>♪ ${esc(x.t||'')}</b><span>${esc(x.a||'')}${x.l?' · '+esc(x.l):''} · via Bassment</span>`;el.classList.add('on')}
// wordt elke 200 ms opgeroepen met de muziek die de game wil spelen; geeft terug wat de game zelf nog moet spelen
function owBass(cat){const want=!BM.hold&&!TITLE.on&&!$('dead').classList.contains('on')&&(BM.force||cat==='bassment');
  if(want&&!BM.loaded)bmLoad();
  if(want!==BM.want){BM.want=want;const a=bmAudio();if(want){if(BM.i<0||!a.src)bmNext();else a.play().catch(()=>{});bmBar()}else{a.pause();const el=$('nowP');if(el&&/via Bassment/.test(el.innerHTML))el.classList.remove('on')}}
  if(BM.want&&BM.list.length&&BM.i<0)bmNext();bmVol();
  return BM.want?null:cat}
function bassApp(b,back){BM.app=1;$('owPhT').textContent='BASSMENT';if(!BM.list.length)bmLoad().then(()=>{if(BM.app&&BM.list.length&&$('owPhone').classList.contains('on'))bassApp(b,back)});const x=BM.list[BM.i];
  b.innerHTML=back+`<div style="background:#f1efe8;color:#111;border:2px solid #000;padding:10px;font:16px var(--vt)">
    <div style="font:11px var(--px);letter-spacing:1px">BASSMENT <span style="background:#c6ff3d;padding:0 4px">IN GEEL</span></div>
    ${x?`${x.c?`<img src="${esc(x.c)}" alt="" onerror="this.style.display='none'" style="width:100%;aspect-ratio:1;object-fit:cover;border:2px solid #000;margin-top:8px">`:''}<div style="font:bold 20px var(--vt);margin-top:6px">${esc(x.t||'')}</div><div>${esc(x.a||'')}${x.l?' · '+esc(x.l):''}${x.y?' · '+esc(x.y):''}</div><div style="opacity:.7">${x.k?'<b>'+esc(x.k)+'</b> · ':''}${(x.g||[]).map(esc).join(' · ')}${x.b?' · '+x.b+' bpm':''}</div>`
      :`<p>${BM.list.length?'Druk op afspelen voor een nummer uit Bassment.':'Bassment laden...'}</p>`}
  </div>
  <div style="display:flex;align-items:center;gap:6px;margin-top:8px;font:15px var(--vt);color:#fff">🔉<button class="btn ghost" id="bmVm" style="width:auto;padding:4px 10px">−</button>
    <input type="range" id="bmV" min="0" max="100" step="5" value="${Math.round(BMV*100)}" style="flex:1;accent-color:#c6ff3d">
    <button class="btn ghost" id="bmVp" style="width:auto;padding:4px 10px">+</button><span id="bmVt" style="min-width:42px;text-align:right">${Math.round(BMV*100)}%</span></div>
  <div class="col" style="margin-top:8px"><button class="btn" id="bmPP">${BM.want&&BM.a&&!BM.a.paused?'⏸ Pauze':'▶ Afspelen'}</button>
  <button class="btn ghost" id="bmN">⏭ Volgende</button><button class="btn ghost" id="bmP">⏮ Vorige</button>
  <button class="btn ghost" id="bmA">Bassment-app openen</button></div>
  <p style="font:15px var(--vt);color:#c3b6d4">Afspelen hier = via de gsm-speaker, overal. In een auto of met oortjes speelt de radio ook Bassment.</p>
  `;
  b.querySelectorAll('[data-app]').forEach(e=>e.onclick=()=>{BM.app=0;phoneApp(e.dataset.app)});
  $('bmPP').onclick=()=>{audio();if(BM.want&&BM.a&&!BM.a.paused){BM.force=false;BM.hold=true}else{BM.force=true;BM.hold=false}setTimeout(()=>bassApp(b,back),250)};
  $('bmN').onclick=()=>{audio();BM.hold=false;BM.force=BM.force||!BM.want;bmNext()};$('bmP').onclick=()=>{audio();bmPrev()};
  $('bmA').onclick=()=>window.open(BM.url,'_blank');
  $('bmV').oninput=e=>bmSetV(e.target.value/100);$('bmVm').onclick=()=>bmSetV(BMV-.1);$('bmVp').onclick=()=>bmSetV(BMV+.1);
}
$('owRadio').addEventListener('click',()=>{BM.hold=false});
{const b=$('owRadio');if(b)b.textContent='📻 BASSMENT'}
// ---------- nieuwe versie online? Dan één keer vanzelf herladen (gsm's houden oude bestanden lang bij)
const OWVER='/*@@VER@@*/';
function owVerCheck(){fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{v=v.trim();if(!v||v===OWVER||OWVER.length!==10)return;const k='owReload'+v;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1);
  if(typeof S!=='undefined'&&ready&&!MS.id&&!WANT.on)try{save()}catch(e){}location.reload()}).catch(()=>{})}
owVerCheck();addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&(TITLE.on||busy))owVerCheck()});
