// ================= OPEN WERELD: Bassment (de muziekapp van de speler) in de game
// Radiozender "Bassment FM" (auto, oortjes) en een gsm-app die overal kan spelen (gsm-speaker).
// Nummers: bassment.json, elke 3 uur vernieuwd door .github/workflows/bassment.yml (tak bassment-data); terugval = de kopie in open-world/.
const BM={list:[],i:-1,hist:[],a:null,force:false,want:false,fails:0,last:'',loaded:false,url:'https://bassmentapp.github.io/Bassment/'};
async function bmLoad(){if(BM.loaded)return BM.loaded;BM.loaded=(async()=>{
  for(const u of ['https://raw.githubusercontent.com/appfrost-hub/blok-dealer-go/bassment-data/bassment.json?t='+Math.floor(Date.now()/6e5),'bassment.json']){
    try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)continue;const d=await r.json();const now=Date.now()/1000;BM.list=(d.n||[]).filter(x=>x.s&&(!x.e||x.e>now+120));if(BM.list.length)break}catch(e){}}})();return BM.loaded}
function bmAudio(){if(BM.a)return BM.a;const a=BM.a=new Audio();a.preload='auto';
  a.addEventListener('ended',()=>bmNext());a.addEventListener('error',()=>{if(!BM.want)return;if(++BM.fails<8)setTimeout(bmNext,300);else{BM.want=false;toast('Bassment: geen nummer kon spelen. Probeer later opnieuw.',true)}});
  a.addEventListener('playing',()=>{BM.fails=0;bmBar()});return a}
function bmPick(){const L=BM.list;if(!L.length)return -1;for(let k=0;k<20;k++){const i=Math.random()*L.length|0;if(L[i].l!==BM.last&&!BM.hist.includes(i))return i}return Math.random()*L.length|0}
function bmPlay(i){const a=bmAudio(),x=BM.list[i];if(!x)return;if(BM.i>=0)BM.hist.push(BM.i);if(BM.hist.length>30)BM.hist.shift();BM.i=i;BM.last=x.l;a.src=x.s;bmVol();a.play().catch(()=>{});bmBar();if($('owPhone').classList.contains('on')&&BM.app)phoneApp('bass')}
function bmNext(){const i=bmPick();if(i>=0)bmPlay(i)}
function bmPrev(){const a=bmAudio();if(a.currentTime>5||!BM.hist.length){a.currentTime=0;return}const i=BM.hist.pop();BM.i=-1;bmPlay(i);BM.hist.pop()}
function bmVol(){if(BM.a)BM.a.volume=SND.mus?Math.min(1,.95*SND.mv):0}
function bmBar(){const x=BM.list[BM.i],el=$('nowP');if(!x||!el||!BM.want)return;el.innerHTML=`<b>♪ ${esc(x.t||'')}</b><span>${esc(x.a||'')}${x.l?' · '+esc(x.l):''} · via Bassment</span>`;el.classList.add('on')}
// wordt elke 200 ms opgeroepen met de muziek die de game wil spelen; geeft terug wat de game zelf nog moet spelen
function owBass(cat){const want=!BM.hold&&!TITLE.on&&!$('dead').classList.contains('on')&&(BM.force||cat==='bassment');
  if(want&&!BM.loaded)bmLoad();
  if(want!==BM.want){BM.want=want;const a=bmAudio();if(want){if(BM.i<0||!a.src)bmNext();else a.play().catch(()=>{});bmBar()}else{a.pause();const el=$('nowP');if(el&&/via Bassment/.test(el.innerHTML))el.classList.remove('on')}}
  if(BM.want&&BM.list.length&&BM.i<0)bmNext();bmVol();
  return BM.want?null:cat}
function bassApp(b,back){BM.app=1;$('owPhT').textContent='BASSMENT';if(!BM.list.length)bmLoad().then(()=>{if(BM.app&&BM.list.length&&$('owPhone').classList.contains('on'))bassApp(b,back)});const x=BM.list[BM.i],lk=S.ow.bmLike||(S.ow.bmLike=[]),liked=x&&lk.some(y=>y.s===x.s);
  b.innerHTML=back+`<div style="background:#f1efe8;color:#111;border:2px solid #000;padding:10px;font:16px var(--vt)">
    <div style="font:11px var(--px);letter-spacing:1px">BASSMENT <span style="background:#c6ff3d;padding:0 4px">IN GEEL</span></div>
    ${x?`${x.c?`<img src="${esc(x.c)}" alt="" onerror="this.style.display='none'" style="width:100%;aspect-ratio:1;object-fit:cover;border:2px solid #000;margin-top:8px">`:''}<div style="font:bold 20px var(--vt);margin-top:6px">${esc(x.t||'')}</div><div>${esc(x.a||'')}${x.l?' · '+esc(x.l):''}${x.y?' · '+esc(x.y):''}</div><div style="opacity:.7">${(x.g||[]).map(esc).join(' · ')}${x.b?' · '+x.b+' bpm':''}</div>`
      :`<p>${BM.list.length?'Druk op afspelen voor een nummer uit Bassment.':'Bassment laden...'}</p>`}
  </div>
  <div class="col" style="margin-top:8px"><button class="btn" id="bmPP">${BM.want&&BM.a&&!BM.a.paused?'⏸ Pauze':'▶ Afspelen'}</button>
  <button class="btn ghost" id="bmN">⏭ Volgende</button><button class="btn ghost" id="bmP">⏮ Vorige</button>
  ${x?`<button class="btn ghost" id="bmL">${liked?'♥ Bewaard':'♡ Bewaren'}</button><button class="btn ghost" id="bmO">Pagina van het nummer openen</button>`:''}
  <button class="btn ghost" id="bmA">Bassment-app openen</button></div>
  <p style="font:15px var(--vt);color:#c3b6d4">Afspelen hier = via de gsm-speaker, overal. In een auto of met oortjes kies je ook de zender Bassment FM.</p>
  ${lk.length?`<p style="font:9px var(--px);color:#ffcf3f">BEWAARD (${lk.length})</p>`+lk.slice(-15).reverse().map((y,i)=>`<button class="btn ghost" data-bml="${esc(y.s)}" style="width:100%;margin-bottom:6px;text-align:left">♥ ${esc(y.t||'')} · ${esc(y.a||'')}</button>`).join(''):''}`;
  b.querySelectorAll('[data-app]').forEach(e=>e.onclick=()=>{BM.app=0;phoneApp(e.dataset.app)});
  $('bmPP').onclick=()=>{audio();if(BM.want&&BM.a&&!BM.a.paused){BM.force=false;BM.hold=true}else{BM.force=true;BM.hold=false}setTimeout(()=>bassApp(b,back),250)};
  $('bmN').onclick=()=>{audio();BM.hold=false;BM.force=BM.force||!BM.want;bmNext()};$('bmP').onclick=()=>{audio();bmPrev()};
  if(x){$('bmL').onclick=()=>{if(liked)S.ow.bmLike=lk.filter(y=>y.s!==x.s);else lk.push({t:x.t,a:x.a,l:x.l,s:x.s,u:x.u,c:x.c});save();bassApp(b,back)};$('bmO').onclick=()=>window.open(x.u,'_blank')}
  $('bmA').onclick=()=>window.open(BM.url,'_blank');
  b.querySelectorAll('[data-bml]').forEach(e=>e.onclick=()=>{const y=lk.find(q=>q.s===e.dataset.bml);let i=BM.list.findIndex(q=>q.s===y.s||q.u===y.u);if(i<0){BM.list.push(y);i=BM.list.length-1}BM.force=true;BM.hold=false;bmPlay(i)})}
$('owRadio').addEventListener('click',()=>{BM.hold=false});
RADIO.splice(RADIO.length-1,0,{id:'bassment',n:'Bassment FM',cat:'bassment'});
// ---------- nieuwe versie online? Dan één keer vanzelf herladen (gsm's houden oude bestanden lang bij)
const OWVER='/*@@VER@@*/';
function owVerCheck(){fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{v=v.trim();if(!v||v===OWVER||OWVER.length!==10)return;const k='owReload'+v;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1);
  if(typeof S!=='undefined'&&ready&&!MS.id&&!WANT.on)try{save()}catch(e){}location.reload()}).catch(()=>{})}
owVerCheck();addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&(TITLE.on||busy))owVerCheck()});
