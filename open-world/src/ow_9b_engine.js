// ================= OPEN WERELD: motorgeluid per voertuig (auto met versnellingen, brommer tweetakt, slippende banden)
let ENG=null;
function engBuild(){const o1=AC.createOscillator(),o2=AC.createOscillator(),o3=AC.createOscillator(),sh=AC.createWaveShaper(),f=AC.createBiquadFilter(),bp=AC.createBiquadFilter(),am=AC.createGain(),lfo=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain(),hi=AC.createGain();
  o1.type='sawtooth';o2.type='square';o3.type='sawtooth';lfo.type='sine';
  const cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*2.4)}sh.curve=cv;
  f.type='lowpass';f.Q.value=2.2;bp.type='bandpass';bp.Q.value=3;
  const m2=AC.createGain();m2.gain.value=.55;
  o1.connect(sh);o2.connect(m2).connect(sh);sh.connect(f);o3.connect(bp).connect(hi).connect(f);hi.gain.value=0;
  // ronken: de toon gaat op en neer op het ritme van de cilinders
  am.gain.value=.7;lfo.connect(lg).connect(am.gain);lg.gain.value=.3;f.connect(am).connect(g);g.gain.value=0;g.connect(SFX);
  for(const o of [o1,o2,o3,lfo])o.start();
  // banden die gieren bij een drift
  const ns=AC.createBufferSource();ns.buffer=NOISE;ns.loop=true;const nb=AC.createBiquadFilter(),ng=AC.createGain();nb.type='bandpass';nb.frequency.value=1900;nb.Q.value=6;ng.gain.value=0;ns.connect(nb).connect(ng).connect(SFX);ns.start();
  ENG={o1,o2,o3,f,bp,hi,lfo,lg,g,ng,nb,gear:1,rpm:900,dip:0}}
const GEARS=[0,5,10,15,20,26,40];
function owEngine(dt){if(!AC||!NOISE)return;if(!ENG)engBuild();const t=now(),c=P.car,E=ENG;
  if(!c||busy||TITLE.on){E.g.gain.setTargetAtTime(0,t,.12);E.ng.gain.setTargetAtTime(0,t,.1);return}
  const K=vkOf(c),sp=Math.abs(c.speed),thr=Math.max(0,-inp.y),kind=c.kind||'car';
  if(kind==='fiets'){E.g.gain.setTargetAtTime(0,t,.12);E.ng.gain.setTargetAtTime(0,t,.1);return}
  let rpm,fire,vol,cut,buzz;
  if(kind==='brommer'){// tweetakt: hoog, snerpend, schakelt niet
    const k=Math.min(1,sp/(K.top*.8));rpm=2600+k*6200+thr*900;fire=rpm/60;vol=.026+thr*.014+k*.008;cut=900+k*1800+thr*700;buzz=.55}
  else{// auto: vier cilinders, versnellingen
    let gi=1;while(gi<GEARS.length-1&&sp>GEARS[gi])gi++;if(gi>E.gear&&thr>.2){E.dip=.12;E.pop=1}E.gear=gi;
    const lo=GEARS[gi-1],hi=GEARS[gi],k=Math.min(1,(sp-lo)/(hi-lo));rpm=(gi===1&&sp<1?850:1300+k*3800)+thr*500;
    const big=kind==='tractor'||kind==='van'||kind==='dig',sport=kind==='sport'||c.police;if(big)rpm*=.7;if(sport)rpm*=1.12;
    fire=rpm/30;vol=.022+thr*.016+Math.min(.01,sp*.0005);cut=320+thr*900+rpm*.12;buzz=sport?.25:.08}
  E.rpm+=(rpm-E.rpm)*Math.min(1,dt*(E.dip>0?3:8));if(E.dip>0){E.dip-=dt;vol*=.45}
  const fq=kind==='brommer'?E.rpm/60:E.rpm/30;
  E.o1.frequency.setTargetAtTime(fq,t,.04);E.o2.frequency.setTargetAtTime(fq/2,t,.04);E.o3.frequency.setTargetAtTime(fq*2.01,t,.04);E.bp.frequency.setTargetAtTime(fq*3,t,.05);E.hi.gain.setTargetAtTime(buzz,t,.1);
  E.lfo.frequency.setTargetAtTime(kind==='brommer'?fq/4:fq/4,t,.05);E.lg.gain.setTargetAtTime(kind==='brommer'?.22:.3,t,.1);
  E.f.frequency.setTargetAtTime(cut,t,.06);E.g.gain.setTargetAtTime(vol*3.2*(K.two?1.1:1),t,.08);
  // terugslag bij schakelen of gas los op hoge toeren
  if(E.pop||(kind!=='brommer'&&thr<.05&&E.lastThr>.6&&E.rpm>3500)){E.pop=0;if(Math.random()<.6)engPop()}E.lastThr=thr;
  // gierende banden
  const slip=c.va===undefined?0:Math.abs(((c.a-c.va)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);const sq=K.two?0:Math.max(0,Math.min(1,(slip-.18)*2))*Math.min(1,sp/10);
  E.ng.gain.setTargetAtTime(sq*.09,t,.06);E.nb.frequency.setTargetAtTime(1500+sp*30,t,.1)}
function engPop(){const t=now(),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;f.type='lowpass';f.frequency.value=600;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f).connect(g).connect(SFX);s.start(t,Math.random()*.5,.15)}
