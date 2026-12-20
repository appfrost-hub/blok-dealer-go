{
'use strict';
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
function hash(i,j,k=0){let h=(i*374761393+j*668265263+k*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295}
const PRICE=10;

// ================= gegevens
const RAR={c:{n:'gewoon',w:10,col:'#bba9c8'},u:{n:'apart',w:5,col:'#6fd3ff'},r:{n:'zeldzaam',w:2,col:'#ff9be0'},l:{n:'legendarisch',w:.6,col:'#ffcf3f'}};
const STRAINS=[
 {id:'mist',n:'Brusselse Mist',t:'Hybride',thc:18,f:'aards, citrus',r:'c',col:'#9fd86b'},
 {id:'kanaal',n:'Kanaalkush',t:'Indica',thc:21,f:'diesel, peper',r:'c',col:'#6fa84b'},
 {id:'frietkot',n:'Frietkot Haze',t:'Sativa',thc:19,f:'zout, citroen',r:'c',col:'#d8e05a'},
 {id:'kriek',n:"Oma's Kriek",t:'Hybride',thc:17,f:'kers, zoet',r:'c',col:'#e0607a'},
 {id:'tram',n:'Tram 4 Express',t:'Sativa',thc:22,f:'munt, metaal',r:'u',col:'#5ad0c0'},
 {id:'blok',n:'Blokparty OG',t:'Indica',thc:23,f:'dennen, aarde',r:'u',col:'#4f9a3a'},
 {id:'wafel',n:'Groene Wafel',t:'Hybride',thc:20,f:'vanille, suiker',r:'u',col:'#c9b05a'},
 {id:'schelde',n:'Scheldewater Skunk',t:'Indica',thc:22,f:'skunk, zilt',r:'u',col:'#5a8fa8'},
 {id:'glue',n:'Nachtwinkel Glue',t:'Indica',thc:25,f:'koffie, chocolade',r:'r',col:'#a06cd5'},
 {id:'dream',n:'Dikke Mist Dream',t:'Sativa',thc:24,f:'bes, bloem',r:'r',col:'#7b8cff'},
 {id:'lantaarn',n:'Kapotte Lantaarn',t:'Sativa',thc:26,f:'mango, rook',r:'r',col:'#ff9a3c'},
 {id:'leeuw',n:'Gouden Leeuw',t:'Hybride',thc:28,f:'honing, citrus',r:'l',col:'#ffcf3f'}
];
const DEALERS=[
 {n:'Kenny',hood:'#e0453a',skin:'#e8b48a',cap:1,hi:['Yo, kom ne keer hier.','Rustig, rustig. Wat zoekt ge?'],bye:'Ge hebt mij nie gezien he.'},
 {n:'Youssef',hood:'#1fa39a',skin:'#a8754e',cap:1,hi:['Wesh, ge zoekt iets? Ik heb alles.','Kom, kom, niet te lang blijven staan.'],bye:'Yallah, bslama!'},
 {n:'Tante Rita',hood:'#9b4fd6',skin:'#f0c4a0',cap:0,hi:['Dag schatteke, ge ziet er moe uit.','Ik heb nog iets van mijn eigen balkon.'],bye:'En groeten aan uw moeder!'},
 {n:'Bilal',hood:'#3a3a8f',skin:'#8a5a38',cap:1,hi:['Ge laat mij wachten, broer.','Mijn broer, ik heb vers binnen.'],bye:'Inshallah tot morgen.'},
 {n:'Dikke Jos',hood:'#3d9a48',skin:'#d9a07a',cap:1,hi:['Ik sta hier al sinds 6 uur, koopt ge iets of nie?','Allez, snel, de flikken komen zo.'],bye:'Ciao, ciao.'},
 {n:'Rachid',hood:'#7a5230',skin:'#a06a44',cap:0,hi:['Labas? Alles goed met u?','Ik heb de beste uit de Rif.'],bye:'Beslama, khoya.'},
 {n:'Glenn',hood:'#f08a2a',skin:'#f2c8a8',cap:0,hi:['Manneke, moet ge iets?','Vers van de kweek, echt waar.'],bye:'Salut he.'},
 {n:'Hamza',hood:'#c22a52',skin:'#c99067',cap:1,hi:['Kijk hier. Beste prijs van Geel.','Snel, snel! Wat moet ge hebben?'],bye:'Wollah, tot de volgende.'},
 {n:'Wout',hood:'#2a6fd6',skin:'#f0d0b8',cap:1,hi:['Gast, ik heb nog drie zakskes.','Allee, doe ne keer rap.'],bye:'Doeg!'},
 {n:'Karim',hood:'#2a8f4a',skin:'#9a6a44',cap:0,hi:['Salam, wat is de move?','Kies maar, ik heb tijd.'],bye:'Hamdoulilah, merci.'},
 {n:'Seppe',hood:'#e8c22a',skin:'#f2c8a8',cap:1,hi:['Ik sta hier maar twee minuten, dus kies.','Mijn brommer draait nog, zeg het maar.'],bye:'Vroem!'},
 {n:'Ayoub',hood:'#555c6e',skin:'#b07a50',cap:1,hi:['Psst, khoya. Hier.','Zachte prijs voor u vandaag.'],bye:'Bslama!'},
 {n:'Jens',hood:'#169c3c',skin:'#f0c8a8',cap:0,hi:['Jaja, ik ben het, Jens. Wa moet ge?','Super spul, ik zweer het op mijn moto.'],bye:'Later, maat.'},
 {n:'Nordin',hood:'#e05aa0',skin:'#8a5a38',cap:1,hi:['Ewa, ge zoekt iets speciaal?','Mijn neef heeft dit meegebracht.'],bye:'Selama!'},
 {n:'Stijn',hood:'#7a7a7a',skin:'#f2d2bc',cap:0,hi:['Hé, rustig. Ik ken u van ergens.','Ik heb nog het beste van de week.'],bye:'Tot in de Kollegestraat.'},
 {n:'Zakaria',hood:'#d6452f',skin:'#a8754e',cap:1,hi:['Wollah, dit is topkwaliteit.','Kom, ik maak u een goede prijs.'],bye:'Yallah, ciao!'}
];
const KLANTEN=[['Sofie','#6fd3ff','#f2d2bc'],['Anas','#4fa0d0','#a8754e'],['Lotte','#5a8fd0','#f0d0b8'],['Fatima','#7ac0e0','#a06a44'],['Ilias','#3e8ac0','#c99067'],['Nadia','#5ab0e0','#8a5a38'],['Wim','#4a7ab0','#f2c8a8'],['Imane','#6ab8d8','#a8754e'],['Soufiane','#3a6aa8','#9a6a44'],['Jana','#5aa0c8','#f0d0b0'],['Bram','#4a90c0','#e8b48a'],['Thomas','#68b0e0','#f2c8a8']];
const EFF={Sativa:{k:'Turbobenen',d:'Je loopt 50% sneller.',sp:1.5,mag:1.3,x:1},Indica:{k:'Muntmagneet',d:'Munten vliegen naar je toe, maar je loopt wat trager.',sp:.85,mag:7,x:1},Hybride:{k:'Beetje van alles',d:'Iets sneller en een kleine muntmagneet.',sp:1.2,mag:4,x:1},L:{k:'Gouden roes',d:'Sneller, magneet en elke munt telt dubbel.',sp:1.3,mag:6,x:2}};
const WEAP={
 pistol:{n:'Pistool',rep:10,dmg:34,rate:.42,range:26,acc:.8,ammo:[12,10]},
 uzi:{n:'Uzi',rep:30,dmg:15,rate:.09,range:22,acc:.6,ammo:[40,15]},
 shotgun:{n:'Shotgun',rep:50,dmg:75,rate:.95,range:13,acc:.92,ammo:[8,15]},
 sniper:{n:'Sniper',rep:80,dmg:120,rate:1.3,range:60,acc:.97,ammo:[6,25]},
 bazooka:{n:'Bazooka',rep:120,dmg:260,rate:1.8,range:55,acc:1,ammo:[2,60]}
};
const MAXL=60,xpFor=l=>l<=1?0:Math.round(15*Math.pow(l-1,1.7));
const ROMAN=['','I','II','III','IV','V','VI','VII'];
const UPG={walk:{n:'Loopsnelheid',d:'+5% sneller lopen'},stam:{n:'Uithouding',d:'+12% langer sprinten'},car:{n:'Autosnelheid',d:'+6% topsnelheid met auto\'s',lv:5}},UPMAX=10;
const tierMax=()=>Math.min(6,Math.floor(level()/10)+1),wt=id=>S.wtier[id]||1;
function wstat(id){const w=WEAP[id],t=wt(id);return{...w,n:w.n+(t>1?' Mk '+ROMAN[t]:''),dmg:Math.round(w.dmg*(1+.35*(t-1))),range:Math.round(w.range*(1+.12*(t-1))),acc:Math.min(.97,w.acc+.04*(t-1))}}
const ST=(k,v=1)=>{S.st[k]=(S.st[k]||0)+v};
const TRUST=[[0,'Nieuw','#bba9c8'],[2,'Bekende','#6fd3ff'],[4,'Vaste klant','#8ee05a'],[7,'Goede vriend','#ffcf3f'],[11,'Familie','#ff9be0']];
const tr=n=>S.trust[n]||0,trI=n=>{let i=0;TRUST.forEach((t,k)=>{if(tr(n)>=t[0])i=k});return i};
function trBar(n){const d=tr(n),i=trI(n),nx=TRUST[i+1];return `<div class="meta" style="margin-top:4px"><b style="color:${TRUST[i][2]}">${'♥'.repeat(i+1)}${'♡'.repeat(4-i)} ${TRUST[i][1]}</b> · ${d} deal${d===1?'':'s'}${nx?` · nog ${nx[0]-d} tot ${nx[1]}`:''}</div>`}
const effOf=s=>EFF[s.r==='l'?'L':s.t];

// ================= toestand
const S={coins:20,stash:{},found:{},spent:0,got:0,xp:0,earned:0,sold:0,smoked:0,rep:0,weapons:{},wcur:'',tool:0,deaths:0,arrests:0,pts:0,up:{walk:0,stam:0,car:0},st:{},bank:0,tut:0,wtier:{},jail:0,trust:{}};
const S0=JSON.parse(JSON.stringify(S));let SLOT=1;try{SLOT=+(localStorage.getItem('geelow_cur')||1)||1}catch(e){}
let _sv=null;try{_sv=JSON.parse(localStorage.getItem('geelow_s'+SLOT)||'null')}catch(e){}
if(_sv){Object.assign(S,_sv);S.up={walk:0,stam:0,car:0,...(_sv.up||{})};S.st=S.st||{};S.wtier=S.wtier||{};S.trust=S.trust||{};if(_sv.tut===undefined)S.tut=_sv.xp>0?99:0;if(_sv.pts===undefined)S.pts=level()-1}
let SAVEOK=false;const save=()=>{if(!SAVEOK)return;try{owBeforeSave();localStorage.setItem('geelow_s'+SLOT,JSON.stringify(S));localStorage.setItem('geelow_cur',SLOT)}catch(e){}};
function level(){let l=1;while(l<MAXL&&S.xp>=xpFor(l+1))l++;return l}
function addXp(n){const o=level();S.xp+=n;const l=level();if(l>o){S.pts+=l-o;if(l>=5&&o<5&&!S.tool&&!tool&&ready)makeTool();setTimeout(()=>{FX.level();toast(`Level ${l}! +${l-o} upgradepunt${l-o>1?'en':''} (zie Stash).`+(l===2?' Dealers hebben nu zeldzame strains.':l===3?' Legendarische strains ontgrendeld!':l===5?' Auto\'s stelen vrijgespeeld: zoek de slim jim, de gouden lichtstraal!':l%10===0?` Driss kan je wapens nu upgraden naar Mk ${ROMAN[tierMax()]}.`:''))},900)}save();hud()}
function allowed(){const l=level();return STRAINS.filter(s=>s.r==='c'||s.r==='u'||(s.r==='r'&&l>=2)||(s.r==='l'&&l>=3))}
function wpick(list){const tot=list.reduce((a,s)=>a+RAR[s.r].w,0);let v=Math.random()*tot;for(const s of list){v-=RAR[s.r].w;if(v<=0)return s}return list[0]}
const grams=()=>Object.values(S.stash).reduce((a,b)=>a+b,0);
let tt;function toast(t,bad){const el=$('toast');el.textContent=t;el.className='on'+(bad?' bad':'');clearTimeout(tt);tt=setTimeout(()=>el.className=bad?'bad':'',2200)}
function hud(){$('coins').textContent=S.coins;$('grams').textContent=grams()+' g';$('rep').textContent=S.rep;$('lvl').textContent='Lvl '+level();wpnUi()}

// ================= three.js
const cv=$('c');
const MOB0=(matchMedia&&matchMedia('(pointer:coarse)').matches)||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),NPCF=MOB0?.65:1;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:!MOB0,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const scene=new THREE.Scene();const SKY=0x1a1024;
scene.background=new THREE.Color(SKY);scene.fog=new THREE.Fog(0x3a2244,55,200);
const cam=new THREE.PerspectiveCamera(52,1,1,400);
const HEMI=new THREE.HemisphereLight(0xa89ad0,0x3a2d46,1.15);scene.add(HEMI);
const moon=new THREE.DirectionalLight(0xbcc6ff,.55);moon.position.set(-40,80,30);scene.add(moon);
const plight=new THREE.PointLight(0xffd9a0,1.1,26);scene.add(plight);
const ROTD=()=>document.documentElement.classList.contains('rot'),LW=()=>ROTD()?innerHeight:innerWidth,LH=()=>ROTD()?innerWidth:innerHeight;
function TP(e){return ROTD()?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}
function size(){const w=LW(),h=LH();R.setSize(w,h,false);postSize(w,h);cam.aspect=w/h;cam.fov=w<h?64:50;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const MAT=c=>new THREE.MeshLambertMaterial({color:c});
function geo(p,c,u){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));if(c&&c.length)g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));if(u&&u.length)g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return g}
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}

// ================= wereld
let HALF=1000,M=null,EXT=null,EXTS=[],BB=[-1000,-1000,1000,1000],BRG=null,WG=new Map();
let GEELR=null;const inW=(x,z,m,old)=>(!old&&GEELR&&x>GEELR[0]+m&&x<GEELR[2]-m&&z>GEELR[1]+m&&z<GEELR[3]-m)||(Math.abs(x)<HALF-m&&Math.abs(z)<HALF-m)||(EXT&&x>EXT[0]&&x<EXT[2]-m&&z>EXT[1]+m&&z<EXT[3]-m)||EXTS.some(r=>x>r[0]+m&&x<r[2]-m&&z>r[1]+m&&z<r[3]-m);
// brug (fly-over): hoogte langs de as, 0 buiten de brug
function bh(x,z){const B=BRG;if(!B)return 0;const dx=x-B.cx,dz=z-B.cz,l=-dx*B.uz+dz*B.ux;if(Math.abs(l)>B.hw)return 0;const a=Math.abs(dx*B.ux+dz*B.uz);if(a>=B.span+B.ramp)return 0;if(a<=B.span)return B.h;const f=1-(a-B.span)/B.ramp;return B.h*f*f*(3-2*f)}
const onBr=(x,z)=>bh(x,z)>.12;
function brWall(x,z,r){const B=BRG;if(!B)return false;const dx=x-B.cx,dz=z-B.cz,l=Math.abs(-dx*B.uz+dz*B.ux),a=Math.abs(dx*B.ux+dz*B.uz);if(a>=B.span+B.ramp||l<B.hw-r-.05||l>B.hw+r+.6)return false;const f=a<=B.span?1:1-(a-B.span)/B.ramp;return B.h*f*f*(3-2*f)>.7}
function wet(x,z,r){const L=WG.get(Math.floor(x/GS)+','+Math.floor(z/GS));if(!L)return false;let hit=false;
  for(const w of L){if(w.poly){const b=w.bb;if(x<b[0]-r||x>b[2]+r||z<b[1]-r||z>b[3]+r)continue;if(inPoly(x,z,w.poly)){hit=true;break}}else if(segD(w,x,z)<w.hw+r*.5){hit=true;break}}
  if(!hit)return false;const S=SEGG.get(Math.floor(x/20)+','+Math.floor(z/20));if(S)for(const sg of S)if(segD(sg,x,z)<sg.sw+.5)return false;return true}
const GS=20,grid=new Map(),segs=[],named=[];let segTot=0;
let PG=null,CG=null,LOCONLY=false; // voetgangers- en autograaf
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],yi=p[i+1],xj=p[j],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function bbox(p){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c,d]}
function blocked(x,z,r){
  if(!inW(x,z,r))return true;if(brWall(x,z,r)||wet(x,z,r))return true;if(typeof owRB==='function'&&owRB(x,z,r))return true;
  for(const [ox,oz] of [[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]]){
    const px=x+ox,pz=z+oz,list=grid.get(Math.floor(px/GS)+','+Math.floor(pz/GS));if(!list)continue;
    for(const p of list){const b=p.bb;if(px<b[0]||px>b[2]||pz<b[1]||pz>b[3])continue;if(inPoly(px,pz,p))return true}
  }
  return false;
}
function los(x1,z1,x2,z2){const d=Math.hypot(x2-x1,z2-z1),n=Math.ceil(d/1.5);for(let i=1;i<n;i++){const f=i/n;if(blocked(x1+(x2-x1)*f,z1+(z2-z1)*f,.1))return false}return true}
function roadSpot(minD=0,maxD=1e9,from=P){
  let pool=null;if(maxD<700){pool=segs.filter(s=>(!LOCONLY||!s.o)&&Math.hypot((s.x1+s.x2)/2-from.x,(s.z1+s.z2)/2-from.z)<maxD+15&&s.w>2);if(!pool.length)pool=null}
  for(let t=0;t<300;t++){
    let s;if(pool)s=pick(pool);else{const v=Math.random()*segTot;let lo=0,hi=segs.length-1;while(lo<hi){const mid=(lo+hi)>>1;if(segs[mid].cum<v)lo=mid+1;else hi=mid}s=segs[lo]}
    const f=Math.random(),off=s.c?(Math.random()<.5?-1:1)*(SWE(s.w)-.6):rnd(-1,1)*Math.max(0,s.w/2-1.2);
    const p={x:s.x1+(s.x2-s.x1)*f-(s.z2-s.z1)/s.len*off,z:s.z1+(s.z2-s.z1)*f+(s.x2-s.x1)/s.len*off};
    const d=Math.hypot(p.x-from.x,p.z-from.z);
    if(d>=minD&&d<=maxD&&inW(p.x,p.z,15)&&!onBr(p.x,p.z)&&!blocked(p.x,p.z,.6))return p;
  }
  return {x:from.x,z:from.z};
}
function streetAt(x,z){let best=null,bd=14;for(const s of named){const dx=s.x2-s.x1,dz=s.z2-s.z1,f=Math.max(0,Math.min(1,((x-s.x1)*dx+(z-s.z1)*dz)/(s.len*s.len))),d=Math.hypot(s.x1+dx*f-x,s.z1+dz*f-z);if(d<bd){bd=d;best=s.n}}return best}
function mkGraph(roads){const junc=new Map();roads.forEach((r,ri)=>{for(let i=0;i<r.p.length;i+=2){const k=r.p[i]+','+r.p[i+1];if(!junc.has(k))junc.set(k,[]);junc.get(k).push([ri,i/2])}});return{roads,junc}}
const inside=(x,z,m=20)=>inW(x,z,m);
function placeOn(e,gr,near){
  if(near){let best=null,bd=1e9;gr.roads.forEach((r,ri)=>{for(let i=0;i<r.p.length;i+=2){const x=r.p[i]/10,z=r.p[i+1]/10,d=Math.hypot(x-e.x,z-e.z);if(d<bd&&inside(x,z)){bd=d;best=[ri,i/2]}}});
    if(best){const n=gr.roads[best[0]].p.length/2;e.w=best[1]>0?{r:best[0],i:best[1]-1,dir:1}:{r:best[0],i:best[1]+1,dir:-1};if(n<2)e.w=null;return}}
  for(let t=0;t<200;t++){const ri=Math.floor(Math.random()*gr.roads.length),r=gr.roads[ri];if(r.p.length<4)continue;const x=r.p[0]/10,z=r.p[1]/10;if(!inside(x,z,40))continue;e.x=x;e.z=z;e.w={r:ri,i:0,dir:1};return}
}
function walk(e,gr,speed,dt){
  if(!e.w)return placeOn(e,gr,true);
  let rem=speed*dt;
  for(let g=0;g<4&&rem>0;g++){
    const r=gr.roads[e.w.r],ti=e.w.i+e.w.dir,tx=r.p[ti*2]/10,tz=r.p[ti*2+1]/10;
    if(tx===undefined||isNaN(tx)){placeOn(e,gr,true);return}
    const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);
    if(d>rem){e.x+=dx/d*rem;e.z+=dz/d*rem;e.a=Math.atan2(dz,dx);return}
    e.x=tx;e.z=tz;rem-=d;e.w.i=ti;
    const opts=(gr.junc.get(r.p[ti*2]+','+r.p[ti*2+1])||[]).filter(([ri])=>ri!==e.w.r);
    if(opts.length&&Math.random()<.6){const [ri,vi]=pick(opts);e.w.r=ri;e.w.i=vi}
    const rr=gr.roads[e.w.r],n=rr.p.length/2;
    const dirs=[1,-1].filter(dd=>{const k=e.w.i+dd;return k>=0&&k<n&&inside(rr.p[k*2]/10,rr.p[k*2+1]/10)});
    if(!dirs.length){placeOn(e,gr,false);return}
    e.w.dir=dirs.includes(e.w.dir)&&Math.random()<.97?e.w.dir:pick(dirs);
  }
}
function toward(e,tx,tz,speed,dt,r=.45){
  const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);if(d<.05)return;
  const base=Math.atan2(dz,dx),st=Math.min(d,speed*dt);
  for(const o of [0,.5,-.5,1,-1,1.5,-1.5]){const a=base+o,nx=e.x+Math.cos(a)*st,nz=e.z+Math.sin(a)*st;if(!blocked(nx,nz,r)){e.x=nx;e.z=nz;e.a=a;return}}
}

const lampPos=[],WINMATS=[],LAMPS={};let ASPH=null;
// ================= gevels: Vlaamse rijhuizen, getekend op canvas (512 px = 16 m breed x 12,8 m hoog, 4 verdiepingen van 3,2 m; onderaan = gelijkvloers)
function fGlass(c,x,y,w,h,k){const g=c.createLinearGradient(x,y,x+w*.4,y+h);g.addColorStop(0,'#5d7388');g.addColorStop(.45,'#2a3646');g.addColorStop(1,'#1a2028');c.fillStyle=g;c.fillRect(x,y,w,h);
  c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.moveTo(x+w*.15,y+h);c.lineTo(x+w*.55,y);c.lineTo(x+w*.75,y);c.lineTo(x+w*.35,y+h);c.fill();
  if(hash(x,y,k)<.35){c.fillStyle=['rgba(232,222,200,.55)','rgba(180,160,190,.5)','rgba(220,230,240,.5)'][Math.floor(hash(y,x,k)*3)];c.fillRect(x,y,w,h*.22)}}
function fWin(c,lit,x,y,w,h,o){o=o||{};const fr=o.fr||'#f2efe8';
  if(lit){if(hash(x,y,o.k||1)<.42){c.fillStyle=hash(y,x,5)<.5?'#ffcf7a':'#ffe6b0';c.fillRect(x,y,w,h)}return}
  if(o.lintel){c.fillStyle=o.lintel;c.fillRect(x-4,y-9,w+8,9)}
  c.fillStyle=fr;c.fillRect(x-3,y-3,w+6,h+6);fGlass(c,x,y,w,h,o.k||1);c.fillStyle=fr;
  if(o.cross!==false){c.fillRect(x+w/2-2,y,4,h);c.fillRect(x,y+h*.32,w,3)}
  c.fillStyle=o.sill||'#b9b4ac';c.fillRect(x-6,y+h+3,w+12,5);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-6,y+h+8,w+12,2)}
function fDoor(c,lit,x,w,col,k){const y=512-90;if(lit){if(hash(x,k,3)<.5){c.fillStyle='#ffd890';c.fillRect(x+6,y+6,w-12,22)}return}
  c.fillStyle='#e8e4dc';c.fillRect(x-4,y-4,w+8,94);c.fillStyle=col;c.fillRect(x,y,w,90);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x+5,y+34,w-10,24);c.fillRect(x+5,y+64,w-10,20);fGlass(c,x+6,y+6,w-12,22,k);c.fillStyle='#d8c070';c.fillRect(x+w-9,y+50,4,8)}
function fBrick(c,base,var1,mortar,rowH,bw){c.fillStyle=mortar;c.fillRect(0,0,512,512);for(let y=0,r=0;y<512;y+=rowH,r++)for(let x=(r%2)*bw/2-bw;x<512;x+=bw){const v=hash(x+7,y,2);c.fillStyle=v<.33?base:v<.66?var1:'#cfc7c0';c.fillRect(x+1,y+1,bw-2,rowH-2);if(hash(x,y,9)<.08){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x+1,y+1,bw-2,rowH-2)}}}
function fPlaster(c,col){c.fillStyle=col;c.fillRect(0,0,512,512);for(let i=0;i<5000;i++){const v=hash(i,3,4);c.fillStyle=v<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.05)';c.fillRect(hash(i,1,4)*512,hash(i,2,4)*512,2+v*3,2)}}
function fPlinth(c,col,hh){c.fillStyle=col;c.fillRect(0,512-hh,512,hh);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,512-hh,512,2);for(let x=0;x<512;x+=64){c.fillStyle='rgba(0,0,0,.15)';c.fillRect(x,512-hh,1,hh)}}
function fBand(c,y,col){c.fillStyle=col;c.fillRect(0,y,512,6);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y+6,512,2)}
const FACADES=[
  // 0 klassiek rijhuis in baksteen: 4 traveeën, witte ramen met kruis, latei, arduinen dorpel, deur + raam beneden
  (c,lit)=>{if(!lit)fBrick(c,'#e6ddd6','#d9cfc8','#bdb5ae',10,26);
    for(let f=0;f<3;f++)for(let b=0;b<4;b++)fWin(c,lit,b*128+44,f*128+34,40,70,{lintel:'#a89e98',k:f*4+b});
    for(let b=0;b<4;b++){if(b%2===0)fDoor(c,lit,b*128+40,46,['#3a4a5a','#5a2a2a','#2a4a3a','#4a3a2a'][(b>>1)%4],b);else fWin(c,lit,b*128+30,384+30,66,62,{lintel:'#a89e98',k:20+b})}
    if(!lit){for(let f=1;f<4;f++)fBand(c,f*128-6,'#cdc6be');fPlinth(c,'#5a5a60',22)}},
  // 1 witte pleistergevel met grijze plint en smalle hoge ramen (zoals veel huizen in Geel)
  (c,lit)=>{if(!lit)fPlaster(c,'#f0ece6');
    for(let f=0;f<3;f++)for(let b=0;b<5;b++)fWin(c,lit,b*102+34,f*128+26,34,84,{fr:'#3a3a40',sill:'#8a8a90',cross:false,k:f*5+b});
    for(let b=0;b<5;b++){if(b===1||b===4)fDoor(c,lit,b*102+30,42,'#2a2a30',b);else fWin(c,lit,b*102+30,384+28,44,64,{fr:'#3a3a40',sill:'#8a8a90',cross:false,k:30+b})}
    if(!lit){fPlinth(c,'#6a6a70',34);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,0,512,8)}},
  // 2 modern appartement: glasbanden, lichte panelen, balkonranden
  (c,lit)=>{if(!lit){c.fillStyle='#e4e4e8';c.fillRect(0,0,512,512);for(let x=0;x<512;x+=64){c.fillStyle='rgba(0,0,0,.06)';c.fillRect(x,0,2,512)}}
    for(let f=0;f<4;f++){const y=f*128+22;if(lit){for(let b=0;b<8;b++)if(hash(f,b,13)<.45){c.fillStyle=hash(b,f,9)<.5?'#d6ebff':'#ffe6b0';c.fillRect(b*64+4,y,56,80)}continue}
      for(let b=0;b<8;b++){fGlass(c,b*64+4,y,56,80,f*8+b);c.fillStyle='#8a929e';c.fillRect(b*64,y,4,80)}
      c.fillStyle='#c8ccd2';c.fillRect(0,y+80,512,16);c.fillStyle='rgba(30,36,44,.55)';c.fillRect(0,y+60,512,3);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,y+96,512,3)}},
  // 3 winkelpand: grote etalage en gekleurde luifelband beneden, baksteen erboven
  (c,lit)=>{if(!lit)fBrick(c,'#e2d8d0','#d4cac2','#b8b0a8',10,26);
    for(let f=0;f<3;f++)for(let b=0;b<4;b++)fWin(c,lit,b*128+44,f*128+34,40,70,{lintel:'#a89e98',k:50+f*4+b});
    if(lit){for(let i=0;i<4;i++){c.fillStyle=['#fff1c8','#ffd27a','#d8f0ff','#ffe0f0'][Math.floor(hash(i,5,5)*4)];c.fillRect(i*128+10,420,108,86)}return}
    for(let i=0;i<4;i++){const sc=['#b0302a','#2a5a8a','#2a6a3a','#6a3a7a','#c08a20'][Math.floor(hash(i,7,7)*5)];c.fillStyle='#2a2830';c.fillRect(i*128,388,128,124);c.fillStyle=sc;c.fillRect(i*128+2,390,124,24);
      c.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<5;k++)c.fillRect(i*128+18+k*20,398,12,6);fGlass(c,i*128+10,420,108,86,60+i);c.fillStyle='#2a2830';c.fillRect(i*128+62,420,4,86)}
    fBand(c,380,'#cfc6be')},
  // 4 jaren-30 baksteen: donkere steen met witte banden en brede ramen
  (c,lit)=>{if(!lit)fBrick(c,'#c8b8ae','#b8a89e','#e0dad4',10,26);
    for(let f=0;f<3;f++)for(let b=0;b<3;b++)fWin(c,lit,b*170+40,f*128+36,92,62,{lintel:'#f0ece6',sill:'#f0ece6',k:70+f*3+b});
    for(let b=0;b<3;b++){if(b===1)fDoor(c,lit,b*170+62,48,'#4a3a2a',b);else fWin(c,lit,b*170+40,384+30,92,60,{lintel:'#f0ece6',sill:'#f0ece6',k:80+b})}
    if(!lit){for(let f=1;f<4;f++)fBand(c,f*128-8,'#ece8e2');fPlinth(c,'#4a4a50',20)}}];
// kroonlijst bovenaan elke gevel (steekt 30 cm uit) voor diepte en een echte dakrand
function ledge(x1,z1,x2,z2,len,h,sgn,fc,CP,CC){const ux=(x2-x1)/len,uz=(z2-z1)/len,nx=uz*sgn*.32,nz=-ux*sgn*.32,y0=h-.42,y1=h+.06;
  const ax=x1+nx,az=z1+nz,bx=x2+nx,bz=z2+nz,top=[.93,.92,.9],und=[.55,.54,.53];
  const q=(a,b,c2,d,col)=>{CP.push(...a,...b,...c2,...a,...c2,...d);for(let i=0;i<6;i++)CC.push(col[0],col[1],col[2])};
  q([ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az],top);q([x1,y0,z1],[x2,y0,z2],[bx,y0,bz],[ax,y0,az],und);q([x1,y1,z1],[x2,y1,z2],[bx,y1,bz],[ax,y1,az],top)}
function buildWorld(m){
  M=m;HALF=m.half;if(m.ext){EXT=m.ext.map(v=>v/10);BB=[-HALF,Math.min(-HALF,EXT[1]),Math.max(HALF,EXT[2]),Math.max(HALF,EXT[3])]}else BB=[-HALF,-HALF,HALF,HALF];
  EXTS=(m.ext2||[]).map(r=>r.map(v=>v/10));GEELR=m.geel?m.geel.map(v=>v/10):null;if(GEELR){BB[0]=Math.min(BB[0],GEELR[0]);BB[1]=Math.min(BB[1],GEELR[1]);BB[2]=Math.max(BB[2],GEELR[2]);BB[3]=Math.max(BB[3],GEELR[3])}for(const r of EXTS){BB[0]=Math.min(BB[0],r[0]);BB[1]=Math.min(BB[1],r[1]);BB[2]=Math.max(BB[2],r[2]);BB[3]=Math.max(BB[3],r[3])}
  for(const r of m.roads)if(r.c&&!r.br)r.w=Math.round(r.w*1.55*10)/10;
  {const br=m.roads.find(r=>r.br);if(br){const x1=br.p[0]/10,z1=br.p[1]/10,x2=br.p[br.p.length-2]/10,z2=br.p[br.p.length-1]/10;
    // as van de brug: richting van de aansluitende weg
    let ux=x2-x1,uz=z2-z1;for(const r of m.roads)if(r!==br&&r.c&&r.n===br.n){const n=r.p.length;for(const [i,j] of [[0,2],[n-2,n-4]]){const ax=r.p[i]/10,az=r.p[i+1]/10;if(Math.hypot(ax-x1,az-z1)<.5||Math.hypot(ax-x2,az-z2)<.5){const bx=r.p[j]/10,bz=r.p[j+1]/10,L=Math.hypot(ax-bx,az-bz);if(L>20){const sgn=Math.sign((ax-bx)*(x2-x1)+(az-bz)*(z2-z1))||1;ux+=(ax-bx)/L*sgn*30;uz+=(az-bz)/L*sgn*30}}}}
    const L=Math.hypot(ux,uz);const BL=Math.hypot(x2-x1,z2-z1);BRG={cx:(x1+x2)/2,cz:(z1+z2)/2,ux:ux/L,uz:uz/L,hw:SWE(br.w)+.25,span:Math.max(15,BL/2-8),ramp:46,h:BL>60?7.5:5.2,w:br.w};
    // brugweg over de hele overspanning trekken, aansluitende wegen laten eindigen aan het landhoofd
    const B=BRG,ends=[[x1,z1],[x2,z2]].map(([x,z])=>{const sg=Math.sign((x-B.cx)*B.ux+(z-B.cz)*B.uz)||1;return{o:[Math.round(x*10),Math.round(z*10)],n:[Math.round((B.cx+B.ux*sg*(B.span+1))*10),Math.round((B.cz+B.uz*sg*(B.span+1))*10)]}});
    for(const r of m.roads)for(let i=0;i<r.p.length;i+=2)for(const e of ends)if(r.p[i]===e.o[0]&&r.p[i+1]===e.o[1]){r.p[i]=e.n[0];r.p[i+1]=e.n[1]}
    // punten onder de overspanning weghalen (wegen splitsen)
    const under=(x,z)=>{const dx=x/10-B.cx,dz=z/10-B.cz;return Math.abs(dx*B.ux+dz*B.uz)<B.span+.5&&Math.abs(-dx*B.uz+dz*B.ux)<B.hw+1};const out=[];
    for(const r of m.roads){if(r.br){out.push(r);continue}if(ends.some(e=>{for(let i=0;i<r.p.length;i+=2)if(r.p[i]===e.n[0]&&r.p[i+1]===e.n[1])return true})){const q=[];for(let i=0;i<r.p.length;i+=2)if(!under(r.p[i],r.p[i+1]))q.push(r.p[i],r.p[i+1]);if(q.length>=4)out.push({...r,p:q});continue}let cur=[];const flush=()=>{if(cur.length>=4)out.push({...r,p:cur});cur=[]};for(let i=0;i<r.p.length;i+=2){if(under(r.p[i],r.p[i+1]))flush();else cur.push(r.p[i],r.p[i+1])}flush()}
    m.roads=out}}
  const dm=v=>v/10;
  // botsing
  segAdd(m.roads.filter(r=>r.c));
  const cleanP=p=>{if(p.length>6&&p[0]===p[p.length-2]&&p[1]===p[p.length-1])p=p.slice(0,-2);let ch=true,g=0;while(ch&&g++<50&&p.length>6){ch=false;const n=p.length/2;for(let i=0;i<n;i++){const a=(i+n-1)%n,b=(i+1)%n,ax=p[a*2]-p[i*2],az=p[a*2+1]-p[i*2+1],bx=p[b*2]-p[i*2],bz=p[b*2+1]-p[i*2+1],la=Math.hypot(ax,az),lb=Math.hypot(bx,bz);
      if(la<.3||lb<.3||(ax*bx+az*bz)/(la*lb)>.88){p.splice(i*2,2);ch=true;break}}}
    if(p.length===6){for(let i=0;i<3;i++){const a=(i+2)%3,b=(i+1)%3,ax=p[a*2]-p[i*2],az=p[a*2+1]-p[i*2+1],bx=p[b*2]-p[i*2],bz=p[b*2+1]-p[i*2+1],la=Math.hypot(ax,az),lb=Math.hypot(bx,bz);if(la<.3||lb<.3||(ax*bx+az*bz)/(la*lb)>.88)return []}}return p};
  for(const e of [...m.bld,...m.church]){
    let p=cleanP(e.p.map(dm));
    for(let pass=0;pass<2;pass++)for(let i=0;i<p.length;i+=2){const L=SEGG.get(Math.floor(p[i]/20)+','+Math.floor(p[i+1]/20));if(!L)continue;
      for(const sg of L){const dx=sg.x2-sg.x1,dz=sg.z2-sg.z1,t=Math.max(0,Math.min(1,((p[i]-sg.x1)*dx+(p[i+1]-sg.z1)*dz)/(dx*dx+dz*dz))),cx=sg.x1+dx*t,cz=sg.z1+dz*t,vx=p[i]-cx,vz=p[i+1]-cz,d=Math.hypot(vx,vz),need=sg.sw+.3;
        if(d<need&&d>.05&&need-d<6.5){p[i]=cx+vx/d*need;p[i+1]=cz+vz/d*need}}}
    p=cleanP(p);e.p=p.map(v=>Math.round(v*10));
    e.q=p;const bb=p.bb=bbox(p);
    for(let gx=Math.floor(bb[0]/GS);gx<=Math.floor(bb[2]/GS);gx++)for(let gz=Math.floor(bb[1]/GS);gz<=Math.floor(bb[3]/GS);gz++){const k=gx+','+gz;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(p)}
  }
  // wegsegmenten
  for(const r of m.roads){const p=r.p;for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(!len||!inside((x1+x2)/2,(z1+z2)/2))continue;const s={x1,z1,x2,z2,len,w:r.w,n:r.n,c:r.c,o:r.o||!inW((x1+x2)/2,(z1+z2)/2,20,1)};segTot+=len;s.cum=segTot;segs.push(s);if(r.n)named.push(s)}}
  PG=mkGraph(m.roads);CG=mkGraph(m.roads.filter(r=>r.c));

  // grond
  const gtex=canvasTex(256,256,c=>{c.fillStyle='#34402f';c.fillRect(0,0,256,256);for(let i=0;i<900;i++){const x=hash(i,1)*256,y=hash(i,2)*256,r=2+hash(i,3)*7;c.fillStyle=['#3c4a34','#2e3a2a','#405036','#38442f'][i%4];c.fillRect(x,y,r,r)}
    c.fillStyle='#4a4450';for(let i=0;i<6;i++){const x=hash(i,9)*230,y=hash(i,10)*230;for(let k=0;k<5;k++)c.fillRect(x+k*7,y,5,5)}c.fillStyle='#2a3626';c.fillRect(0,126,256,4);c.fillRect(126,0,4,256)});
  gtex.wrapS=gtex.wrapT=THREE.RepeatWrapping;const GW=BB[2]-BB[0]+400,GH=BB[3]-BB[1]+400;gtex.repeat.set(GW/16,GH/16);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH),new THREE.MeshLambertMaterial({map:gtex}));ground.rotation.x=-Math.PI/2;ground.position.set((BB[0]+BB[2])/2,0,(BB[1]+BB[3])/2);ground.renderOrder=-9;scene.add(ground);
  const flat=(polys,y,color)=>{const P=[];for(const pp of polys){let p=pp;if(p.length>6&&p[0]===p[p.length-2]&&p[1]===p[p.length-1])p=p.slice(0,-2);if(p.length<6)continue;const v=[];for(let i=0;i<p.length;i+=2)v.push(new THREE.Vector2(p[i]/10,p[i+1]/10));let tr;try{tr=THREE.ShapeUtils.triangulateShape(v,[])}catch(e){continue}for(const t of tr)for(const k of t)P.push(v[k].x,y,v[k].y)}
    const mesh=new THREE.Mesh(geo(P),new THREE.MeshLambertMaterial({color,side:THREE.DoubleSide}));mesh.renderOrder=-8;scene.add(mesh)};
  flat(m.green,.02,'#2a5531');flat(m.sq,.03,'#4e4856');waterBuild(m);
  // wegen: stoep, asfalt, middenlijn
  const disc=(x,z,y,w,P)=>{if(onBr(x,z))return;const n=14;for(let k=0;k<n;k++){const a1=k/n*6.2832,a2=(k+1)/n*6.2832;P.push(x,y,z,x+Math.cos(a2)*w,y,z+Math.sin(a2)*w,x+Math.cos(a1)*w,y,z+Math.sin(a1)*w)}};
  const ribbon=(list,y,extra,P,round)=>{for(const r of list){const p=r.p,w=typeof extra==='function'?extra(r.w):(r.w+extra)/2;if(round)for(let i=0;i+1<p.length;i+=2)disc(p[i]/10,p[i+1]/10,y,w,P);for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(!len)continue;const ux=(x2-x1)/len,uz=(z2-z1)/len,nx=-uz*w,nz=ux*w,ex=round?0:ux*w*.9,ez=round?0:uz*w*.9;
    const a=[x1-ex+nx,z1-ez+nz],b=[x2+ex+nx,z2+ez+nz],c=[x2+ex-nx,z2+ez-nz],d=[x1-ex-nx,z1-ez-nz];P.push(a[0],y,a[1],b[0],y,b[1],c[0],y,c[1],a[0],y,a[1],c[0],y,c[1],d[0],y,d[1])}}};
  const cars=m.roads.filter(r=>r.c&&!r.br),feet=m.roads.filter(r=>!r.c),carsI=cars.filter(r=>!r.o),carsM=cars.filter(r=>!r.o||r.w>=9.5);
    const ro=(m,o,nt)=>{m.renderOrder=o;if(nt){m.material.depthTest=false}scene.add(m);return m};
  const stex=canvasTex(128,128,c=>{c.fillStyle='#8a8290';c.fillRect(0,0,128,128);for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=['#827a88','#8e8694','#867e8c'][(i*3+j)%3];c.fillRect(i*32+1,j*32+1,30,30)}});stex.wrapS=stex.wrapT=THREE.RepeatWrapping;
  const uvTop=P=>{const U=[];for(let i=0;i<P.length;i+=3)U.push(P[i]/2.2,P[i+2]/2.2);return U};
  let P1=[];ribbon(carsI,CURB,SWE,P1,1);ro(new THREE.Mesh(geo(P1,null,uvTop(P1)),new THREE.MeshLambertMaterial({map:stex,color:'#b0a8b8',side:THREE.DoubleSide})),-7);
  P1=[];ribbon(carsI,CURB+.004,BIKE,P1,1);ro(new THREE.Mesh(geo(P1),new THREE.MeshLambertMaterial({color:'#8a3a34',side:THREE.DoubleSide})),-6);
  P1=[];ribbon(feet,.06,0,P1);ro(new THREE.Mesh(geo(P1),new THREE.MeshLambertMaterial({color:'#5a5260',side:THREE.DoubleSide})),-8);
  const atex=canvasTex(256,256,c=>{c.fillStyle='#8a8690';c.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=110+Math.floor(hash(i,7)*60);c.fillStyle=`rgb(${v},${v},${v+6})`;c.fillRect(hash(i,1)*256,hash(i,2)*256,2,2)}c.strokeStyle='rgba(40,38,46,.22)';c.lineWidth=1;for(let k=0;k<3;k++){c.beginPath();let x=hash(k,3)*256,y=hash(k,4)*256;c.moveTo(x,y);for(let j=0;j<6;j++){x+=(hash(k,j,5)-.5)*40;y+=(hash(k,j,6)-.5)*40;c.lineTo(x,y)}c.stroke()}for(let k=0;k<5;k++){c.fillStyle='rgba(30,28,36,.1)';c.beginPath();c.ellipse(hash(k,8)*256,hash(k,9)*256,10+hash(k,10)*20,6+hash(k,11)*12,0,0,7);c.fill()}});atex.wrapS=atex.wrapT=THREE.RepeatWrapping;
  P1=[];ribbon(cars,.02,AH,P1,1);ro(new THREE.Mesh(geo(P1,null,P1.map((v,i)=>i%3===1?null:v/7).filter(v=>v!==null)),(ASPH=new THREE.MeshPhongMaterial({map:atex,color:'#34313c',specular:0x000000,shininess:90,side:THREE.DoubleSide}))),-5,1);
  // stoeprand: opstaande rand + lichte bovenrand, niet op kruispunten
  {const CP=[],CT=[];for(const r of carsI){const p=r.p,ah=AH(r.w);for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(!len)continue;const ux=(x2-x1)/len,uz=(z2-z1)/len;
    const me=(SEGG.get(Math.floor(x1/20)+','+Math.floor(z1/20))||[]).find(g=>g.x1===x1&&g.z1===z1&&g.x2===x2&&g.z2===z2);
    for(const sd of [1,-1]){const nx=-uz*sd,nz=ux*sd;for(let d=0;d<len;d+=1){const e=Math.min(len,d+1),mx=x1+ux*(d+e)/2+nx*ah,mz=z1+uz*(d+e)/2+nz*ah;if(onAsph(mx,mz,me))continue;
      const ax=x1+ux*d+nx*ah,az=z1+uz*d+nz*ah,bx=x1+ux*e+nx*ah,bz=z1+uz*e+nz*ah,o=.22;
      CP.push(ax,0,az,bx,0,bz,bx,CURB+.01,bz,ax,0,az,bx,CURB+.01,bz,ax,CURB+.01,az);
      CT.push(ax,CURB+.012,az,bx,CURB+.012,bz,bx+nx*o,CURB+.012,bz+nz*o,ax,CURB+.012,az,bx+nx*o,CURB+.012,bz+nz*o,ax+nx*o,CURB+.012,az+nz*o)}}}}
   for(const r of carsI){const ah=AH(r.w);for(let i=0;i+1<r.p.length;i+=2){const cx=r.p[i]/10,cz=r.p[i+1]/10,n=16,o=.22;for(let k=0;k<n;k++){const a1=k/n*6.2832,a2=(k+1)/n*6.2832,am=(a1+a2)/2;if(onAsph(cx+Math.cos(am)*ah,cz+Math.sin(am)*ah))continue;
      const ax=cx+Math.cos(a1)*ah,az=cz+Math.sin(a1)*ah,bx=cx+Math.cos(a2)*ah,bz=cz+Math.sin(a2)*ah,ox1=Math.cos(a1)*o,oz1=Math.sin(a1)*o,ox2=Math.cos(a2)*o,oz2=Math.sin(a2)*o;
      CP.push(ax,0,az,bx,0,bz,bx,CURB+.01,bz,ax,0,az,bx,CURB+.01,bz,ax,CURB+.01,az);CT.push(ax,CURB+.012,az,bx,CURB+.012,bz,bx+ox2,CURB+.012,bz+oz2,ax,CURB+.012,az,bx+ox2,CURB+.012,bz+oz2,ax+ox1,CURB+.012,az+oz1)}}}
   ro(new THREE.Mesh(geo(CP),new THREE.MeshLambertMaterial({color:'#7a7480',side:THREE.DoubleSide})),-3);ro(new THREE.Mesh(geo(CT),new THREE.MeshLambertMaterial({color:'#c4bec8',side:THREE.DoubleSide})),-3)}
  P1=[];for(const r of carsM){if(r.w<4)continue;const p=r.p;let acc=0;for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(!len)continue;const ux=(x2-x1)/len,uz=(z2-z1)/len,nx=-uz*.1,nz=ux*.1;for(let d=(6-acc%6)%6;d+3<len;d+=6){const ax=x1+ux*d,az=z1+uz*d,bx=ax+ux*3,bz=az+uz*3;P1.push(ax+nx,.1,az+nz,bx+nx,.1,bz+nz,bx-nx,.1,bz-nz,ax+nx,.1,az+nz,bx-nx,.1,bz-nz,ax-nx,.1,az-nz)}acc+=len}}
  ro(new THREE.Mesh(geo(P1),new THREE.MeshBasicMaterial({color:'#d8c48a',side:THREE.DoubleSide})),-4,1);
  
  P1=[];ribbon(m.rail.map(p=>({p,w:3})),.04,0,P1);ro(new THREE.Mesh(geo(P1),new THREE.MeshLambertMaterial({color:'#4a3e44',side:THREE.DoubleSide})),-8);

  // gebouwen
  const lit=(i,j,k)=>hash(i,j,k)<.45,LC=(i,j)=>hash(i,j,8)<.5?'#ffcf7a':'#ffe9b8';
  const STY=FACADES.map(f=>[c=>f(c,false),c=>f(c,true)]);
  const TEX=STY.map(([d,e])=>{const a=canvasTex(512,512,d),b=canvasTex(512,512,c=>{c.fillStyle='#000';c.fillRect(0,0,512,512);e(c)});for(const t of [a,b])t.wrapS=t.wrapT=THREE.RepeatWrapping;b.generateMipmaps=true;return [a,b]});
  const FAC=['#b0705a','#c9a27e','#d8d0c4','#9a8f8a','#8a5a48','#c4b49c','#a08070','#e8e2d6','#b8c4c8','#a8b89a','#d8c08a','#c08a7a','#f0ece4','#8a7a90'].map(c=>new THREE.Color(c));
  const ROOF=['#7a6070','#8a6658','#66607a','#76747e','#8a5650'].map(c=>new THREE.Color(c));
  const WS=STY.map(()=>[[],[],[]]),RP=[],RC=[],CP=[],CC=[];
  const addB=(e,i,church)=>{
    const p=e.q,n=p.length/2;if(n<3)return;
    let h=(e.h||5.5+hash(i,n)*7)*1.05*(e.h?1:.85+hash(i,21)*.5);const st=church?1:Math.floor(hash(i,31)*FACADES.length),[WP,WC,WU]=WS[st];if(church)h=Math.max(h,16);p.h=h;
    const fc=church?new THREE.Color('#b8a888'):FAC[Math.floor(hash(i,3)*FAC.length)],rc=church?new THREE.Color('#3a4a5a'):ROOF[Math.floor(hash(i,5)*ROOF.length)];
    let L=0,ar=0;for(let k=0;k<n;k++){const j=(k+1)%n;ar+=p[k*2]*p[j*2+1]-p[j*2]*p[k*2+1]}const sgn=ar>0?1:-1;
    for(let k=0;k<n;k++){const x1=p[k*2],z1=p[k*2+1],x2=p[(k+1)%n*2],z2=p[(k+1)%n*2+1],len=Math.hypot(x2-x1,z2-z1);const u1=L/16,u2=(L+len)/16,v=h/12.8;L+=len;
      WP.push(x1,0,z1,x2,0,z2,x2,h,z2,x1,0,z1,x2,h,z2,x1,h,z1);if(len>1.2&&!church&&!e.o)ledge(x1,z1,x2,z2,len,h,sgn,fc,CP,CC);WU.push(u1,0,u2,0,u2,v,u1,0,u2,v,u1,v);for(let q=0;q<6;q++)WC.push(fc.r,fc.g,fc.b)}
    const v=[];for(let k=0;k<n;k++)v.push(new THREE.Vector2(p[k*2],p[k*2+1]));
    let tr=[];try{tr=THREE.ShapeUtils.triangulateShape(v,[])}catch(err){}
    if(!church&&!e.f&&roofOf(p,h,rc,RP,RC)){}else if(!church&&e.f&&hash(i,9)<.75&&roofOf(p,h,rc,RP,RC)){}else for(const t of tr)for(const k of t){RP.push(v[k].x,h,v[k].y);RC.push(rc.r,rc.g,rc.b)}
    if(church){const b=p.bb;if((b[2]-b[0])*(b[3]-b[1])>900){const cx=(b[0]+b[2])/2,cz=(b[1]+b[3])/2,tw=new THREE.Mesh(new THREE.BoxGeometry(7,38,7),MAT('#b0a080'));tw.position.set(cx,19,cz);scene.add(tw);const sp=new THREE.Mesh(new THREE.ConeGeometry(5.2,14,4),MAT('#3a4a5a'));sp.position.set(cx,45,cz);sp.rotation.y=Math.PI/4;scene.add(sp);const cl=new THREE.Mesh(new THREE.CircleGeometry(1.6,20),new THREE.MeshBasicMaterial({color:'#ffe2a6'}));cl.position.set(cx,30,cz+3.55);scene.add(cl)}}
  };
  m.bld.forEach((e,i)=>addB(e,i,false));m.church.forEach((e,i)=>addB(e,i,true));
  WS.forEach(([WP,WC,WU],k)=>{if(!WP.length)return;const wm=new THREE.MeshLambertMaterial({map:TEX[k][0],emissiveMap:TEX[k][1],emissive:0xffffff,emissiveIntensity:.9,vertexColors:true,side:THREE.DoubleSide});WINMATS.push(wm);scene.add(new THREE.Mesh(geo(WP,WC,WU),cutMat(wm)))});
  scene.add(new THREE.Mesh(geo(RP,RC),cutMat(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}))));
  if(CP.length)scene.add(new THREE.Mesh(geo(CP,CC),cutMat(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}))));

  // lantaarns
  for(const r of carsM){const p=r.p;let acc=0;for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(!len)continue;for(let d=(30-acc%30)%30;d<len;d+=30){const s=(Math.floor((acc+d)/30)%2?1:-1)*(AH(r.w)+(WIDE(r.w)?1.3:.5)),x=x1+(x2-x1)/len*d-(z2-z1)/len*s,z=z1+(z2-z1)/len*d+(x2-x1)/len*s;if(inside(x,z,5)&&!onBr(x,z)&&!blocked(x,z,.3)&&!nearRoad(x,z,.7))lampPos.push([x,z])}acc+=len}}
  const keep=new Map();for(const l of lampPos){const k=Math.round(l[0]/14)+','+Math.round(l[1]/14);if(!keep.has(k))keep.set(k,l)}
  const LP=[...keep.values()],dmy=new THREE.Object3D();
  const pole=new THREE.InstancedMesh(new THREE.CylinderGeometry(.09,.12,5,6),MAT('#2a2430'),LP.length);
  const bulb=new THREE.InstancedMesh(new THREE.SphereGeometry(.32,8,6),new THREE.MeshBasicMaterial({color:'#fff1c8'}),LP.length);
  const pool=new THREE.InstancedMesh(new THREE.CircleGeometry(7,20).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffb86a',transparent:true,opacity:.14,blending:THREE.AdditiveBlending,depthWrite:false}),LP.length);
  LP.forEach(([x,z],i)=>{dmy.position.set(x,2.5+CURB,z);dmy.updateMatrix();pole.setMatrixAt(i,dmy.matrix);dmy.position.set(x,5.1+CURB,z);dmy.updateMatrix();bulb.setMatrixAt(i,dmy.matrix);dmy.position.set(x,.12,z);dmy.updateMatrix();pool.setMatrixAt(i,dmy.matrix)});
  scene.add(pole,bulb,pool);LAMPS.bulb=bulb;LAMPS.pool=pool;
  // bomen in parken
  const TR=[];for(const pp of m.green){const p=pp.map(dm),b=bbox(p),area=(b[2]-b[0])*(b[3]-b[1]);for(let k=0;k<Math.min(40,area/150);k++){const x=b[0]+hash(pp[0],k,1)*(b[2]-b[0]),z=b[1]+hash(pp[1],k,2)*(b[3]-b[1]);if(inPoly(x,z,p)&&!onBr(x,z)&&!blocked(x,z,.5)&&!nearRoad(x,z,1))TR.push([x,z,.8+hash(k,pp[0])*.6])}if(TR.length>900)break}
  for(const [x,z] of (m.trees||[]))if(!blocked(x/10,z/10,.8)&&!nearRoad(x/10,z/10,1.2))TR.push([x/10,z/10,.6+hash(x,z)*.5]);TREES=TR;
  for(const pp of m.green){const p=pp.map(dm);const bb=p.bb=bbox(p);for(let gx=Math.floor(bb[0]/GS);gx<=Math.floor(bb[2]/GS);gx++)for(let gz=Math.floor(bb[1]/GS);gz<=Math.floor(bb[3]/GS);gz++){const k=gx+','+gz;if(!GRN.has(k))GRN.set(k,[]);GRN.get(k).push(p)}}
  plazaProps(m.plaza||[],dmy);
  const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.2,.28,2.4,6),MAT('#4a3628'),TR.length),leaf=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2,1),cutMat(MAT('#ffffff').clone()),TR.length),leaf2=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.4,1),cutMat(MAT('#ffffff').clone()),TR.length);const LCOL=['#2f6b3a','#3a7a3e','#28583a','#4a7a32','#356a44'].map(c=>new THREE.Color(c));
  TR.forEach(([x,z,s],i)=>{dmy.scale.set(s,s,s);dmy.position.set(x,1.2*s,z);dmy.updateMatrix();trunk.setMatrixAt(i,dmy.matrix);dmy.position.set(x,3.4*s,z);dmy.scale.set(s,s*.9,s);dmy.updateMatrix();leaf.setMatrixAt(i,dmy.matrix);const lc=LCOL[Math.floor(hash(x,z,4)*LCOL.length)];leaf.setColorAt(i,lc);const oa=hash(z,x,6)*6.28;dmy.position.set(x+Math.cos(oa)*1.1*s,4.6*s,z+Math.sin(oa)*1.1*s);dmy.scale.set(s,s,s);dmy.updateMatrix();leaf2.setMatrixAt(i,dmy.matrix);leaf2.setColorAt(i,lc.clone().multiplyScalar(1.12))});
  scene.add(trunk,leaf,leaf2);
  streetProps(m,dmy);bridgeBuild();
  navBuild();
}

// ================= water (vijvers, Molse Nete, beken)
let WTEX=null;
function waterBuild(m){
  WTEX=canvasTex(128,128,c=>{const g=c.createLinearGradient(0,0,128,128);g.addColorStop(0,'#2a6a92');g.addColorStop(.5,'#235a80');g.addColorStop(1,'#2c6e96');c.fillStyle=g;c.fillRect(0,0,128,128);
    c.lineCap='round';for(let i=0;i<46;i++){const x=hash(i,21)*128,y=hash(i,22)*128,w=6+hash(i,23)*16;c.strokeStyle=i%3?'rgba(160,210,240,.28)':'rgba(255,255,255,.4)';c.lineWidth=1+hash(i,24)*1.4;for(const ox of [-128,0,128])for(const oy of [-128,0,128]){c.beginPath();c.moveTo(x+ox,y+oy);c.quadraticCurveTo(x+ox+w/2,y+oy-2.5,x+ox+w,y+oy);c.stroke()}}});
  WTEX.wrapS=WTEX.wrapT=THREE.RepeatWrapping;
  const P=[],U=[],B=[],add=(x,z,y)=>{P.push(x,y,z);U.push(x/9,z/9)};
  const gadd=(it,b)=>{for(let gx=Math.floor(b[0]/GS);gx<=Math.floor(b[2]/GS);gx++)for(let gz=Math.floor(b[1]/GS);gz<=Math.floor(b[3]/GS);gz++){const k=gx+','+gz;if(!WG.has(k))WG.set(k,[]);WG.get(k).push(it)}};
  for(const w of m.water){let p=w.p.map(v=>v/10);
    if(w.c){if(p.length>6&&p[0]===p[p.length-2]&&p[1]===p[p.length-1])p=p.slice(0,-2);if(p.length<6)continue;const v=[];for(let i=0;i<p.length;i+=2)v.push(new THREE.Vector2(p[i],p[i+1]));let tr;try{tr=THREE.ShapeUtils.triangulateShape(v,[])}catch(e){continue}
      for(const t of tr)for(const k of t)add(v[k].x,v[k].y,.035);
      // oever
      for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],L=a.distanceTo(b);if(!L)continue;const nx=-(b.y-a.y)/L*.9,nz=(b.x-a.x)/L*.9;B.push(a.x,.03,a.y,b.x,.03,b.y,b.x+nx,.03,b.y+nz,a.x,.03,a.y,b.x+nx,.03,b.y+nz,a.x+nx,.03,a.y+nz,a.x,.03,a.y,b.x,.03,b.y,b.x-nx,.03,b.y-nz,a.x,.03,a.y,b.x-nx,.03,b.y-nz,a.x-nx,.03,a.y-nz)}
      const it={poly:p,bb:bbox(p)};gadd(it,it.bb)}
    else{const hw=(w.w||2.4)/2;for(let i=0;i+3<p.length;i+=2){const x1=p[i],z1=p[i+1],x2=p[i+2],z2=p[i+3],L=Math.hypot(x2-x1,z2-z1);if(!L)continue;const nx=-(z2-z1)/L*hw,nz=(x2-x1)/L*hw;
        add(x1+nx,z1+nz,.04);add(x2+nx,z2+nz,.04);add(x2-nx,z2-nz,.04);add(x1+nx,z1+nz,.04);add(x2-nx,z2-nz,.04);add(x1-nx,z1-nz,.04);
        const n=12;for(let k=0;k<n;k++){const a1=k/n*6.2832,a2=(k+1)/n*6.2832;add(x2,z2,.04);add(x2+Math.cos(a2)*hw,z2+Math.sin(a2)*hw,.04);add(x2+Math.cos(a1)*hw,z2+Math.sin(a1)*hw,.04)}
        const bn=(hw+.7)/hw;B.push(x1+nx*bn,.03,z1+nz*bn,x2+nx*bn,.03,z2+nz*bn,x2-nx*bn,.03,z2-nz*bn,x1+nx*bn,.03,z1+nz*bn,x2-nx*bn,.03,z2-nz*bn,x1-nx*bn,.03,z1-nz*bn);
        const it={x1,z1,x2,z2,hw:hw+.15};gadd(it,[Math.min(x1,x2)-hw,Math.min(z1,z2)-hw,Math.max(x1,x2)+hw,Math.max(z1,z2)+hw])}}}
  const bank=new THREE.Mesh(geo(B),new THREE.MeshLambertMaterial({color:'#5a6a3e',side:THREE.DoubleSide}));bank.renderOrder=-8;scene.add(bank);
  const wm=new THREE.Mesh(geo(P,null,U),new THREE.MeshPhongMaterial({map:WTEX,color:'#ffffff',specular:'#bfe4ff',shininess:60,side:THREE.DoubleSide}));wm.renderOrder=-7.5;scene.add(wm);
}
// ================= fly-over (Molseweg over de Molse Nete)
function bridgeBuild(){const B=BRG;if(!B)return;const P=[],C=[],ah=AH(B.w),bk=BIKE(B.w),hw=B.hw,top=a=>{const f=Math.abs(a)<=B.span?1:Math.max(0,1-(Math.abs(a)-B.span)/B.ramp);return B.h*f*f*(3-2*f)};
  const pt=(a,l,y)=>[B.cx+B.ux*a-B.uz*l,y,B.cz+B.uz*a+B.ux*l],col=new THREE.Color();
  const quad=(p1,p2,p3,p4,c)=>{col.set(c);for(const q of [p1,p2,p3,p1,p3,p4]){P.push(...q);C.push(col.r,col.g,col.b)}};
  const A=B.span+B.ramp,st=2;
  for(let a=-A;a<A-.01;a+=st){const b=a+st,h0=top(a),h1=top(b),s0=h0+CURB,s1=h1+CURB,lo0=Math.abs(a)<B.span-.01?h0-1.1:0,lo1=Math.abs(b)<B.span+.01&&Math.abs(a)<B.span-.01?h1-1.1:0;
    quad(pt(a,-ah,h0+.02),pt(b,-ah,h1+.02),pt(b,ah,h1+.02),pt(a,ah,h0+.02),'#2c2a32');
    for(const sd of [-1,1]){
      quad(pt(a,sd*ah,h0+.02),pt(b,sd*ah,h1+.02),pt(b,sd*ah,s1),pt(a,sd*ah,s0),'#9a96a0');
      quad(pt(a,sd*ah,s0),pt(b,sd*ah,s1),pt(b,sd*bk,s1+.004),pt(a,sd*bk,s0+.004),bk>ah?'#8a3a34':'#a8a2ae');
      quad(pt(a,sd*bk,s0),pt(b,sd*bk,s1),pt(b,sd*(hw-.3),s1),pt(a,sd*(hw-.3),s0),'#a8a2ae');
      // borstwering
      quad(pt(a,sd*(hw-.3),s0),pt(b,sd*(hw-.3),s1),pt(b,sd*(hw-.3),s1+.95),pt(a,sd*(hw-.3),s0+.95),'#b8b2a8');
      quad(pt(a,sd*(hw-.3),s0+.95),pt(b,sd*(hw-.3),s1+.95),pt(b,sd*hw,s1+.95),pt(a,sd*hw,s0+.95),'#d0cabe');
      // zijwand
      quad(pt(a,sd*hw,lo0),pt(b,sd*hw,lo1),pt(b,sd*hw,s1+.95),pt(a,sd*hw,s0+.95),'#a39c92');
      // rode leuning
      quad(pt(a,sd*(hw-.15),s0+1.25),pt(b,sd*(hw-.15),s1+1.25),pt(b,sd*(hw-.15),s1+1.35),pt(a,sd*(hw-.15),s0+1.35),'#c8402a')}
    if(lo0>0)quad(pt(a,-hw,lo0),pt(b,-hw,lo1),pt(b,hw,lo1),pt(a,hw,lo0),'#6a645e');
    if(Math.floor((a+A)/st)%3===0)quad(pt(a,-.09,h0+.03),pt(b,-.09,h1+.03),pt(b,.09,h1+.03),pt(a,.09,h0+.03),'#e8e2d0')}
  // landhoofden aan het eind van de overspanning
  for(const sd of [-1,1]){const a=sd*B.span;quad(pt(a,-hw,0),pt(a,hw,0),pt(a,hw,B.h-1.1),pt(a,-hw,B.h-1.1),'#8e877e')}
  // pijlers in het midden
  for(const l of [-hw*.55,hw*.55]){const w=.7;for(const [p1,p2] of [[[-w,-w],[w,-w]],[[w,-w],[w,w]],[[w,w],[-w,w]],[[-w,w],[-w,-w]]])quad(pt(p1[0],l+p1[1],0),pt(p2[0],l+p2[1],0),pt(p2[0],l+p2[1],B.h-1.1),pt(p1[0],l+p1[1],B.h-1.1),'#8e877e')}
  // leuningpaaltjes
  for(let a=-A+1;a<A;a+=2.5){const y=top(a)+CURB;for(const sd of [-1,1]){const l=sd*(hw-.15);quad(pt(a-.05,l,y+.95),pt(a+.05,l,y+.95),pt(a+.05,l,y+1.3),pt(a-.05,l,y+1.3),'#c8402a')}}
  const mesh=new THREE.Mesh(geo(P,C),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));mesh.name='bridge';scene.add(mesh);
  // lantaarns op de brug
  for(const a of [-B.span,0,B.span])for(const sd of [-1,1]){const [x,y,z]=pt(a,sd*(hw-.55),top(a)+CURB);const pl=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,4.4,6),MAT('#2a2430'));pl.position.set(x,y+2.2,z);const bu=new THREE.Mesh(new THREE.SphereGeometry(.28,8,6),new THREE.MeshBasicMaterial({color:'#fff1c8'}));bu.position.set(x,y+4.5,z);scene.add(pl,bu)}
}
function plazaProps(list,dmy){
  const FT=[],BN=[];for(const pp of list){const p=pp.map(v=>v/10),b=bbox(p),cx=(b[0]+b[2])/2,cz=(b[1]+b[3])/2,w=(b[2]-b[0])/2;if(nearRoad(cx,cz,2.8))continue;FT.push([cx,cz]);for(const [dx,dz,a] of [[-w+2,0,Math.PI/2],[w-2,0,Math.PI/2],[0,-w+2,0],[0,w-2,0]])if(!nearRoad(cx+dx,cz+dz,1))BN.push([cx+dx,cz+dz,a])}
  if(!FT.length)return;
  const bowl=new THREE.InstancedMesh(new THREE.CylinderGeometry(2.6,2.8,.7,18),MAT('#8a8494'),FT.length),wat=new THREE.InstancedMesh(new THREE.CircleGeometry(2.3,18).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#4aa0d8'}),FT.length),col=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.4,2.2,8),MAT('#a8a2b0'),FT.length);
  FT.forEach(([x,z],i)=>{dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0);dmy.position.set(x,.35,z);dmy.updateMatrix();bowl.setMatrixAt(i,dmy.matrix);dmy.position.set(x,.72,z);dmy.updateMatrix();wat.setMatrixAt(i,dmy.matrix);dmy.position.set(x,1.1,z);dmy.updateMatrix();col.setMatrixAt(i,dmy.matrix)});
  const bench=new THREE.InstancedMesh(new THREE.BoxGeometry(2.4,.5,.7),MAT('#7a5a3a'),BN.length);
  BN.forEach(([x,z,a],i)=>{dmy.position.set(x,.45,z);dmy.rotation.set(0,a,0);dmy.updateMatrix();bench.setMatrixAt(i,dmy.matrix)});dmy.rotation.set(0,0,0);
  scene.add(bowl,wat,col,bench);
  for(const [x,z] of FT){const k=Math.floor(x/GS)+','+Math.floor(z/GS),q=[x-2.7,z-2.7,x+2.7,z-2.7,x+2.7,z+2.7,x-2.7,z+2.7];q.bb=[x-2.7,z-2.7,x+2.7,z+2.7];if(!grid.has(k))grid.set(k,[]);grid.get(k).push(q)}
}
// ================= figuren
const VCM=new THREE.MeshLambertMaterial({vertexColors:true});
const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_one=new THREE.Vector3(1,1,1),_sc=new THREE.Vector3(),_c=new THREE.Color();
const GB={};const gBox=(w,h,d)=>GB[w+'|'+h+'|'+d]||(GB[w+'|'+h+'|'+d]=new THREE.BoxGeometry(w,h,d).toNonIndexed());
const GS2={};const gSph=(r,a,b,ts=0,tl=Math.PI)=>{const k=[r,a,b,ts,tl].join('|');return GS2[k]||(GS2[k]=new THREE.SphereGeometry(r,a,b,0,Math.PI*2,ts,tl).toNonIndexed())};
const GC={};const gCyl=(a,b,h,n)=>{const k=[a,b,h,n].join('|');return GC[k]||(GC[k]=new THREE.CylinderGeometry(a,b,h,n).toNonIndexed())};
function mg(list){const P=[],N=[],C=[];
  for(const [g0,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sc=1] of list){const g=g0.clone();_m4.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_sc.setScalar(sc));g.applyMatrix4(_m4);const p=g.attributes.position.array,n=g.attributes.normal.array;_c.set(c);for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<p.length/3;i++)C.push(_c.r,_c.g,_c.b);g.dispose()}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return new THREE.Mesh(G,VCM)}
const HAIR=['#1a1210','#2a1a10','#4a2e1a','#7a5a3a','#c8a060','#3a3a3a','#8a3a2a'],SHOE=['#f2f2f2','#1a1a1a','#6a4a30','#c03040','#2f5f9f'];
const shade=(c,f)=>'#'+_c.set(c).multiplyScalar(f).getHexString();
const GCap={};const gCap=(r,l)=>{const k=r+'|'+l;return GCap[k]||(GCap[k]=new THREE.CapsuleGeometry(r,l,3,8).toNonIndexed())};
const NTYPES=['norm','norm','norm','jog','old','biz','stud','stud','dog','hijab','kid'];

// ================= 3D-personages (Quaternius, CC0): één skinned mesh per figuur, kleuren per vlak (_slot), animaties gedeeld
const CHN=['Casual_Male','Casual2_Male','Casual3_Male','Casual_Bald','Casual_Female','Casual2_Female','Doctor_Male_Young','Doctor_Female_Young','OldClassy_Male','OldClassy_Female','Suit_Male','Suit_Female','Worker_Male','Worker_Female'];
const CHS=['Skin','Shirt','Pants','Belt','Face','Hair','Main','Black','Brown','Detail','Details','Hat','Vest'];
const CHR={ok:false,tpl:{},clips:null,mat:null,n:0,face:{},fm:null,fg:null};
function chLoad(){if(!THREE.GLTFLoader||!THREE.SkeletonUtils||!window.MeshoptDecoder)return Promise.resolve();
  const L=new THREE.GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
  return Promise.all(CHN.map(n=>L.loadAsync('chars/'+n+'.glb').then(g=>{CHR.tpl[n]=g.scene;if(g.animations.length)CHR.clips=g.animations})))
    .then(()=>{CHR.mat=new THREE.MeshLambertMaterial({vertexColors:true});CHR.ok=!!CHR.clips;if(CHR.ok)chSplit();try{faceInit()}catch(e){console.warn('gezichten',e)}}).catch(e=>{console.warn('personages niet geladen',e);CHR.ok=false})}
const _chc=new THREE.Color();
// losse helften van animaties: benen (lopen) en bovenlijf (richten, slaan, geraakt) apart, zodat je kan lopen en schieten tegelijk
const UPB=/^(Head|Neck|Torso|Shoulder|UpperArm|LowerArm|Fist)/;
function chSplit(){// het bot heet 'Body_1' (de mesh heet ook 'Body'): sporen naar het bot laten wijzen, anders valt niemand echt neer
  for(const c of CHR.clips)for(const t of c.tracks)if(t.name.startsWith('Body.'))t.name='Body_1.'+t.name.slice(5);
  const part=(n,nm,up)=>{const s=CHR.clips.find(c=>c.name===n);if(!s)return;const c=s.clone();c.name=nm;c.tracks=c.tracks.filter(t=>UPB.test(t.name.split('.')[0])===up);CHR.clips.push(c)};
  part('Walk','WalkL',false);part('Run','RunL',false);part('Shoot_OneHanded','ShootU',true);part('Punch','PunchU',true);part('RecieveHit','HitU',true)}
const _twQ=new THREE.Quaternion(),_twQ2=new THREE.Quaternion(),_twV=new THREE.Vector3();
function boneYaw(b,ang){if(!b||!b.parent)return;b.parent.getWorldQuaternion(_twQ);_twV.set(0,1,0).applyQuaternion(_twQ.invert());_twQ2.setFromAxisAngle(_twV,ang);b.quaternion.premultiply(_twQ2)}

// ---------- gezichten: ogen, wenkbrauwen en mond als klein plaatje op het hoofd (1 vlakje per persoon), met uitdrukkingen
// 0 gewoon, 1 knipperen, 2 blij, 3 bang, 4 kwaad, 5 dood, 6 pijn
function faceTex(){return canvasTex(512,256,(c)=>{c.clearRect(0,0,512,256);c.lineCap='round';c.lineJoin='round';
  const dk='#1c1418',br='#3a2a22';
  for(let k=0;k<7;k++){const ox=(k%4)*128,oy=Math.floor(k/4)*128,ey=oy+50,L=ox+42,R=ox+86,my=oy+94,mx=ox+64;
    const pupil=(x,y,rx=9,ry=12)=>{c.fillStyle=dk;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+3,y-4,3,0,7);c.fill()};
    const line=(pts,w=4,col=dk)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
    const brows=(dl,dr)=>{line([[L-10,ey-20+dl],[L+8,ey-20-dl]],5,br);line([[R-8,ey-20-dr],[R+10,ey-20+dr]],5,br)};
    if(k===0){pupil(L,ey);pupil(R,ey);brows(0,0);line([[mx-9,my],[mx,my+3],[mx+9,my]],4)}
    if(k===1){line([[L-9,ey+2],[L,ey+5],[L+9,ey+2]],4);line([[R-9,ey+2],[R,ey+5],[R+9,ey+2]],4);brows(0,0);line([[mx-9,my],[mx,my+3],[mx+9,my]],4)}
    if(k===2){line([[L-9,ey+3],[L,ey-5],[L+9,ey+3]],5);line([[R-9,ey+3],[R,ey-5],[R+9,ey+3]],5);brows(-2,-2);c.fillStyle='#7a2a2a';c.beginPath();c.moveTo(mx-13,my-3);c.quadraticCurveTo(mx,my+18,mx+13,my-3);c.closePath();c.fill()}
    if(k===3){for(const x of [L,R]){c.fillStyle='#fff';c.beginPath();c.arc(x,ey,11,0,7);c.fill();c.strokeStyle=dk;c.lineWidth=2;c.stroke();pupil(x,ey+1,4,5)}line([[L-10,ey-18],[L+8,ey-24]],5,br);line([[R-8,ey-24],[R+10,ey-18]],5,br);c.fillStyle=dk;c.beginPath();c.ellipse(mx,my+2,6,8,0,0,7);c.fill()}
    if(k===4){pupil(L,ey+2,8,10);pupil(R,ey+2,8,10);line([[L-11,ey-22],[L+9,ey-13]],6,br);line([[R-9,ey-13],[R+11,ey-22]],6,br);line([[mx-10,my+4],[mx,my],[mx+10,my+4]],4)}
    if(k===5){for(const x of [L,R]){line([[x-7,ey-7],[x+7,ey+7]],4);line([[x+7,ey-7],[x-7,ey+7]],4)}line([[mx-8,my+2],[mx+8,my+2]],4)}
    if(k===6){line([[L-8,ey-6],[L+6,ey],[L-8,ey+6]],4);line([[R+8,ey-6],[R-6,ey],[R+8,ey+6]],4);brows(3,3);c.fillStyle=dk;c.beginPath();c.ellipse(mx,my+2,8,6,0,0,7);c.fill()}}})}
function gunCalib(){const cl=THREE.SkeletonUtils.clone(CHR.tpl.Casual_Male);const mx=new THREE.AnimationMixer(cl),c=CHR.clips.find(a=>a.name==='Shoot_OneHanded');if(!c)return;const a=mx.clipAction(c);a.play();mx.setTime(c.duration*.45);cl.updateMatrixWorld(true);let f=null;cl.traverse(o=>{if(o.isBone&&o.name==='FistR')f=o});if(!f)return;CHR.gunQ=f.getWorldQuaternion(new THREE.Quaternion()).invert()}
function faceInit(){try{gunCalib()}catch(e){}const T=faceTex();T.anisotropy=1;CHR.fg=new THREE.PlaneGeometry(1,1);
  CHR.fm=[0,1,2,3,4,5,6].map(k=>{const t=T.clone();t.needsUpdate=true;t.repeat.set(.25,.5);t.offset.set((k%4)*.25,k<4?.5:0);return new THREE.MeshLambertMaterial({map:t,alphaTest:.5})});
  const v=new THREE.Vector3(),q=new THREE.Quaternion(),hs=new THREE.Vector3(),fi=CHS.indexOf('Face');
  for(const n of CHN){const tp=CHR.tpl[n];tp.updateMatrixWorld(true);let sk=null,head=null;tp.traverse(o=>{if(o.isSkinnedMesh)sk=o;if(o.isBone&&o.name==='Head')head=o});if(!sk||!head)continue;
    const g=sk.geometry,ps=g.attributes.position,sl=g.attributes._slot;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z1=-1e9;
    for(let i=0;i<ps.count;i++){if((sl.getX(i)|0)!==fi)continue;v.fromBufferAttribute(ps,i);sk.boneTransform(i,v);v.applyMatrix4(sk.matrixWorld);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y);z1=Math.max(z1,v.z)}
    if(x1<x0)continue;const w=(x1-x0)*1.25,cy=(y0+y1)/2;head.getWorldQuaternion(q);head.getWorldScale(hs);
    const pos=head.worldToLocal(new THREE.Vector3((x0+x1)/2,cy-.12*w,z1+.012));CHR.face[n]={pos,q:q.clone().invert(),s:w/hs.x}}}
function chColors(geo,src,col){const sl=src.attributes._slot,dc=src.attributes.color,n=sl.count,a=new Uint8Array(n*3),cache={};
  for(let i=0;i<n;i++){const s=sl.getX(i)|0,nm=CHS[s];let c=cache[s];
    if(!c){if(col[nm]){_chc.set(col[nm]);c=[_chc.r,_chc.g,_chc.b]}else{c=[Math.pow(dc.getX(i),1/2.2),Math.pow(dc.getY(i),1/2.2),Math.pow(dc.getZ(i),1/2.2)]}cache[s]=c}
    a[i*3]=c[0]*255;a[i*3+1]=c[1]*255;a[i*3+2]=c[2]*255}
  geo.setAttribute('color',new THREE.BufferAttribute(a,3,true))}
function chMake(g,name,col){const s=THREE.SkeletonUtils.clone(CHR.tpl[name]);let sk=null,bones={};s.traverse(o=>{if(o.isSkinnedMesh)sk=o;if(o.isBone)bones[o.name]=o});
  const src=sk.geometry,geo=new THREE.BufferGeometry();geo.setIndex(src.index);for(const k in src.attributes)if(k!=='color')geo.setAttribute(k,src.attributes[k]);
  if(!src.boundingSphere)src.computeBoundingSphere();geo.boundingSphere=src.boundingSphere.clone();geo.boundingSphere.radius*=1.5;geo.boundingBox=src.boundingBox;
  if(CHR.face[name]&&CHR.fm&&col.Skin)col.Face=col.Skin;chColors(geo,src,col);sk.geometry=geo;sk.material=CHR.mat;sk.castShadow=true;sk.userData._sh=1;g.add(s);
  const F=CHR.face[name];let face=null;if(F&&CHR.fm&&bones.Head){face=new THREE.Mesh(CHR.fg,CHR.fm[0]);face.position.copy(F.pos);face.quaternion.copy(F.q);face.scale.setScalar(F.s);face.userData._sh=1;bones.Head.add(face)}
  const mx=new THREE.AnimationMixer(s),acts={};for(const c of CHR.clips)acts[c.name]=mx.clipAction(c);
  const u=g.userData;Object.assign(u,{face,mood:0,bl:Math.random()*4,mx,acts,cur:null,bones,sk,col:{...col},model:name,lL:new THREE.Object3D(),lR:new THREE.Object3D(),aL:new THREE.Object3D(),aR:new THREE.Object3D(),body:s,
    recolor(k,v){u.col[k]=v;chColors(sk.geometry,src,u.col)}});
  chState(u,'Idle',0);mx.update(Math.random()*2);return u}
function chState(u,st,fade=.18,ts=1){const a=u.acts[st]||u.acts.Idle;if(u.cur===a){a.timeScale=ts;return}
  if(st==='Death'||st==='Jump'||st==='Punch'){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}
  const fam=n=>n&&n.replace(/L$/,''),prev=u.cur,same=prev&&fam(u.curN)===fam(st)&&st!==u.curN;
  a.reset();a.timeScale=ts;if(same){a.time=prev.time;fade=.08}a.play();if(prev)prev.crossFadeTo(a,fade,false);u.cur=a;u.curN=st}
// bovenlijf-laag (richten / slaan / geraakt) bovenop de benen
function chOv(u,nm,ts=1){const a=nm?u.acts[nm]:null;if(u.ov===a){if(a){a.timeScale=ts;if(nm==='PunchU'&&u.ovN!==u.punchN){a.reset();a.play();u.ovN=u.punchN}}return}
  if(u.ov)u.ov.fadeOut(.12);if(a){if(nm!=='ShootU'){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}a.reset();a.timeScale=ts;a.setEffectiveWeight(1);a.fadeIn(.1);a.play();u.ovN=u.punchN}u.ov=a}
function chAnim(g,u,t,mv,sp,aim){let dt=u.lt===undefined?0:t-u.lt;u.lt=t;if(dt<0||dt>.25)dt=.016;
  // snelheid meten uit de echte verplaatsing, zodat de voeten niet over de grond glijden
  const x=g.position.x,z=g.position.z;if(u.px!==undefined&&dt>0){let v=Math.hypot(x-u.px,z-u.pz)/dt;if(v>30)v=u.v||0;u.v=(u.v||0)+(v-(u.v||0))*Math.min(1,dt*9)}u.px=x;u.pz=z;
  const sc=g.scale.x||1,V=u.v||0,rel=V/sc;let st='Idle',ts=1,ov=null,ots=1;if(u.punch>0)u.punch-=dt;
  const isP=g===P.g,strafe=isP&&typeof AIM!=='undefined'&&AIM.on&&!P.car;let tw=0;
  if(u.ride)st='SitDown';else if(isP&&P.jy>0)st='Jump';else if(u.dead)st='Death';
  else{const pun=u.punch>0&&u.acts.PunchU,hit=!pun&&u.hurt>0&&u.acts.HitU;
    if(V>.35){const run=rel>2.75&&u.acts.Run&&!strafe;let r=rel/(run?CHRUN:CHWALK);
      if(strafe&&P.md!==undefined){let d=((P.md-P.a)%6.2832+9.4248)%6.2832-3.1416;if(Math.abs(d)>1.9){r=-r;d=((d+Math.PI)%6.2832+9.4248)%6.2832-3.1416}tw=Math.max(-1.1,Math.min(1.1,d))}
      ts=Math.sign(r)*Math.max(.6,Math.min(2.4,Math.abs(r)));
      ov=pun?'PunchU':(aim||strafe)?'ShootU':hit?'HitU':null;st=(run?'Run':'Walk')+(ov?'L':'');
      if(ov==='PunchU')ots=2.2;if(ov==='HitU')ots=1.6}
    else if(pun){st='Punch';ts=2.2;if(u.pnS!==u.punchN&&u.cur===u.acts.Punch){u.cur.reset();u.cur.play()}u.pnS=u.punchN}
    else if(aim||strafe)st='Shoot_OneHanded';
    else if(hit){st='Idle';ov='HitU';ots=1.6}}
  chState(u,st,st==='Walk'||st==='Run'?.25:.15,ts);if(u.acts.ShootU)chOv(u,ov,ots);u.acc=(u.acc||0)+dt;
  const far=g!==P.g&&(Math.abs(x-P.x)+Math.abs(z-P.z))>70;
  if(u.face&&!far){u.bl-=dt;if(u.hurt>0)u.hurt-=dt;let k=u.dead?5:u.hurt>0?6:u.mood||0;if(g===P.g)k=u.dead?5:aim||strafe?4:P.hp<30?6:0;if((k===0||k===4||k===2)&&u.bl<.13){k=1;if(u.bl<0)u.bl=2+Math.random()*4}const m=CHR.fm[k];if(u.face.material!==m)u.face.material=m}
  else if(u.hurt>0)u.hurt-=dt;
  if(far&&u.acc<.1)return;
  u.mx.update(u.acc);u.acc=0;
  // benen draaien naar de looprichting, bovenlijf blijft naar het doel kijken
  u.tw=(u.tw||0)+(tw-(u.tw||0))*Math.min(1,dt*10);if(Math.abs(u.tw)>.01){boneYaw(u.bones.Hips,-u.tw);boneYaw(u.bones.Torso,u.tw)}}
function chHat(u,mesh,y=0){const h=u.bones.Head;if(!h)return;const k=new THREE.Vector3();u.body.updateMatrixWorld(true);h.getWorldScale(k);mesh.scale.divide(k);mesh.position.divideScalar(k.y);mesh.position.y+=y/k.y;h.add(mesh)}
function chGun(u){const f=u.bones.FistR;const gun=new THREE.Object3D();if(!f){u.aR.add(gun);u.gun=gun;gunFor(u,'pistol');return gun}
  const k=new THREE.Vector3();u.body.updateMatrixWorld(true);f.getWorldScale(k);gun.scale.set(1/k.x,1/k.y,1/k.z);if(CHR.gunQ){gun.quaternion.copy(CHR.gunQ);gun.position.set(0,0,0)}else gun.position.set(0,.05/k.y,.12/k.z);f.add(gun);u.gun=gun;gunFor(u,'pistol');return gun}
// mensengrootte: model is 2 eenheden hoog -> x0,92 = ongeveer 1,85 m (auto's zijn ±4,3 m lang)
const HUMS=.87,CHWALK=1.9,CHRUN=3.4;
function humanCH(o){const g=new THREE.Group(),cop=!!o.cop,ty=o.type||'norm',sk=o.skin||pick(SKIN);
  let sh=o.shirt||pick(CIVC),pa=o.pants||pick(['#2a2030','#2b3550','#3a3a42','#4a4038','#1e2a3a','#5a4a3a','#2a3a2a']);
  const fem=ty==='hijab'||(Math.random()<.45&&!cop&&ty!=='biz'),hairC=ty==='old'?pick(['#d8d8d8','#b8b8b8','#f0f0f0']):pick(HAIR);
  if(ty==='jog'){sh=pick(['#ff5a3a','#2ee6c8','#ffcf3f','#7a5cff']);pa='#1a1a22'}
  let name,col={Skin:sk,Shirt:sh,Pants:pa,Hair:hairC,Belt:'#1a1410'};
  if(cop){name=Math.random()<.3?'Worker_Female':'Worker_Male';Object.assign(col,{Shirt:'#203a78',Pants:'#1a2440',Vest:'#d8e83a',Hat:'#101a38',Hair:hairC})}
  else if(ty==='biz'){name=fem?'Suit_Female':'Suit_Male';Object.assign(col,{Shirt:'#f4f4f4',Black:pick(['#22242a','#2a3040','#3a3a3a']),Details:pick(['#a02030','#2040a0','#207040']),Belt:'#111'})}
  else if(ty==='old'){name=fem?'OldClassy_Female':'OldClassy_Male';Object.assign(col,{Pants:pick(['#6a6058','#4a4a52','#5a5040']),Detail:pick(['#5a3a22','#3a2a4a','#7a2a2a']),Hat:'#1a1a1a'})}
  else if(ty==='doc'){name=fem?'Doctor_Female_Young':'Doctor_Male_Young';Object.assign(col,{Main:'#f2f2f2',Black:sh,Brown:'#3a2a20'})}
  else if(fem){name=pick(['Casual_Female','Casual2_Female']);}
  else name=pick(['Casual_Male','Casual2_Male','Casual3_Male','Casual_Bald']);
  if(ty==='hijab')col.Hair=pick(['#2a3a5a','#5a2a3a','#e8d8c8','#1a1a1a','#3a5a4a']);
  if(o.hoodUp)col.Hair=sh;
  const u=chMake(g,name,col);
  if(o.cap&&!cop){const cc=o.capCol||'#1d1226',cap=new THREE.Group();const m=MAT(cc);const a=new THREE.Mesh(new THREE.SphereGeometry(.42,12,8,0,Math.PI*2,0,Math.PI*.5),m);const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.04,.36),m);b.position.set(0,.02,.38);cap.add(a,b);chHat(u,cap,.62)}
  if(o.gun)u.gun=chGun(u);
  g.scale.setScalar((o.s?o.s*HUMS/1.45:HUMS)*(ty==='kid'?.72:ty==='old'?.95:1));scene.add(g);return g}
function heroCH(){const CL=(S.ow&&S.ow.cloth)||{},g=new THREE.Group(),hood=CL.hood||'#1e1d28',neon=CL.neon||'#8ee05a';
  const u=chMake(g,'Casual2_Male',{Skin:'#c8906a',Shirt:hood,Pants:CL.pants||'#2b3550',Belt:neon,Hair:'#1a1210'});
  const cap=new THREE.Group(),bm=MAT('#111116'),nm=new THREE.MeshBasicMaterial({color:neon});const a=new THREE.Mesh(new THREE.SphereGeometry(.44,14,8,0,Math.PI*2,0,Math.PI*.5),bm);const b=new THREE.Mesh(new THREE.BoxGeometry(.52,.05,.38),nm);b.position.set(0,.02,-.4);cap.add(a,b);chHat(u,cap,.64);
  const ch=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,6,18,Math.PI),new THREE.MeshLambertMaterial({color:'#ffcf3f',emissive:'#6a4a00'}));ch.rotation.z=Math.PI;const tor=u.bones.Torso;if(tor){const k=new THREE.Vector3();tor.getWorldScale(k);ch.scale.divide(k);ch.position.set(0,.33/k.y,.17/k.z);tor.add(ch)}
  u.gun=chGun(u);g.scale.setScalar(HUMS*1.03);scene.add(g);return g}

function human(o){if(CHR.ok)return humanCH(o);
  const g=new THREE.Group(),cop=!!o.cop,ty=o.type||'norm',sk=o.skin;
  let sh=o.shirt,pa=o.pants||pick(['#2a2030','#2b3550','#3a3a42','#4a4038','#1e2a3a','#5a4a3a','#2a3a2a']),shoe=cop?'#111':pick(SHOE);
  if(ty==='jog'){sh=pick(['#ff5a3a','#2ee6c8','#ffcf3f','#7a5cff']);pa='#1a1a22';shoe=pick(['#f2f2f2','#ff3bb0','#2ee6ff'])}
  if(ty==='biz'){sh='#f4f4f4';pa=pick(['#22242a','#2a3040','#3a3a3a']);shoe='#1a1210'}
  if(ty==='old'){pa=pick(['#6a6058','#4a4a52','#5a5040'])}
  const fem=ty==='hijab'||(Math.random()<.45&&!cop&&ty!=='biz'),hairC=ty==='old'?pick(['#d8d8d8','#b8b8b8','#f0f0f0']):pick(HAIR),hs=Math.floor(Math.random()*5);
  const shorts=ty==='jog'||(Math.random()<.12&&!cop);
  const leg=()=>mg([[gCap(.11,.5),shorts?sk:pa,0,-.38,0],...(shorts?[[gCap(.125,.16),pa,0,-.16,0]]:[]),[gCap(.115,.2),shoe,0,-.78,.07,Math.PI/2,0,0],[gBox(.24,.04,.36),shoe==='#f2f2f2'?'#d0d0d0':'#f2f2f2',0,-.86,.07]]);
  const lL=leg();lL.position.set(-.14,.86,0);const lR=leg();lR.position.set(.14,.86,0);
  const ph=ty==='stud'||(!cop&&Math.random()<.15);
  const sleeve=ty==='biz'?pick(['#22242a','#2a3040']):sh,jc=ty==='biz'?sleeve:null;
  const arm=(right)=>mg([[gCap(.09,.42),sleeve,0,-.3,0],[gSph(.085,8,6),sk,0,-.62,0],
    ...(right&&ph?[[gBox(.09,.16,.03),'#101018',0,-.64,.08],[gBox(.07,.12,.01),'#6fd3ff',0,-.64,.1]]:[]),
    ...(right&&ty==='biz'?[[gBox(.42,.3,.1),'#3a2418',0,-.84,0],[gBox(.12,.05,.04),'#c8a040',0,-.68,0]]:[]),
    ...(!right&&ty==='old'?[[gCyl(.025,.025,1.05,6),'#5a3a22',0,-.95,.08]]:[])]);
  const aL=arm(0);aL.position.set(-.38,1.52,0);const aR=arm(1);aR.position.set(.38,1.52,0);
  const B=[];
  // romp: afgerond, buik/borst
  B.push([gCap(.27,.32),sh,0,1.2,0,0,0,0],[gCap(.2,.3),shade(pa,.8),0,.94,0,0,0,Math.PI/2]);
  if(jc){B.push([gBox(.2,.62,.42),jc,-.18,1.2,.02],[gBox(.2,.62,.42),jc,.18,1.2,.02],[gBox(.07,.42,.02),pick(['#a02030','#2040a0','#207040']),0,1.26,.27])}
  else if(!cop&&ty!=='jog'&&Math.random()<.4){const c2=pick(['#3a3a42','#5a3a2a','#2a3a5a','#6a6a5a','#7a2a3a','#c8b070']);B.push([gBox(.2,.6,.46),c2,-.2,1.2,0],[gBox(.2,.6,.46),c2,.2,1.2,0],[gBox(.5,.1,.46),c2,0,1.5,0])}
  else if(!cop&&Math.random()<.5){const pr=pick(['#f4eefa','#ffcf3f','#ff9be0','#8ee05a','#1a1a1a','#2ee6ff']);B.push([gSph(.09,8,6),pr,0,1.28,.25])}
  if(ty==='jog')B.push([gBox(.5,.04,.04),'#f2f2f2',0,1.4,.27]);
  if(cop){B.push([gBox(.6,.5,.46),'#d8e83a',0,1.26,0],[gBox(.61,.06,.47),'#c8c8d0',0,1.18,0],[gBox(.61,.06,.47),'#c8c8d0',0,1.36,0],[gBox(.12,.12,.02),'#ffcf3f',-.17,1.44,.24],[gBox(.08,.16,.06),'#111',.2,1.46,.23],[gBox(.12,.18,.14),'#111',.33,.9,.05])}
  if(ty==='stud'||(!cop&&Math.random()<.2))B.push([gBox(.42,.5,.2),pick(['#3a2a4a','#2a4a3a','#6a3a2a','#2a2a2a','#c03040']),0,1.25,-.32]);
  else if(fem&&!cop&&Math.random()<.4)B.push([gBox(.26,.28,.1),pick(['#6a4a30','#a02040','#1a1a1a']),.34,1.0,0]);
  // nek + hoofd
  const H0=B.length;B.push([gCyl(.09,.1,.12,8),sk,0,1.6,0],[gSph(.24,14,10),sk,0,1.84,0],[gSph(.06,6,5),sk,-.24,1.84,0],[gSph(.06,6,5),sk,.24,1.84,0],
    [gSph(.035,6,5),'#ffffff',-.08,1.88,.21],[gSph(.035,6,5),'#ffffff',.08,1.88,.21],[gSph(.022,6,5),'#1a1010',-.08,1.88,.24],[gSph(.022,6,5),'#1a1010',.08,1.88,.24],
    [gSph(.045,6,5),shade(sk,.9),0,1.82,.24],[gBox(.09,.025,.03),'#7a3a3a',0,1.75,.22],[gBox(.09,.025,.03),'#3a2a20',-.08,1.93,.215],[gBox(.09,.025,.03),'#3a2a20',.08,1.93,.215]);
  if(!fem&&!cop&&ty!=='kid'&&Math.random()<.3)B.push([gSph(.2,10,8,Math.PI*.55,Math.PI*.45),hairC,0,1.8,.03]);
  if(ty==='old'||(!cop&&Math.random()<.12))B.push([gBox(.36,.03,.02),'#2a2a2a',0,1.89,.235],[gBox(.1,.08,.01),'#9ad0ff',-.08,1.89,.24],[gBox(.1,.08,.01),'#9ad0ff',.08,1.89,.24]);
  if(ty==='stud'&&Math.random()<.6)B.push([gBox(.56,.05,.08),'#1a1a1a',0,2.07,0],[gBox(.08,.16,.16),pick(['#ff3bb0','#2ee6ff','#f2f2f2']),-.27,1.86,0],[gBox(.08,.16,.16),'#1a1a1a',.27,1.86,0]);
  if(cop){B.push([gCyl(.26,.27,.14,14),'#101a38',0,2.03,0],[gCyl(.275,.275,.05,14),'#f4f4f4',0,1.97,0],[gBox(.32,.04,.24),'#101a38',0,1.95,.24],[gBox(.08,.08,.02),'#ffcf3f',0,2.03,.27])}
  else if(ty==='hijab'){const hc=pick(['#2a3a5a','#5a2a3a','#e8d8c8','#1a1a1a','#3a5a4a']);B.push([gSph(.29,12,10,0,Math.PI*.62),hc,0,1.85,-.02],[gCap(.23,.2),hc,0,1.6,-.04])}
  else if(o.cap){const cc=o.capCol||'#1d1226';B.push([gSph(.26,12,8,0,Math.PI*.5),cc,0,1.9,0],[gBox(.3,.03,.24),cc,0,1.92,.26])}
  else if(o.hoodUp){B.push([gSph(.3,12,8,0,Math.PI*.58),sh,0,1.86,-.02,-.3,0,0])}
  else if(ty==='jog'){B.push([gSph(.26,12,8,0,Math.PI*.4),hairC,0,1.87,0],[gCyl(.25,.25,.06,14),pick(['#f2f2f2','#ff3bb0']),0,1.95,0])}
  else if(Math.random()<.12&&!fem){const bc=pick(['#c03040','#2a2a2a','#2a5a8a','#c8a040']);B.push([gSph(.27,12,8,0,Math.PI*.5),bc,0,1.9,0],[gSph(.08,6,5),bc,0,2.16,0])}
  else if(fem){B.push([gSph(.26,12,8,0,Math.PI*.55),hairC,0,1.86,-.01]);if(hs<2)B.push([gSph(.12,8,6),hairC,0,2.1,-.12]);else if(hs<4)B.push([gCap(.17,.4),hairC,0,1.62,-.13]);else B.push([gCap(.08,.3),hairC,0,1.55,-.2])}
  else if(hs===0){}
  else if(hs===1){B.push([gSph(.26,12,8,0,Math.PI*.4),hairC,0,1.87,0])}
  else if(hs===2){B.push([gSph(.26,12,8,0,Math.PI*.45),hairC,0,1.87,0],[gBox(.1,.14,.3),hairC,0,2.1,0])}
  else B.push([gSph(.27,12,8,0,Math.PI*.5),hairC,0,1.86,-.01],[gSph(.12,8,6),hairC,0,2.08,.08]);
  for(let i=H0;i<B.length;i++){const b=B[i].slice();while(b.length<8)b.push(0);const k=.8;b[2]*=k;b[3]=1.6+(b[3]-1.6)*k;b[4]*=k;b[8]=k;B[i]=b}
  const body=mg(B);g.add(lL,lR,body,aL,aR);
  if(o.gun){const gun=new THREE.Mesh(new THREE.BoxGeometry(.08,.12,.4),MAT('#111'));gun.position.set(0,-.62,.18);aR.add(gun);g.userData.gun=gun}
  Object.assign(g.userData,{lL,lR,aL,aR,body});g.scale.setScalar((o.s||1.45)*(ty==='kid'?.72:ty==='old'?.95:1));scene.add(g);return g;
}
function dogMesh(){const c=pick(['#c8a070','#3a2a20','#f0e8d8','#1a1a1a','#8a5a30']);
  const g=new THREE.Group();const body=mg([[gCap(.16,.45),c,0,.5,0,Math.PI/2,0,0],[gSph(.15,10,8),c,0,.68,.36],[gBox(.1,.1,.14),shade(c,.85),0,.64,.5],[gSph(.03,6,5),'#111',0,.66,.57],[gBox(.06,.12,.04),shade(c,.7),-.08,.82,.34],[gBox(.06,.12,.04),shade(c,.7),.08,.82,.34],[gCyl(.03,.02,.3,6),c,0,.62,-.38,-.8,0,0]]);
  g.add(body);const legs=[];for(const [x,z] of [[-.09,.22],[.09,.22],[-.09,-.22],[.09,-.22]]){const l=mg([[gCap(.045,.22),c,0,-.16,0]]);l.position.set(x,.42,z);g.add(l);legs.push(l)}
  g.userData.legs=legs;g.scale.setScalar(1.3);scene.add(g);return g}
function bikeMesh(){const g=new THREE.Group(),c=pick(['#c03040','#2a5a8a','#1a1a1a','#2ea050','#f0f0f0']);
  const w=new THREE.TorusGeometry(.32,.04,6,16);const m=mg([[w,'#1a1a1a',0,.34,.5,0,Math.PI/2,0],[w,'#1a1a1a',0,.34,-.5,0,Math.PI/2,0],[gBox(.05,.05,.95),c,0,.62,0],[gBox(.05,.5,.05),c,0,.5,-.18,.3,0,0],[gBox(.05,.45,.05),c,0,.55,.4,-.3,0,0],[gBox(.4,.04,.04),'#333',0,.82,.48],[gBox(.14,.05,.24),'#111',0,.82,-.2]]);
  g.add(m);scene.add(g);g.scale.setScalar(1.45);return g}
function animH(g,t,mv,sp=10,aim){if(g.userData.mx)return chAnim(g,g.userData,t,mv,sp,aim);const u=g.userData,ph=t*sp+(u.ph||(u.ph=Math.random()*6.28)),k=sp>12?1:.75+sp*.02,s=mv?Math.sin(ph)*.62*k:0;
  if(mv)g.position.y+=Math.abs(Math.cos(ph))*.07*k*g.scale.x;else g.position.y+=Math.sin(t*1.7+u.ph)*.008;
  u.lL.rotation.x=s;u.lR.rotation.x=-s;u.lL.rotation.z=u.lR.rotation.z=0;u.aL.rotation.x=mv?-s*.85:Math.sin(t*1.3+u.ph)*.05;u.aR.rotation.x=aim?-1.5:mv?s*.85:-Math.sin(t*1.3+u.ph)*.05;u.aL.rotation.z=mv?.08:.04;u.aR.rotation.z=mv?-.08:-.04;
  if(u.body){u.body.rotation.y=mv?Math.sin(ph)*.12*k:0;u.body.rotation.x=mv?.05*k:0}}
const WIDE=w=>w>=5.5,LANEO=w=>w/4+.35,SPOT=w=>LANEO(w)+2.42,AH=w=>WIDE(w)?SPOT(w)+1.25:w/2+1.1,BIKE=w=>WIDE(w)?AH(w)+1.15:AH(w),SWE=w=>AH(w)+(WIDE(w)?2.5:1.9),CURB=.16;
var SEGG=new Map();
function segAdd(roads){for(const r of roads){const p=r.p;for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10;if(x1===x2&&z1===z2)continue;const sg={x1,z1,x2,z2,ah:AH(r.w),sw:r.o?AH(r.w)+.9:SWE(r.w)},e=sg.sw;
  for(let gx=Math.floor((Math.min(x1,x2)-e)/20);gx<=Math.floor((Math.max(x1,x2)+e)/20);gx++)for(let gz=Math.floor((Math.min(z1,z2)-e)/20);gz<=Math.floor((Math.max(z1,z2)+e)/20);gz++){const k=gx+','+gz;let L=SEGG.get(k);if(!L)SEGG.set(k,L=[]);L.push(sg)}}}}
function segD(sg,x,z){const dx=sg.x2-sg.x1,dz=sg.z2-sg.z1,t=Math.max(0,Math.min(1,((x-sg.x1)*dx+(z-sg.z1)*dz)/(dx*dx+dz*dz)));return Math.hypot(x-sg.x1-dx*t,z-sg.z1-dz*t)}
function nearRoad(x,z,m){const L=SEGG.get(Math.floor(x/20)+','+Math.floor(z/20));if(!L)return false;for(const sg of L)if(segD(sg,x,z)<sg.ah+m)return true;return false}
function onAsph(x,z,skip){const L=SEGG.get(Math.floor(x/20)+','+Math.floor(z/20));if(!L)return false;for(const sg of L)if(sg!==skip&&segD(sg,x,z)<sg.ah-.05)return true;return false}
function gy(x,z){const b=bh(x,z),L=SEGG.get(Math.floor(x/20)+','+Math.floor(z/20));if(!L)return b;let side=false;for(const sg of L){const d=segD(sg,x,z);if(d<sg.ah)return b;if(d<sg.sw)side=true}return b+(side?CURB:0)}
function place(g,x,z,a,y){g.position.set(x,y===undefined?gy(x,z):y,z);if(a!==undefined)g.rotation.y=Math.PI/2-a}
const bubCache={};
function bubble(col,glyph){
  const k=col+glyph;if(!bubCache[k])bubCache[k]=canvasTex(128,128,(c)=>{c.fillStyle=col;c.beginPath();c.roundRect(18,8,92,84,22);c.fill();c.beginPath();c.moveTo(50,88);c.lineTo(64,116);c.lineTo(78,88);c.fill();c.fillStyle='#1d1226';c.font='bold 64px Rubik,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(glyph,64,52)});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:bubCache[k],depthWrite:false}));s.scale.set(.9,.9,1);s.position.y=2.55;return s;
}
function sign(text,col,sub){
  const t=canvasTex(512,180,(c)=>{c.fillStyle='rgba(26,16,36,.92)';c.beginPath();c.roundRect(10,10,492,120,22);c.fill();c.strokeStyle=col;c.lineWidth=8;c.shadowColor=col;c.shadowBlur=24;c.stroke();c.fillStyle=col;c.font='58px Bungee,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,74);c.shadowBlur=0;if(sub){c.fillStyle='#f4eefa';c.font='600 30px Rubik,sans-serif';c.fillText(sub,256,158)}});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false}));s.scale.set(7,2.46,1);return s;
}
// losse onderdelen (blokjes) van een voertuig samenvoegen tot 1-2 meshes: veel minder tekenopdrachten (gsm!)
const MERGEC={},MRGL=new THREE.MeshLambertMaterial({vertexColors:true}),MRGB=new THREE.MeshBasicMaterial({vertexColors:true});
function mergeParts(g,keep,key){const B={};
  for(const o of g.children){if(!o.isMesh||o.isInstancedMesh||o.children.length||(keep&&keep.includes(o)))continue;const mt=o.material;if(Array.isArray(mt)||mt.map||mt.transparent)continue;
    const lit=mt.isMeshLambertMaterial&&!(mt.emissive&&mt.emissive.getHex()),bas=mt.isMeshBasicMaterial;if(!lit&&!bas)continue;(B[lit?'L':'B']=B[lit?'L':'B']||[]).push(o)}
  for(const k in B){const L=B[k];if(L.length<2)continue;const ck=key&&key+k;let geo=ck&&MERGEC[ck];
    if(!geo){const P=[],N=[],C=[];for(const o of L){o.updateMatrix();const gg=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix);const pa=gg.attributes.position,na=gg.attributes.normal,c=o.material.color;
        for(let i=0;i<pa.count;i++){P.push(pa.getX(i),pa.getY(i),pa.getZ(i));N.push(na.getX(i),na.getY(i),na.getZ(i));C.push(c.r,c.g,c.b)}gg.dispose()}
      geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));geo.computeBoundingSphere();if(ck)MERGEC[ck]=geo}
    for(const o of L)g.remove(o);g.add(new THREE.Mesh(geo,k==='L'?MRGL:MRGB))}
  return g}
// echte maat van een voertuig (voor botsingen), gemeten aan het model zelf
function vehSize(c){if(c.hb)return c.hb;const g=c.g;if(!g)return c.hb=[.95,2.2];const r=g.rotation.y,px=g.position.x,py=g.position.y,pz=g.position.z;g.rotation.y=0;g.position.set(0,0,0);g.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(g);g.rotation.y=r;g.position.set(px,py,pz);g.updateMatrixWorld(true);return c.hb=[Math.max(.3,(b.max.x-b.min.x)/2*.96),Math.max(.6,(b.max.z-b.min.z)/2*.97)]}
function carMesh(color,police){
  const g=new THREE.Group(),bc=police?'#eef2f8':color,body=MAT(bc),glass=new THREE.MeshLambertMaterial({color:'#5a7088',emissive:'#101820'}),dark=MAT('#18161c'),chrome=MAT('#b8bcc4');
  const add=(geo,m,x,y,z,rx=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;g.add(o);return o};
  // onderkant + carrosserie met schuine motorkap
  add(new THREE.BoxGeometry(1.86,.5,4.3),body,0,.6,0);
  add(new THREE.BoxGeometry(1.84,.2,1.25),body,0,.92,1.45,-.08);
  add(new THREE.BoxGeometry(1.84,.2,.8),body,0,.92,-1.72,.06);
  // cabine: ruiten rondom, dak
  add(new THREE.BoxGeometry(1.62,.56,2.0),glass,0,1.2,-.2);
  add(new THREE.BoxGeometry(1.66,.08,1.7),body,0,1.52,-.3);
  add(new THREE.BoxGeometry(.08,.56,.12),body,.8,1.2,-.25);add(new THREE.BoxGeometry(.08,.56,.12),body,-.8,1.2,-.25);
  // bumpers, grille, nummerplaten, spiegels
  add(new THREE.BoxGeometry(1.9,.22,.16),dark,0,.42,2.16);add(new THREE.BoxGeometry(1.9,.22,.16),dark,0,.42,-2.16);
  add(new THREE.BoxGeometry(.8,.16,.04),dark,0,.72,2.16);
  const pm=new THREE.MeshBasicMaterial({color:'#f4f4f4'}),pr=new THREE.MeshBasicMaterial({color:'#b0202a'});
  add(new THREE.BoxGeometry(.52,.13,.03),pm,0,.42,2.25);add(new THREE.BoxGeometry(.52,.13,.03),pm,0,.42,-2.25);add(new THREE.BoxGeometry(.4,.04,.035),pr,0,.42,-2.25);
  add(new THREE.BoxGeometry(.18,.1,.12),body,.98,1.02,.8);add(new THREE.BoxGeometry(.18,.1,.12),body,-.98,1.02,.8);
  // wielen met velg en wielkast
  const wg=new THREE.CylinderGeometry(.36,.36,.26,14);wg.rotateZ(Math.PI/2);const rg=new THREE.CylinderGeometry(.2,.2,.27,10);rg.rotateZ(Math.PI/2);const wm=MAT('#141016');
  for(const [x,z] of [[.86,1.35],[-.86,1.35],[.86,-1.35],[-.86,-1.35]]){add(wg,wm,x,.36,z);add(rg,chrome,x*1.01,.36,z);add(new THREE.BoxGeometry(.06,.1,1.0),dark,x*1.09,.72,z)}
  // lichten
  const hl=new THREE.MeshBasicMaterial({color:'#fff4c8'}),tl=new THREE.MeshBasicMaterial({color:'#ff3040'});
  for(const x of [-.64,.64]){add(new THREE.BoxGeometry(.4,.14,.06),hl,x,.78,2.15);add(new THREE.BoxGeometry(.36,.14,.06),tl,x,.8,-2.15)}
  if(police){add(new THREE.BoxGeometry(1.88,.18,4.32),MAT('#2f5fd0'),0,.66,0);const r1=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.28),new THREE.MeshBasicMaterial({color:'#ff2a3a'})),r2=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.28),new THREE.MeshBasicMaterial({color:'#2a6aff'}));r1.position.set(-.3,1.63,-.3);r2.position.set(.3,1.63,-.3);g.add(r1,r2);g.userData.bar=[r1,r2]}
  mergeParts(g,g.userData.bar,'car'+bc+(police?'p':''));g.scale.setScalar(1.25);scene.add(g);return g;
}

// ================= entiteiten
const P={x:0,z:0,a:Math.PI/2,hp:100,st:100,car:null,g:null,mv:false,fireT:0,aimT:0};
let keb=null,tutN=0;
let dealers=[],klanten=[],civs=[],cops=[],cars=[],coins=[],tracers=[],shop=null,gar=null,tool=null,busy=true,high=null,coinMesh=null,ring=null,arrows=[];
const dmy=new THREE.Object3D();
function spawnDealer(){
  const used=dealers.map(d=>d.who.n),who=pick(DEALERS.filter(d=>!used.includes(d.n)));
  const p=roadSpot(60,450);const stock=[];while(stock.length<3){const s=wpick(allowed());if(!stock.includes(s))stock.push(s)}
  const g=human({shirt:who.hood,skin:who.skin,cap:who.cap,hoodUp:!who.cap,pants:'#262030'});g.add(bubble('#8ee05a','!'));
  dealers.push({...p,a:rnd(0,6),who,stock,g,ph:rnd(0,6),flee:0});
}
function spawnKlant(){
  const used=klanten.map(k=>k.who.n),free=KLANTEN.filter(k=>!used.includes(k[0])),known=free.filter(k=>tr(k[0])>0);
  const [n,hood,skin]=known.length&&Math.random()<.5?pick(known):pick(free);
  const ti=trI(n),p=roadSpot(50,420);const mine=STRAINS.filter(s=>S.stash[s.id]>0),s=mine.length&&Math.random()<.6+ti*.06?pick(mine):wpick(allowed());
  const g=1+Math.floor(Math.random()*3)+[0,1,2,4,6][ti]+Math.floor(Math.random()*(ti+1)),ppg=14+Math.floor(Math.random()*7)+({c:0,u:2,r:5,l:10})[s.r]+[0,1,3,5,8][ti];
  const L=[[`Psst... hebt gij ${g} g ${s.n}? Ik geef ${g*ppg} munten.`,`Ik zoek ${s.n}, ${g} gram. Ik betaal goed: ${g*ppg}.`,`Mijn dealer is weg. ${g} g ${s.n} voor ${g*ppg}, deal?`],
    [`Hé, gij weer! ${g} g ${s.n}? ${g*ppg} munten.`,`Vorige keer was goed spul. ${g} g ${s.n} voor ${g*ppg}?`],
    [`Mijn vaste man! ${g} g ${s.n}, ik leg ${g*ppg} op tafel.`,`Mijn maten willen ook. ${g} g ${s.n} voor ${g*ppg}.`],
    [`Broer! Ik heb een feestje: ${g} g ${s.n}. ${g*ppg} munten, plus een tip.`,`Voor u altijd: ${g} g ${s.n} aan ${ppg} per gram.`],
    [`Familie! Groot feest. ${g} g ${s.n}, ${g*ppg} munten en een dikke tip.`,`Ik vertrouw niemand anders. ${g} g ${s.n} voor ${g*ppg}.`]][ti];
  const gr=human({shirt:hood,skin,cap:0});gr.add(bubble(ti>=2?TRUST[ti][2]:'#6fd3ff',ti>=2?'♥':'€'));
  klanten.push({...p,a:rnd(0,6),who:{n,hood,skin,cap:0},s,g,ppg,tip:[0,0,0,.1,.2][ti],line:pick(L),g3:gr,ph:rnd(0,6),flee:0});
}
const CIVC=['#c9a27e','#5a8fa8','#a0506a','#6a8a5a','#d8d0c4','#8a6ab0','#c07a3a','#4a4a5a'],SKIN=['#f2d2bc','#e8b48a','#c99067','#a8754e','#8a5a38','#5a3520'];
const bikes=[];
function spawnCiv(){const ty=pick(NTYPES),e={x:0,z:0,a:0,w:null,flee:0,ph:rnd(0,6),ty,sp:ty==='jog'?3.4:ty==='old'?.75:ty==='kid'?1.7:rnd(1.1,1.6)};placeOn(e,PG,false);e.g=human({shirt:pick(CIVC),skin:pick(SKIN),cap:Math.random()<.18?1:0,capCol:pick(CIVC),type:ty==='dog'?'norm':ty});if(ty==='dog'){e.dog=dogMesh();e.sp=1.2}civs.push(e)}
function spawnBike(){const e={x:0,z:0,a:0,w:null,ph:rnd(0,6),bike:1};const q=roadSpot(20,140);e.x=q.x;e.z=q.z;placeOn(e,CG,true);e.g=human({shirt:pick(CIVC),skin:pick(SKIN),type:pick(['norm','stud','jog'])});e.bk=bikeMesh();bikes.push(e)}
function spawnCop(far){
  const e={x:0,z:0,a:0,w:null,hp:100,mode:'patrol',cool:rnd(.5,1.5),lost:0,ph:rnd(0,6),seen:0};
  for(let t=0;t<30;t++){placeOn(e,PG,false);if(Math.hypot(e.x-P.x,e.z-P.z)>(far||120))break}
  e.g=human({shirt:'#203a78',pants:'#1a2440',skin:pick(SKIN),cop:1,gun:1});
  const rg=new THREE.Group();
  const fill=new THREE.Mesh(new THREE.CircleGeometry(COPR,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#fff3a0',transparent:true,opacity:.07,depthWrite:false}));
  const edge=new THREE.Mesh(new THREE.RingGeometry(COPR-.3,COPR,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#fff3a0',transparent:true,opacity:.5,depthWrite:false}));
  rg.add(fill,edge);rg.position.y=.14;scene.add(rg);e.rg=rg;e.fill=fill;e.edge=edge;
  e.alert=bubble('#ff4a5e','!');e.alert.visible=false;e.g.add(e.alert);e.eye=bubble('#ffcf3f','👀');e.eye.visible=false;e.g.add(e.eye);
  cops.push(e);
}
const COPR=13;
const CARC=['#a03040','#2f5f9f','#d8d8d8','#3a3a42','#c8a040','#3f7a4a','#7a3fa0','#e06a2a'];
function spawnCar(parked){const e={x:0,z:0,a:0,w:null,speed:0,driver:!parked,ph:0};e.g=carMesh(pick(CARC));cars.push(e);return e}
function freeSpot(a,b){const n=SPOTS.length,o=Math.floor(Math.random()*n);for(let k=0;k<n;k++){const s=SPOTS[(o+k*37)%n];if(s.occ)continue;const d=Math.hypot(s.x-P.x,s.z-P.z);if(d>=a&&d<=b&&carFree(null,s.x,s.z))return s}return null}
function spawnCoin(){const p=roadSpot(8,260);coins.push({...p,big:Math.random()<.12,ph:rnd(0,6)})}

// ================= invoer
const inp={x:0,y:0},keys={};let jid=null,jx=0,jy=0,sprint=false,fireHeld=false;
const joyB=$('joyB'),joyK=$('joyK');
$('touch').addEventListener('pointerdown',e=>{if(jid!==null||busy)return;const q=TP(e);jid=e.pointerId;jx=q.x;jy=q.y;joyB.style.left=jx+'px';joyB.style.top=jy+'px';joyB.style.display='block';joyK.style.transform='';$('touch').setPointerCapture(jid);$('hint').style.display='none';audio()});
$('touch').addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;const q=TP(e);let dx=q.x-jx,dy=q.y-jy;const m=Math.hypot(dx,dy),max=52;if(m>max){dx*=max/m;dy*=max/m}joyK.style.transform=`translate(${dx}px,${dy}px)`;inp.x=dx/max;inp.y=dy/max});
const jEnd=e=>{if(e.pointerId!==jid)return;jid=null;inp.x=inp.y=0;joyB.style.display='none'};
$('touch').addEventListener('pointerup',jEnd);$('touch').addEventListener('pointercancel',jEnd);
const hold=(id,on,off)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');audio();on()});const up=()=>{b.classList.remove('on');off&&off()};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);b.addEventListener('contextmenu',e=>e.preventDefault())};
hold('bA',()=>act());hold('bB',()=>sprint=true,()=>sprint=false);hold('bF',()=>{fireHeld=true;fire()},()=>fireHeld=false);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=1;audio();if(busy)return;if(k==='e'||k==='enter')act();if(k==='f'){fireHeld=true;fire()}if(k==='shift')sprint=true;if(k==='r')cycleW()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=0;if(k==='shift')sprint=false;if(k===' '||k==='f')fireHeld=false});
$('wpn').addEventListener('click',()=>cycleW());

// ================= geluid en muziek (alles live opgewekt met Web Audio)
let AC=null,OUT=null,MUS=null,SFX=null,VERB=null,DLY=null,NOISE=null,engine=null,siren=null;
const SND={mus:1,sfx:1,mv:.8,sv:.9,px:1};try{const o=JSON.parse(localStorage.getItem('bdg-snd')||'{}');SND.mus=o.mus??1;SND.sfx=o.sfx??1;SND.px=0;SND.mv=o.mv??.8;SND.sv=o.sv??.9;SND.vox=o.vox??1}catch(e){}
function sndSave(){try{localStorage.setItem('bdg-snd',JSON.stringify(SND))}catch(e){}if(AC){MUS.gain.setTargetAtTime(SND.mus?.62*SND.mv:0,AC.currentTime,.1);SFX.gain.setTargetAtTime(SND.sfx?SND.sv:0,AC.currentTime,.05)}sndUi()}
function sndUi(){const b=$('sndBtn');if(b)b.innerHTML=SND.mus||SND.sfx?'<svg viewBox="0 0 20 20"><path d="M3 7h3l5-4v14l-5-4H3Z" fill="#f4eefa"/><path d="M14 6.5a5 5 0 0 1 0 7M16.5 4a8.5 8.5 0 0 1 0 12" stroke="#f4eefa" stroke-width="1.8" fill="none"/></svg>':'<svg viewBox="0 0 20 20"><path d="M3 7h3l5-4v14l-5-4H3Z" fill="#8d7c98"/><path d="M14 7l5 6M19 7l-5 6" stroke="#ff5a6e" stroke-width="2"/></svg>'}
function audio(){
  if(AC){if(AC.state!=='running')AC.resume().catch(()=>{});return}
  try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  OUT=AC.createDynamicsCompressor();OUT.threshold.value=-14;OUT.ratio.value=4;OUT.connect(AC.destination);
  MUS=AC.createGain();MUS.gain.value=SND.mus?.62*SND.mv:0;MUS.connect(OUT);
  SFX=AC.createGain();SFX.gain.value=SND.sfx?SND.sv:0;SFX.connect(OUT);
  VERB=AC.createConvolver();const len=AC.sampleRate*1.8,ir=AC.createBuffer(2,len,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8)}VERB.buffer=ir;const vg=AC.createGain();vg.gain.value=.3;VERB.connect(vg).connect(MUS);
  DLY=AC.createDelay(2);DLY.delayTime.value=60/72*.75;const fb=AC.createGain();fb.gain.value=.42;const dl=AC.createBiquadFilter();dl.type='bandpass';dl.frequency.value=1200;DLY.connect(dl).connect(fb).connect(DLY);const dg=AC.createGain();dg.gain.value=.55;dl.connect(dg).connect(MUS);
  NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);{const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  {const o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='square';o.frequency.value=40;o2.frequency.value=20;f.type='lowpass';f.frequency.value=380;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g).connect(SFX);o.start();o2.start();engine={o,o2,f,g}}
  {const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='triangle';o.frequency.value=440;f.type='lowpass';f.frequency.value=2000;g.gain.value=0;o.connect(f).connect(g).connect(SFX);o.start();siren={o,g}}
  setInterval(sched,25);
  document.addEventListener('visibilitychange',()=>{document.hidden?AC.suspend():AC.resume()});
}
const mtf=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,peak,dec,end=.0001){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function nz(t,dur,type,freq,peak,dest,q=1){const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=AC.createGain();env(g,t,.002,peak,dur);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.05);return g}
function tone(t,freq,dur,type,peak,dest,a=.005,glide){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+dur);env(g,t,a,peak,dur);o.connect(g).connect(dest);o.start(t);o.stop(t+a+dur+.05);return g}
// ---- instrumenten
const I={
  kick(t,v=1){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(45,t+.11);env(g,t,.002,.95*v,.28);o.connect(g).connect(MUS);o.start(t);o.stop(t+.35)},
  snare(t,v=1){nz(t,.16,'highpass',1400,.32*v,MUS);nz(t,.3,'highpass',2000,.08*v,VERB);tone(t,200,.08,'triangle',.18*v,MUS)},
  clap(t,v=1){for(let k=0;k<3;k++)nz(t+k*.011,.09,'bandpass',1600,.3*v,MUS,1.4);nz(t,.35,'bandpass',1600,.08*v,VERB)},
  rim(t,v=1){nz(t,.05,'bandpass',2500,.4*v,MUS,4);nz(t,.05,'bandpass',2500,.25*v,DLY,4)},
  hat(t,v=1,open){nz(t,open?.18:.03,'highpass',8000,.12*v,MUS)},
  bass(t,m,dur,v=1,type='sawtooth',cut=600){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type=type;o.frequency.value=mtf(m);f.type='lowpass';f.frequency.setValueAtTime(cut*2.2,t);f.frequency.exponentialRampToValueAtTime(cut,t+dur*.6);f.Q.value=4;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.42*v,t+.008);g.gain.setValueAtTime(.42*v,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(f).connect(g).connect(MUS);o.start(t);o.stop(t+dur+.05)},
  b808(t,m,dur,v=1,from){const o=AC.createOscillator(),g=AC.createGain(),ws=AC.createWaveShaper();const c=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;c[i]=Math.tanh(x*2.5)}ws.curve=c;o.type='sine';o.frequency.setValueAtTime(mtf(from||m),t);if(from)o.frequency.exponentialRampToValueAtTime(mtf(m),t+.12);env(g,t,.005,.55*v,dur);o.connect(ws).connect(g).connect(MUS);o.start(t);o.stop(t+dur+.05)},
  // supersaw-akkoord dat "pompt" op de beat (sidechain-gevoel)
  saw(t,notes,dur,beat,v=1){const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;g.gain.setValueAtTime(.0001,t);for(let b=0;b<dur/beat-.01;b++){const tb=t+b*beat;g.gain.setValueAtTime(.004*v,tb);g.gain.linearRampToValueAtTime(.05*v,tb+beat*.55)}g.gain.linearRampToValueAtTime(.0001,t+dur);g.connect(f);f.connect(MUS);f.connect(VERB);
    for(const m of notes)for(const d of [-14,0,14]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mtf(m);o.detune.value=d;o.connect(g);o.start(t);o.stop(t+dur+.05)}},
  lead(t,m,dur,v=1,type='square'){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type=type;o.frequency.value=mtf(m);f.type='lowpass';f.frequency.setValueAtTime(4200,t);f.frequency.exponentialRampToValueAtTime(900,t+dur);env(g,t,.004,.07*v,dur);o.connect(f).connect(g);g.connect(MUS);g.connect(DLY);o.start(t);o.stop(t+dur+.05)},
  arp(t,m,dur,v=1){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='square';o.frequency.value=mtf(m);f.type='lowpass';f.frequency.value=2200;env(g,t,.002,.035*v,dur);o.connect(f).connect(g).connect(MUS);o.start(t);o.stop(t+dur+.05)},
  bell(t,m,v=1){tone(t,mtf(m),.6,'sine',.08*v,MUS);tone(t,mtf(m)*3.01,.25,'sine',.025*v,MUS);tone(t,mtf(m),.6,'sine',.03*v,VERB)},
  keys(t,notes,dur,v=1){for(const m of notes){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=mtf(m);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06*v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(MUS);g.connect(VERB);o.start(t);o.stop(t+dur+.05)}},
  skank(t,notes,v=1){for(const m of notes){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='square';o.frequency.value=mtf(m);f.type='bandpass';f.frequency.value=1400;env(g,t,.003,.05*v,.12);o.connect(f).connect(g);g.connect(MUS);g.connect(DLY);o.start(t);o.stop(t+.2)}},
  sweep(t,dur,v=1){const s=AC.createBufferSource();s.buffer=NOISE;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(7000,t+dur);const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12*v,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.05);s.connect(f).connect(g).connect(MUS);s.start(t);s.stop(t+dur+.1)},
  dum(t,v=1){tone(t,100,.25,'sine',.6*v,MUS,.002,62);nz(t,.06,'lowpass',400,.2*v,MUS)},
  tek(t,v=1){nz(t,.05,'bandpass',3200,.3*v,MUS,2);tone(t,620,.03,'triangle',.08*v,MUS)},
  oud(t,m,dur,v=1){const f=AC.createBiquadFilter(),g=AC.createGain();f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(700,t+.4);env(g,t,.003,.16*v,Math.min(.9,dur));g.connect(MUS);g.connect(VERB);f.connect(g);for(const [ty,d] of [['triangle',0],['sawtooth',7]]){const o=AC.createOscillator();o.type=ty;o.frequency.setValueAtTime(mtf(m)*1.01,t);o.frequency.exponentialRampToValueAtTime(mtf(m),t+.04);o.detune.value=d;const og=AC.createGain();og.gain.value=ty==='sawtooth'?.35:1;o.connect(og).connect(f);o.start(t);o.stop(t+dur+.05)}},
  drone(t,notes,dur,v=1){for(const m of notes){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.value=mtf(m);f.type='lowpass';f.frequency.value=500;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.03*v,t+1);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(f).connect(g).connect(MUS);o.start(t);o.stop(t+dur+.05)}}
};
// ---- per wijk een eigen energiek nummer; hoe meer politie achter je aan, hoe voller en sneller
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
const ZONES={
  centrum:{n:'Centrum',track:'Markt Rush',bpm:128,root:57,sc:MAJ,prog:[0,5,3,4],style:'house',seed:11},
  noord:{n:'Stationswijk',track:'Station Sprint',bpm:140,root:50,sc:MIN,prog:[0,5,2,6],style:'chip',seed:23},
  oost:{n:'Sint-Dimpna',track:'Dimpna Drift',bpm:118,root:52,sc:MIN,prog:[0,3,5,4],style:'synth',seed:37},
  zuid:{n:'Zuid',track:'Zuiderzon',bpm:132,root:55,sc:MAJ,prog:[0,4,5,3],style:'house',seed:41},
  west:{n:'West',track:'Westwind',bpm:172,root:53,sc:MIN,prog:[0,5,3,4],style:'dnb',seed:53}
};
function seeded(n){let s=n;return()=>{s=(s*16807)%2147483647;return s/2147483647}}
const deg=(z,d)=>{const sc=z.sc,o=Math.floor(d/7);return z.root+sc[((d%7)+7)%7]+12*o};
const chordOf=(z,b)=>{const d=z.prog[b%4];return[deg(z,d),deg(z,d+2),deg(z,d+4)]};
for(const z of Object.values(ZONES)){const r=seeded(z.seed);z.mel=[];for(let b=0;b<4;b++){const row=[];const d0=z.prog[b];for(let s=0;s<16;s++){const on=s%2===0?r()<.8:r()<.25;row.push(on?deg(z,d0+[0,2,4,7,9,4,2,5][Math.floor(r()*8)])+12:null)}z.mel.push(row)}}
function zoneStep(z,s,t,bar,st,I2){
  const c=chordOf(z,bar),r=c[0]-12,beat=st*4,ph=bar%8;
  if(z.style==='dnb'){
    if(s===0||s===10||(I2>=3&&s===7))I.kick(t);if(s===4||s===12)I.snare(t,1);I.hat(t,s%2?.4:.7);if(I2>=3&&s%4===3)I.hat(t,.5,true);
    if(s===0)I.bass(t,r-12,st*10,1,'sawtooth',300+I2*120);if(s===10)I.bass(t,r-12+(bar%2?3:0),st*6,.8,'sawtooth',300+I2*120);
    if(s===0)I.saw(t,c,st*16,beat*2,.7);
  }else{
    // four-on-the-floor
    if(s%4===0)I.kick(t,1);
    if((s===4||s===12)&&I2>=1)z.style==='synth'?I.snare(t,.9):I.clap(t,1);
    if(s%4===2)I.hat(t,.9,true);if(I2>=2&&s%2===1)I.hat(t,.45);
    const bl=z.style==='synth'?(s%2===0):(s%4===2);if(bl)I.bass(t,r-12+(z.style==='synth'&&s%4===2?12:0),st*(z.style==='synth'?1.6:1.8),1,z.style==='chip'?'square':'sawtooth',z.style==='chip'?900:500+I2*80);
    if(I2>=3&&s%2===1&&z.style!=='synth')I.bass(t,r-12,st*.8,.5,'sawtooth',800);
    if(s===0)I.saw(t,z.style==='chip'?c.map(n=>n+12):c,st*16,beat,z.style==='synth'?1.2:.9);
  }
  // arpeggio en melodie
  const arpOn=z.style==='chip'?I2>=1:I2>=2;
  if(arpOn)I.arp(t,c[s%3]+(s%6<3?12:24),st*.9,z.style==='chip'?1.3:1);
  const leadOn=I2>=2||(I2>=1&&ph>=4);
  const m=z.mel[bar%4][s];if(leadOn&&m)I.lead(t,m+(I2>=4?12:0),st*1.8,z.style==='chip'?1.2:1,z.style==='synth'?'sawtooth':'square');
  // overgangen
  if(bar%4===3&&s>=12&&I2>=1)I.snare(t,.3+(s-12)*.18);
  if(bar%8===7&&s===0&&I2>=2)I.sweep(t,st*16,.8);
  if(I2>=4&&(s===0||s===8))I.lead(t,c[2]+24,st*3,.6,'sawtooth');
}
const SONGS={
  rap:{bpm:140,step(s,t,bar,st,I2){const c=chordOf(RAPZ,bar),r=c[0];
    if([0,7,10].includes(s)||(I2>=3&&s===13))I.kick(t,.9);if(s===8)I.clap(t,1.1);
    I.hat(t,s%2?.35:.6);if(bar%2&&s>=13)for(let k=1;k<3;k++)I.hat(t+k*st/3,.35);
    if(s===0)I.b808(t,r-24,st*6,1);if(s===7)I.b808(t,r-24,st*3,.9);if(s===10)I.b808(t,r-24+(bar%2?3:-2),st*5,1,r-12);
    const m=RAPZ.mel[bar%4][s];if(m&&s%2===0)I.bell(t,m,.9);if(s===0)I.keys(t,c,st*16,.5)}},
  shop:{bpm:72,step(s,t,bar,st){const c=[[57,60,64],[55,59,62],[53,57,60],[55,59,62]][bar%4],r=[33,31,29,31][bar%4];
    if(s===8){I.kick(t,1);I.rim(t,1)}if(s%2===0)I.hat(t,s%4?.35:.6);if(s===4||s===12)I.skank(t,c,1);
    const bl={0:0,3:0,6:7,8:5,11:3,14:-2};if(s in bl)I.bass(t,r+12+bl[s],st*2.2,1.1,'sine',400)}},
  arab:{bpm:104,step(s,t,bar,st){const H=[62,63,66,67,69,70,72,74],PH=[[4,3,2,1,2,1,0,-1],[0,1,2,3,4,5,4,-1],[7,6,5,4,5,4,3,2],[1,2,1,0,1,0,0,-1]];
    if(s===0||s===8)I.dum(t);if(s===2||s===6||s===12)I.tek(t);if(s%2===1&&Math.random()<.4)I.tek(t,.35);if(s%4===0)I.hat(t,.25);
    if(s%2===0){const i=PH[bar%4][s/2];if(i>=0)I.oud(t,H[i],st*2)}if(s===0&&bar%2===0)I.drone(t,[50,57],st*32,1)}},
  jail:{bpm:66,step(s,t,bar,st){const c=[[57,60,64],[53,57,60],[52,55,59],[52,56,59]][bar%4],r=[45,41,40,40][bar%4];
    if(s===0||s===10)I.kick(t,.7);if(s===8)I.rim(t,.8);if(s%4===2)I.hat(t,.3);if(s===0)I.keys(t,c,st*16,.9);if(s===0)I.bass(t,r-12,st*8,.7,'triangle',300);if(s===8)I.bass(t,r-12,st*6,.6,'triangle',300)}}
};
const RAPZ={root:57,sc:MIN,prog:[0,5,3,4],seed:71};{const r=seeded(71);RAPZ.mel=[];for(let b=0;b<4;b++){const row=[];for(let s=0;s<16;s++)row.push(r()<.45?deg(RAPZ,RAPZ.prog[b]+[0,2,4,7][Math.floor(r()*4)])+12:null);RAPZ.mel.push(row)}}
let song='z:centrum',want='z:centrum',INT=1,step=0,bar=0,nextT=0;
function sched(){
  if(!AC||AC.state!=='running')return;
  if(nextT<AC.currentTime)nextT=AC.currentTime+.05;
  while(nextT<AC.currentTime+.12){
    if(step===0&&want!==song){song=want;bar=0}if(song==='off'){nextT+=60/120/4;continue}
    const z=song.startsWith('z:')?ZONES[song.slice(2)]:null,bpm=z?z.bpm+(INT>=3?6:0)+(INT>=4?8:0):SONGS[song].bpm+(song==='rap'&&INT>=3?10:0);
    const st=60/bpm/4,t=nextT;
    try{if(SND.mus){if(z)zoneStep(z,step,t,bar,st,INT);else SONGS[song].step(step,t,bar,st,INT)}}catch(e){}
    nextT+=st;step=(step+1)%16;if(step===0)bar++;
  }
}
function musicMode(m,i=1){want=m;INT=i}
// ================= echte geluiden (straat) en muziek (alleen binnen en in de auto)
const AUD='../audio/',ABUF={},ALOAD={};var TREES=[],GRN=new Map();
function aload(n){if(ABUF[n])return ABUF[n];if(!ALOAD[n]&&AC){ALOAD[n]=1;fetch(AUD+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).then(b=>{ABUF[n]=b}).catch(()=>{setTimeout(()=>{ALOAD[n]=0},8000)})}return null}
const STEPS=[];for(const s of ['stone','sand'])for(const f of ['l','r'])for(const i of [1,2,3])STEPS.push('step_'+s+f+i);
let AMB=null,AMBL={},ambT=0,stepLR=0,insideAt='';
function onGrass(x,z){const L=GRN.get(Math.floor(x/GS)+','+Math.floor(z/GS));if(!L||gy(x,z)>0)return false;for(const p of L){const b=p.bb;if(x<b[0]||x>b[2]||z<b[1]||z>b[3])continue;if(inPoly(x,z,p))return true}return false}
function stepSample(run){const sf=onGrass(P.x,P.z)?'sand':'stone';stepLR^=1;const b=aload('step_'+sf+(stepLR?'l':'r')+(1+Math.floor(Math.random()*3)));if(!b)return;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rnd(.92,1.08)*(run?1.08:1);g.gain.value=(run?.6:.42)*(sf==='sand'?1.2:1);s.connect(g).connect(SFX);s.start()}
function ambLoop(n){if(AMBL[n])return AMBL[n];const b=aload(n);if(!b)return null;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g).connect(AMB);s.start(0,Math.random()*b.duration);return AMBL[n]={s,g}}
const MTR={arab:[['arab1','Ibn Al-Noor'],['arab2','Desert City']],reggae:[['reggae1','Montego'],['reggae2','Maccary Bay']],rap:[['rap1','Lewis and Dekalb'],['rap2','Vicious']]},MI={arab:Math.random()*2|0,reggae:Math.random()*2|0,rap:Math.random()*2|0};
let MP={cat:null,src:null,g:null,tr:null};
function nowBar(t){const el=$('nowP');if(!el)return;if(t){el.innerHTML=`<b>♪ ${t}</b><span>Kevin MacLeod · incompetech.com · CC BY 4.0</span>`;el.classList.add('on')}else el.classList.remove('on')}
function musTick(cat){
  if(cat!==MP.cat){if(MP.src){const o=MP;o.g.gain.setTargetAtTime(0,AC.currentTime,.45);setTimeout(()=>{try{o.src.stop()}catch(e){}},2600)}
    MP={cat,src:null,g:null,tr:cat?MTR[cat][MI[cat]]:null};nowBar(null);
    for(const k in ABUF)if(/^(arab|reggae|rap)\d$/.test(k)&&(!MP.tr||k!==MP.tr[0]))delete ABUF[k],ALOAD[k]=0}
  if(cat&&!MP.src){const b=aload(MP.tr[0]);if(b){const src=AC.createBufferSource(),g=AC.createGain();src.buffer=b;g.gain.value=0;src.connect(g).connect(MUS);src.start();g.gain.setTargetAtTime(1,AC.currentTime,.7);MP.src=src;MP.g=g;nowBar(MP.tr[1]);
    src.onended=()=>{if(MP.src===src&&MP.cat===cat){MI[cat]=(MI[cat]+1)%MTR[cat].length;const c=MP.cat;MP.cat=null;MP.src=null;musTick(c)}}}}
}
function ambTick(){
  if(!AC||!M)return;const nw=performance.now();if(nw-ambT<200)return;ambT=nw;
  if(!AMB){AMB=AC.createGain();AMB.gain.value=1;AMB.connect(SFX);for(const n of STEPS)aload(n)}
  const dK=keb?Math.hypot(keb.x-P.x,keb.z-P.z):1e9,dS=shop?Math.hypot(shop.x-P.x,shop.z-P.z):1e9,jail=$('dead').classList.contains('on');
  const ins=P.car||jail?'':P.in||'';
  insideAt=ins;
  musTick(owBass(jail||TITLE.on?null:P.car&&!vkOf(P.car).two?radioCat():owEar()&&!P.in?radioCat():P.car?null:ins==='keb'?'arab':ins==='shop'?'reggae':null));
  const f=jail?0:ins?.18:P.car?.35:1,T=AC.currentTime;
  let nt=0;for(const t of TREES){if(Math.abs(t[0]-P.x)<32&&Math.abs(t[1]-P.z)<32)nt++}
  let dn=1e9;for(const c of cars){if(c===P.car||Math.abs(c.speed||0)<1)continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d<dn)dn=d}
  let nc=0;for(const c of civs)if(Math.abs(c.x-P.x)<18&&Math.abs(c.z-P.z)<18)nc++;nc+=klanten.filter(k=>Math.hypot(k.x-P.x,k.z-P.z)<18).length;
  const lv={birds:(.08+.32*Math.min(1,nt/8))*f,outside:.2*f,traffic:(P.car?.2:.04+.42*Math.max(0,1-dn/45))*f,crowd:.26*Math.min(1,nc/7)*f};
  for(const n in lv){const L=ambLoop(n);if(L)L.g.gain.setTargetAtTime(lv[n],T,.9)}
}
// ---- effecten
const now=()=>AC.currentTime;
function bang(vol=1,low=1){if(!AC)return;const t=now();nz(t,.22,'lowpass',2200*low,.7*vol,SFX);tone(t,120*low,.12,'sine',.5*vol,SFX,.002,40);nz(t,.5,'lowpass',600,.12*vol,VERB)}
function blip(fr=880){if(!AC)return;tone(now(),fr,.15,'square',.07,SFX)}
const FX={
  coin(big){if(!AC)return;const t=now();tone(t,big?1320:988,.08,'square',.06,SFX);tone(t+.07,big?1760:1319,.22,'square',.06,SFX)},
  buy(){if(!AC)return;const t=now();tone(t,1568,.08,'square',.05,SFX);tone(t+.08,2093,.3,'square',.05,SFX);nz(t,.3,'highpass',6000,.08,SFX)},
  sell(){if(!AC)return;const t=now();[0,4,7,12].forEach((n,i)=>tone(t+i*.07,mtf(72+n),.18,'triangle',.12,SFX))},
  level(){if(!AC)return;const t=now();[0,4,7,12,16].forEach((n,i)=>tone(t+i*.09,mtf(67+n),.3,'square',.06,SFX))},
  hurt(){if(!AC)return;const t=now();tone(t,180,.18,'sawtooth',.12,SFX,.002,60);nz(t,.1,'lowpass',900,.3,SFX)},
  dead(){if(!AC)return;const t=now();[0,-3,-6,-12].forEach((n,i)=>tone(t+i*.22,mtf(60+n),.35,'triangle',.15,SFX))},
  cuffs(){if(!AC)return;const t=now();nz(t,.04,'bandpass',4000,.4,SFX,6);nz(t+.12,.04,'bandpass',3500,.4,SFX,6)},
  door(){if(!AC)return;const t=now();nz(t,.35,'lowpass',500,.3,SFX);tone(t+.05,90,.2,'sine',.2,SFX)},
  carDoor(){if(!AC)return;const t=now();nz(t,.08,'lowpass',1200,.5,SFX);tone(t,70,.15,'sine',.4,SFX,.002,40)},
  step(run){if(!AC)return;stepSample(run)},
  psst(){if(!AC)return;const t=now();nz(t,.12,'highpass',4500,.12,SFX);nz(t+.2,.18,'highpass',4500,.14,SFX)},
  smoke(){if(!AC)return;const t=now();nz(t,.03,'bandpass',3000,.3,SFX,5);nz(t+.06,.03,'bandpass',3000,.3,SFX,5);nz(t+.4,2.2,'bandpass',900,.09,SFX,.7)},
  win(){FX.sell()},lose(){if(!AC)return;const t=now();tone(t,330,.18,'square',.06,SFX);tone(t+.18,247,.35,'square',.06,SFX)},
  empty(){if(!AC)return;nz(now(),.03,'bandpass',2500,.25,SFX,8)},
  whoosh(){if(!AC)return;nz(now(),.35,'bandpass',900,.05,SFX,.8)},
  tool(){if(!AC)return;const t=now();[0,7,12,19,24].forEach((n,i)=>tone(t+i*.06,mtf(72+n),.4,'sine',.1,SFX))}
};
let stepT=0;
function sndTick(dt){
  if(!AC)return;const t=now();
  if(!P.car&&P.mv&&!busy){stepT-=dt;if(stepT<=0){const run=sprint&&P.st>0;FX.step(run);stepT=run?.26:.38}}
  const c=P.car,sp=c?Math.abs(c.speed):0;
  engine.g.gain.setTargetAtTime(0,t,.1);owEngine(dt);engine.o.frequency.setTargetAtTime(38+sp*5.5,t,.08);engine.o2.frequency.setTargetAtTime(19+sp*2.7,t,.08);engine.f.frequency.setTargetAtTime(300+sp*40,t,.1);
  let nd=1e9;for(const k of cops)if(k.mode==='chase')nd=Math.min(nd,Math.hypot(k.x-P.x,k.z-P.z));
  const sv=nd<1e9&&!busy?Math.max(.01,.05*(1-Math.min(1,nd/70))):0;siren.g.gain.setTargetAtTime(sv,t,.15);
  siren.o.frequency.setTargetAtTime(Math.floor(t*1.6)%2?587:440,t,.01);
}
function zoneAt(x,z){const mx=M.markt[0]/10,mz=M.markt[1]/10,dx=x-mx,dz=z-mz;if(Math.hypot(dx,dz)<170)return'centrum';return Math.abs(dz)>Math.abs(dx)?(dz<0?'noord':'zuid'):(dx>0?'oost':'west')}

// ================= wapens en schieten
function wpnUi(){const w=S.wcur&&wstat(S.wcur);const bf=$('bF');bf.style.display='block';const ic=w?'x':'f';if(bf.dataset.ic!==ic){bf.dataset.ic=ic;bf.innerHTML=w?'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><circle cx="12" cy="12" r="7"/><path d="M12 1v6M12 17v6M1 12h6M17 12h6"/></svg>':'<span style="font-size:28px;line-height:62px">👊</span>'}$('wpn').style.display=w?'flex':'none';if(w)$('wpn').textContent=`${w.n} · ${S.weapons[S.wcur]} kogels`}
function cycleW(){const ids=Object.keys(S.weapons);if(!ids.length)return;S.wcur=ids[(ids.indexOf(S.wcur)+1)%ids.length];save();wpnUi()}
let dealt=0,grace=0;
const suspicious=()=>grace<=0&&S.tut>=5&&(grams()>0||dealt>0)||Object.keys(S.weapons).length>0||heat>0||(P.car&&P.car.stolen);
const PCR=18,WANT={on:false,stars:0,out:0};
function inCircle(){if(P.car&&!P.car.police){}for(const c of cops)if(c.mode!=='dead'&&Math.hypot(c.x+(c.ox||0)-P.x,c.z+(c.oz||0)-P.z)<COPR)return true;for(const c of cars)if(c.police&&c!==P.car&&Math.hypot(c.x-P.x,c.z-P.z)<PCR)return true;return false}
function wanted(n=1){if(CH().nocops)return;const was=WANT.on;WANT.on=true;WANT.out=0;WANT.stars=Math.min(5,Math.max(WANT.stars,0)+n);if(!was)bang(.25,2)}
function dealSeen(){dealt=40;if(S.tut>=5&&grace<=0&&inCircle()){wanted(1);alertCops(P.x,P.z,90);for(const c of cops)if(c.mode!=='dead'&&Math.hypot(c.x-P.x,c.z-P.z)<COPR*1.5)setChase(c);toast('Gedeald in het zicht van de politie! ★',true)}}
function wantTick(dt){
  for(const c of cars)if(c.police&&!c.ring){const r=new THREE.Group(),f=new THREE.Mesh(new THREE.CircleGeometry(PCR/1.12,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#9ab8ff',transparent:true,opacity:.06,depthWrite:false})),e=new THREE.Mesh(new THREE.RingGeometry(PCR/1.12-.3,PCR/1.12,56).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#9ab8ff',transparent:true,opacity:.45,depthWrite:false}));r.add(f,e);r.position.y=.18;r.scale.setScalar(1.12/1.25);c.g.add(r);c.ring=r;c.ringE=e}
  for(const c of cars)if(c.ring){c.ring.visible=c!==P.car;c.ringE.material.color.set(WANT.on?'#ff3a4a':'#9ab8ff')}
  if(!WANT.on)return;
  if(inCircle()){WANT.out=0;for(const c of cops)if(c.mode==='patrol'&&Math.hypot(c.x-P.x,c.z-P.z)<COPR)setChase(c);for(const c of cars)if(c.police&&c!==P.car&&Math.hypot(c.x-P.x,c.z-P.z)<PCR)alertCops(P.x,P.z,70)}
  else WANT.out+=dt;
  if(WANT.out>=180){WANT.on=false;WANT.stars=0;WANT.out=0;for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0');c.w=null}toast('De politie zoekt je niet meer.')}
}
function unWatch(c){c.mode='patrol';c.eye.visible=false;c.w=null}
let heat=0;
function tracer(x1,z1,x2,z2,col=0xffe08a){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,1.15,z1),new THREE.Vector3(x2,1.05,z2)]);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col}));scene.add(l);tracers.push({l,t:.07})}
function scare(x,z,r=38){for(const e of [...civs,...dealers,...klanten])if(Math.hypot(e.x-x,e.z-z)<r)e.flee=rnd(5,8)}
function alertCops(x,z,r=70){for(const c of cops)if(c.mode==='patrol'&&Math.hypot(c.x-x,c.z-z)<r)setChase(c)}
function setChase(c){if(c.mode==='dead')return;if(!WANT.on&&S.tut>=5)wanted(1);if(c.mode!=='chase'){if(!cops.some(k=>k.mode==='chase'))ST('chases');unOff(c);c.mode='chase';c.lost=0;c.alert.visible=true;if(c.eye)c.eye.visible=false;c.edge.material.color.set('#ff3a4a');c.fill.material.color.set('#ff3a4a')}}
function fire(){
  if(busy||P.car||P.fireT>0)return;if(!S.wcur)return owPunch();const w=wstat(S.wcur);
  if(!(S.weapons[S.wcur]>0)){FX.empty();toast('Geen kogels meer. Koop er bij de garage.',true);P.fireT=.5;return}
  S.weapons[S.wcur]--;P.fireT=w.rate;P.aimT=.5;wpnUi();save();
  let tgt=null,bd=1e9;const bz=S.wcur==='bazooka';let civ=null;
  if(AIM.on){P.a=camYaw;const pk=aimPick(w.range);if(pk){if(pk.kind==='civ')civ=pk.e;else tgt=pk.e}if(civ)tgt=civ}
  else{for(const c of [...cops,...OWE]){if(c.mode==='dead')continue;if(!c.enemy&&OWE.length&&!WANT.on)continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d>w.range)continue;let da=Math.abs(((Math.atan2(c.z-P.z,c.x-P.x)-P.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);const sc=d+da*12;if((da<1.2||d<8)&&sc<bd&&los(P.x,P.z,c.x,c.z)){bd=sc;tgt=c}}
  if(!tgt){for(const c of civs){if(c.dead)continue;const d=Math.hypot(c.x-P.x,c.z-P.z);if(d>w.range)continue;const da=Math.abs(((Math.atan2(c.z-P.z,c.x-P.x)-P.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);const sc=d+da*12;if((da<.9||d<5)&&sc<bd&&los(P.x,P.z,c.x,c.z)){bd=sc;civ=c}}if(civ)tgt=civ}
  if(!tgt&&POL.heli&&!POL.heli.fall&&Math.hypot(POL.heli.x-P.x,POL.heli.y,POL.heli.z-P.z)<w.range+25)tgt=POL.heli}
  if(tgt&&!AIM.on)P.a=Math.atan2(tgt.z-P.z,tgt.x-P.x);
  const ex=tgt?tgt.x:P.x+Math.cos(P.a)*w.range,ez=tgt?tgt.z:P.z+Math.sin(P.a)*w.range;
  if(bz){owRocket(tgt);scare(P.x,P.z);heat=Math.max(heat,40);if(S.weapons[S.wcur]===0)toast(`${w.n}: leeg!`,true);return}
  owShot(w,tgt,S.wcur);bang(S.wcur==='sniper'?1.3:1,S.wcur==='shotgun'?.6:S.wcur==='sniper'?.45:1);
  scare(P.x,P.z);if(!owQuietGuns())heat=Math.max(heat,20);
  if(tgt&&tgt.heli){if(Math.random()<w.acc*(AIM.on?1:.8))heliHit(w.dmg,tgt.x,tgt.y,tgt.z);if(!owQuietGuns())alertCops(P.x,P.z,60)}
  else if(civ){if(Math.random()<w.acc){hitCiv(civ,w.dmg);owBlood(civ,civ.dead)}if(!owQuietGuns())alertCops(P.x,P.z,60)}
  else if(tgt&&tgt.enemy){if(Math.random()<w.acc){tgt.hp-=w.dmg;owHitEnemy(tgt);owBlood(tgt,tgt.hp<=0)}if(!owQuietGuns())alertCops(P.x,P.z,35)}
  else if(tgt){setChase(tgt);alertCops(P.x,P.z,60);if(Math.random()<w.acc){tgt.hp-=w.dmg;tgt.g.userData.hurt=.5;owBlood(tgt,tgt.hp<=0);if(tgt.hp<=0)killCop(tgt)}}
  else if(!owQuietGuns())alertCops(P.x,P.z,45);
  if(S.weapons[S.wcur]===0)toast(`${w.n}: leeg!`,true);
}
function hitCiv(c,dmg){if(c.dead)return;c.hp=(c.hp??30)-dmg;c.g.userData.hurt=.6;c.flee=9;if(c.hp<=0)killCiv(c)}
function killCiv(c){c.dead=1;c.flee=0;owDie(c);ST('civs');wanted(1);scare(c.x,c.z,30);setTimeout(()=>{scene.remove(c.g);civs=civs.filter(x=>x!==c);setTimeout(()=>{if(ready)spawnCiv()},20000)},12000)}
function killCop(c){ST('cops');c.mode='dead';c.dead=0;c.alert.visible=false;c.rg.visible=false;if(c.eye)c.eye.visible=false;owDie(c);setTimeout(()=>{scene.remove(c.g);scene.remove(c.rg);cops=cops.filter(x=>x!==c);setTimeout(()=>{if(ready)spawnCop(200)},25000)},14000)}
function hurt(d){if(CH().god)return;P.hp-=d;FX.hurt();$('hit').style.boxShadow='inset 0 0 120px rgba(255,30,50,.7)';setTimeout(()=>$('hit').style.boxShadow='inset 0 0 120px rgba(255,30,50,0)',180);if(P.hp<=0)caught('dood')}
function caught(kind){
  if(busy)return;if(owCaught(kind))return;pause();
  const fine=Math.ceil(S.coins*.3),g=grams(),wn=Object.keys(S.weapons).map(k=>wstat(k).n);
  kind==='dood'?FX.dead():FX.cuffs();S.coins-=fine;S.stash={};S.weapons={};S.wcur='';kind==='dood'?S.deaths++:S.arrests++;ST('fines',fine);save();hud();
  if(P.car)leaveCar(true);
  high=null;heat=0;dealt=0;WANT.on=false;WANT.stars=0;WANT.out=0;for(const c of cops)if(c.mode==='watch')unWatch(c);for(const c of cops)if(c.mode==='chase'){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0');for(let k=0;k<30;k++){placeOn(c,PG,false);if(Math.hypot(c.x-P.x,c.z-P.z)>120)break}}
  grace=15;toJail({kind,fine,g,wn,left:Math.min(120,40+8*Math.min(10,S.deaths+S.arrests-1))});
}

// ================= auto's
function act(){
  if(busy)return;const it=nearestAct();if(!it)return;
  if(it.k==='enter')return enterRoom(it.e);if(it.k==='leave')return leaveRoom();if(it.k==='counter'){speak(it.e.D.npc,pick(it.e.D.hi));return ({keb:openKeb,gar:openGar,shop:openShop,...ROOMOPEN})[P.in]()}
  if(it.k==='ow')return it.e.fn();
  if(it.k==='dealer')openDeal(it.e);else if(it.k==='klant')openKlant(it.e);else if(it.k==='shop')openShop();else if(it.k==='gar')openGar();else if(it.k==='keb')openKeb();
  else if(it.k==='tool'){S.tool=1;save();scene.remove(tool.g);scene.remove(tool.beam);tool=null;FX.tool();toast('Je hebt de slim jim! Hiermee open je autodeuren'+(level()<5?' (vanaf level 5).':'.'))}
  else if(it.k==='car')enterCar(it.e);else if(it.k==='exit')leaveCar();
}
function enterCar(c){
  if(!(c.owned||c.misV)){if(level()<5&&!CH().jim)return toast('Auto\'s stelen kan pas vanaf level 5.',true);
  if(!S.tool)return toast('Je hebt een tool nodig om de deur open te krijgen. Er ligt er ergens één in Geel.',true);}
  if(c.driver){c.driver=false;const e={x:c.x+Math.cos(c.a+1.6)*2,z:c.z+Math.sin(c.a+1.6)*2,a:0,w:null,flee:8,ph:0};e.g=human({shirt:pick(CIVC),skin:pick(SKIN)});civs.push(e);toast('Carjack! De bestuurder rent weg.')}else toast('Deur open. Rijden maar!');
  if(!(c.owned||c.misV))ST('cars');if(c.spot){c.spot.occ=null;c.spot=null}c.path=null;c.state='player';c.w=null;c.stolen=!(c.owned||c.misV);c.speed=0;P.car=c;camYaw=c.a;P.g.visible=false;FX.carDoor();
  if(c.stolen)for(const k of cops)if(k.mode==='patrol'&&Math.hypot(k.x-c.x,k.z-c.z)<COPR)setChase(k);owEnteredCar(c);
}
function leaveCar(silent){
  const c=P.car;if(!c)return;P.car=null;FX.carDoor();P.g.visible=true;c.speed=0;
  let ok=false;for(const r of [2.6,3.4,4.5,6])for(const o of [1.57,-1.57,2.4,-2.4,.8,-.8,3.14,0]){if(ok)break;const x=c.x+Math.cos(c.a+o)*r,z=c.z+Math.sin(c.a+o)*r;if(!blocked(x,z,.45)&&!carAt(x,z)){P.x=x;P.z=z;ok=true}}
  if(!ok){const q=roadSpot(0,25,c);P.x=q.x;P.z=q.z}
  if(!silent)toast('Uitgestapt.');
}
function driveCar(dt){
  const c=P.car,K=vkOf(c),thr=-inp.y,st=inp.x,top=(sprint?K.top*1.5:K.top)*chVsp()*(1+.06*S.up.car)*(1+.08*((S.ow&&S.ow.vup&&S.ow.vup[c.kind||'car'])||0));
  if(thr>.15)c.speed+=Math.min(top*thr-c.speed,K.acc*dt*thr);else if(thr<-.15){c.speed=c.speed>.5?c.speed-22*dt:Math.max(-6,c.speed-8*dt)}else c.speed*=Math.pow(.45,dt);
  const va=owSteer(c,K,st,dt);
  const nx=c.x+Math.cos(va)*c.speed*dt,nz=c.z+Math.sin(va)*c.speed*dt;
  owCarMove(c,K,nx,nz,dt);
  carBump(c);c.rx=c.x;c.rz=c.z;P.x=c.x;P.z=c.z;P.a=c.a;
  if(Math.abs(c.speed)>2.5)for(const k of cops)if(k.mode!=='dead'&&!(k.hitT>0)&&boxIn(c,k.x,k.z,.45))owCopHit(c,k);
  if(Math.abs(c.speed)>4&&!onAsph(c.x,c.z))scare(c.x,c.z,10);
}

const LANE=1.25;
function carPts(c){const x=c.rx??c.x,z=c.rz??c.z,ca=Math.cos(c.a),sa=Math.sin(c.a);return [[x+ca*1.45,z+sa*1.45],[x-ca*1.45,z-sa*1.45]]}
function carFree(c,x,z){return !cars.some(o=>o!==c&&Math.hypot((o.rx??o.x)-x,(o.rz??o.z)-z)<9)}
function carTraffic(dt){
  for(const c of cars){if(c===P.car||!c.driver){c.rx=c.x;c.rz=c.z;continue}
    if(c.bumpT>0){c.bumpT-=dt;c.speed=0;continue}
    let stop=false;
    if(c.state!=='parked'){const ca=Math.cos(c.a),sa=Math.sin(c.a),cx=c.x,cz=c.z;
      if(!P.car){const px=P.x-cx,pz=P.z-cz,fw=px*ca+pz*sa,lat=Math.abs(-px*sa+pz*ca);if(fw>-1.5&&fw<6&&lat<2)stop=true}
      if(!stop)for(const b of bikes){const ox=b.x+(b.ox||0)-cx,oz=b.z+(b.oz||0)-cz,fw=ox*ca+oz*sa,lat=Math.abs(-ox*sa+oz*ca);if(fw>0&&fw<6&&lat<1.7){stop=true;break}}
      c.blk=null;if(!stop&&!c.ign)for(const o of cars){if(o===c||(o.blk===c&&cars.indexOf(o)<cars.indexOf(c)))continue;const ox=o.x-cx,oz=o.z-cz,fw=ox*ca+oz*sa,lat=Math.abs(-ox*sa+oz*ca);if(fw>0&&fw<7+c.speed*.4&&lat<2.1){stop=true;c.blk=o;break}}}
    if(stop){c.wait=(c.wait||0)+dt;if(c.wait<9){carDrive(c,dt,true);c.rx=c.x;c.rz=c.z;continue}}else c.wait=0;
    carDrive(c,dt,false);c.rx=c.x;c.rz=c.z;
  }
}
// echte rechthoek per voertuig (SAT): botst pas als de carrosserieen elkaar raken
function carHalf(c){return vehSize(c)}
function obbHit(ax,az,aa,ah,bx,bz,ba,bh){const ua=[Math.cos(aa),Math.sin(aa)],va=[-ua[1],ua[0]],ub=[Math.cos(ba),Math.sin(ba)],vb=[-ub[1],ub[0]],dx=bx-ax,dz=bz-az;let best=null;
  for(const n of [ua,va,ub,vb]){const ra=ah[1]*Math.abs(ua[0]*n[0]+ua[1]*n[1])+ah[0]*Math.abs(va[0]*n[0]+va[1]*n[1]),rb=bh[1]*Math.abs(ub[0]*n[0]+ub[1]*n[1])+bh[0]*Math.abs(vb[0]*n[0]+vb[1]*n[1]),d=dx*n[0]+dz*n[1],o=ra+rb-Math.abs(d);if(o<=0)return null;if(!best||o<best.o)best={o,nx:d<0?n[0]:-n[0],nz:d<0?n[1]:-n[1]}}
  return best}
function carBump(c){const hc=carHalf(c);
  for(const o of cars){if(o===c)continue;const ox0=o.rx??o.x,oz0=o.rz??o.z;if(Math.abs(ox0-c.x)>6||Math.abs(oz0-c.z)>6)continue;
    const hit=obbHit(c.x,c.z,c.a,hc,ox0,oz0,o.a,carHalf(o));if(!hit)continue;
    // hit.nx/nz wijst van o naar c
    c.x+=hit.nx*hit.o*.65;c.z+=hit.nz*hit.o*.65;
    const sp=Math.abs(c.speed),fw=Math.cos(c.va??c.a)*hit.nx+Math.sin(c.va??c.a)*hit.nz;
    if(sp>7){bang(.5,.35);toast('Boem!',true);o.bumpT=2.5;if(o.driver)heat=Math.max(heat,5)}
    if(sp>4&&typeof owCarImpact==='function'&&!(c.impT>0)){c.impT=.5;const px=c.x-hit.nx*hc[0],pz=c.z-hit.nz*hc[0];owCarImpact(c,sp,false,px,pz);owCarImpact(o,sp*.9,false,px,pz)}
    if(fw<-.3)c.speed*=-.25;else c.speed*=.85;
    if(!o.driver||o.bumpT>0){const ox=ox0-hit.nx*hit.o*.4,oz=oz0-hit.nz*hit.o*.4;if(!blocked(ox,oz,1.2)){o.x+=ox-ox0;o.z+=oz-oz0;o.rx=ox;o.rz=oz}}
  }
  if(c.impT>0)c.impT-=1/60}
// ================= interactie
function nearestAct(){
  let best=null,bd=3;const chk=(k,e,x,z,r=3)=>{const d=Math.hypot(x-P.x,z-P.z);if(d<r&&d<bd+ (k==='car'?0:.01)){bd=d;best={k,e}}};
  if(P.in){const R=ROOMS[P.in];if(!R)return null;chk('counter',R,R.counter.x,R.counter.z,3.3);chk('leave',R,R.door.x,R.door.z,2);owNear(chk,true);if(!best)best={k:'leave',e:R};return best}
  {const o=owNear(chk,false);if(o)return o}
  if(P.car)return{k:'exit',e:P.car};
  for(const d of dealers)if(!d.flee)chk('dealer',d,d.x,d.z);
  for(const k of klanten)if(!k.flee)chk('klant',k,k.x,k.z);
  chk('enter','shop',shop.x,shop.z,3.5);chk('enter','gar',gar.x,gar.z,3.5);
  if(tool)chk('tool',tool,tool.x,tool.z);
  chk('enter','keb',keb.x,keb.z,3.5);
  if(!best)for(const c of cars)if(c.owned||c.misV||level()>=5)chk('car',c,c.x,c.z,3.4);
  return best;
}
function promptText(it){if(!it)return '';const n={enter:()=>'Binnengaan: '+ROOMDEF[it.e].n,counter:()=>'Praat met '+it.e.D.npc,leave:()=>'Naar buiten',dealer:()=>'Praat met '+it.e.who.n,klant:()=>'Praat met '+it.e.who.n,shop:()=>'Coffeeshop binnengaan',gar:()=>'Garage van Driss (wapens)',keb:()=>'Kebab Al Medina',tool:()=>'Tool oprapen',car:()=>it.e.owned||it.e.misV?'Instappen: '+(VK[it.e.kind||'car']||VK.car).n:S.tool?'Auto stelen':'Auto (slim jim nodig)',exit:()=>'Uitstappen',ow:()=>it.e.label}[it.k];return `<b>A</b>${n()}`}

// ================= stemmen (spraak van de gsm, met accent in woordkeuze en toon)
const MARN=new Set(['Youssef','Bilal','Rachid','Hamza','Karim','Ayoub','Nordin','Zakaria','Anas','Fatima','Ilias','Nadia','Imane','Soufiane','Driss','Brahim']);
const FEMN=new Set(['Moeke','Hilde Claes','Josée','Mariette','Tante Rita','Sofie','Lotte','Fatima','Nadia','Imane','Jana']);
function pickVoice(fem){if(!window.speechSynthesis)return null;const v=speechSynthesis.getVoices();const be=v.filter(x=>/nl[-_]BE/i.test(x.lang)),nl=v.filter(x=>/^nl/i.test(x.lang)),L=be.length?be:nl;if(!L.length)return null;
  return L.find(x=>fem?/female|ellen|claire|fenna|lotte|vrouw/i.test(x.name):/xander|frank|male|man\b/i.test(x.name)&&!/female/i.test(x.name))||L[0]}
function accentTxt(n,t){t=t.replace(/[“”"]/g,'').replace(/[^\p{L}\p{N}\s.,!?'-]/gu,'');const r=Math.random;
  const sub=(a)=>{for(const [x,y] of a)t=t.replace(x,y)};
  if(MARN.has(n)){sub([[/\bniet\b/gi,'nie'],[/\bwat\b/gi,'wa'],[/\bbroer\b/gi,'brrroer'],[/\bgoed\b/gi,'goe']]);if(r()<.45)t=['Wollah, ','Wesh, ','Kijk, khoya, ','Ewa, '][r()*4|0]+t.charAt(0).toLowerCase()+t.slice(1);if(r()<.45)t=t.replace(/[.!?]*$/,'')+[', broer.',', wollah.',', khoya.'][r()*3|0]}
  else{sub([[/\bniet\b/gi,'nie'],[/\bwat\b/gi,'wa'],[/\bgoed\b/gi,'goe'],[/\bmaar\b/gi,'mor'],[/\bheel\b/gi,'hiel'],[/\bhebt\b/gi,'hedde'],[/\bzijt\b/gi,'zedde'],[/\bAllez\b/g,'Allei'],[/\ballez\b/g,'allei'],[/\book\b/gi,'ok']]);if(r()<.4)t=['Allei, ','Awel, ','Zeg, '][r()*3|0]+t.charAt(0).toLowerCase()+t.slice(1);if(r()<.5)t=t.replace(/[.!?]*$/,'')+[', zenne.',', seg.',', é.'][r()*3|0]}
  return t}
// ---------- AI-stemmen: vooraf gemaakte Piper-opnames (vox/), anders de stem van de gsm/pc
const VOX={ids:null,buf:new Map(),src:null,tok:0,el:null};
fetch('vox/index.json').then(r=>r.json()).then(a=>{VOX.ids=new Set(a)}).catch(()=>{});
function voxId(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)}
function voxHas(t){return !!(VOX.ids&&t&&VOX.ids.has(voxId(t)))}
function voxGet(id){if(!VOX.buf.has(id)){const pr=fetch('vox/'+id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no)));pr.catch(()=>VOX.buf.delete(id));VOX.buf.set(id,pr);if(VOX.buf.size>40)VOX.buf.delete(VOX.buf.keys().next().value)}return VOX.buf.get(id)}
function voxPre(t){if(AC&&voxHas(t))voxGet(voxId(t))}
function voxStop(){VOX.tok++;try{VOX.src&&VOX.src.stop()}catch(e){}VOX.src=null;if(VOX.el){VOX.el.pause();VOX.el=null}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function voxPlay(t){if(!voxHas(t))return false;const id=voxId(t);voxStop();const tk=VOX.tok;
  if(AC&&SFX){if(AC.state!=='running')AC.resume().catch(()=>{});voxGet(id).then(b=>{if(tk!==VOX.tok)return;const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=1.25;s.buffer=b;s.connect(g).connect(SFX);s.start();VOX.src=s;s.onended=()=>{if(VOX.src===s)VOX.src=null}}).catch(()=>{})}
  else{const a=new Audio('vox/'+id+'.mp3');a.volume=Math.min(1,SND.sv+.1);a.play().catch(()=>{});VOX.el=a}
  return true}
function speak(n,txt){try{if(!SND.sfx||!SND.vox||!txt)return;if(voxPlay(txt))return;if(!window.speechSynthesis)return;const fem=FEMN.has(n),mar=MARN.has(n),h=hash(n.length,n.charCodeAt(0),3);
  const vp=owVoice(n),F=vp?vp.fem:fem,u=new SpeechSynthesisUtterance(accentTxt(n,txt)),v=owPickVoice(F,vp?vp.vi:0)||pickVoice(F);if(v){u.voice=v;u.lang=v.lang}else u.lang='nl-BE';
  if(vp){u.rate=vp.r;u.pitch=vp.p}else{u.rate=(mar?1.06:.9)+h*.08;u.pitch=(F?1.18:mar?.88:.76)+h*.14}u.volume=Math.min(1,SND.sv+.1);voxStop();speechSynthesis.speak(u)}catch(e){}}
if(window.speechSynthesis)speechSynthesis.getVoices();

// ================= binnen: kebabzaak, garage, coffeeshop
const ROOMS={};let fadeBusy=false;
const ROOMDEF={
  keb:{n:'Kebab Al Medina',npc:'Brahim',skin:'#a8754e',shirt:'#f4f4f4',floor:['#efe4d0','#c8693a'],wall:'#f2e4c8',hi:['Salam, welkom! Wat mag het zijn?','Ah, mijn vriend! Durum of kebab?','Kom binnen, het vlees is vers.'],bye:'Smakelijk, tot de volgende!'},
  gar:{n:'Garage van Driss',npc:'Driss',skin:'#9a6a44',shirt:'#3a3a42',floor:['#6e6e74','#64646a'],wall:'#8e8c90',hi:['Deur dicht. Wat zoekt ge?','Rustig, hier ziet niemand u.','Ik heb nieuwe dingen binnen.'],bye:'Ge zijt hier nooit geweest.'},
  shop:{n:'Coffeeshop De Groene Wolk',npc:'Dirk',skin:'#f0c8a8',shirt:'#2f8a3a',floor:['#8a5a34','#7a4e2c'],wall:'#2c5e36',hi:['Goeiendag! Kijk maar rustig rond.','Welkom in De Groene Wolk.','Alles vers vandaag, echt waar.'],bye:'Tot de volgende keer!'}};
function signTex(lines,bg,fg,w=512,h=256){return canvasTex(w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);c.fillStyle=fg;c.textAlign='center';lines.forEach((l,i)=>{c.font=i?'600 30px Rubik,sans-serif':'54px Bungee,Impact,sans-serif';c.fillText(l,w/2,i?84+i*40:70)})})}
function buildRoom(kind,ox,oz){
  const D=ROOMDEF[kind],g=new THREE.Group();g.position.set(ox,0,oz);scene.add(g);const obs=[];
  const add=(geo,mat,x,y,z,ry=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
  const box=(w,h,d,col,x,y,z,block,ry=0)=>{const m=add(new THREE.BoxGeometry(w,h,d),typeof col==='string'?MAT(col):col,x,y,z,ry);if(block)obs.push([x-w/2,z-d/2,x+w/2,z+d/2]);return m};
  const ft=canvasTex(128,128,c=>{c.fillStyle=D.floor[0];c.fillRect(0,0,128,128);c.fillStyle=D.floor[1];if(kind==='keb'){c.fillRect(0,0,64,64);c.fillRect(64,64,64,64)}else if(kind==='shop'){for(let i=0;i<8;i++){c.fillStyle=i%2?D.floor[0]:D.floor[1];c.fillRect(0,i*16,128,15)}}else{for(let i=0;i<40;i++){c.fillStyle='rgba(40,40,44,.15)';c.beginPath();c.arc(hash(i,1)*128,hash(i,2)*128,3+hash(i,3)*10,0,7);c.fill()}}});
  ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(7,5);
  add(new THREE.PlaneGeometry(14,10).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:ft}),0,0,0);
  const wm=cutMat(new THREE.MeshLambertMaterial({color:D.wall,emissive:new THREE.Color(D.wall).multiplyScalar(.25),side:THREE.DoubleSide}));
  box(14,4.8,.2,wm,0,2.4,-5);box(.2,4.8,10,wm,-7,2.4,0);box(.2,4.8,10,wm,7,2.4,0);box(6,4.8,.2,wm,-4,2.4,5);box(6,4.8,.2,wm,4,2.4,5);box(2,2.2,.2,wm,0,3.7,5);
  box(2,.03,1,'#3a2a20',0,.015,4.3);const ex=add(new THREE.PlaneGeometry(1.2,.4),new THREE.MeshBasicMaterial({map:signTex(['UITGANG'],'#1a7a3a','#ffffff',256,96)}),0,2.85,4.88,Math.PI);
  const lamp=(x,z,col='#fff1c8')=>{add(new THREE.SphereGeometry(.25,10,8),new THREE.MeshBasicMaterial({color:col}),x,3.2,z);add(new THREE.CylinderGeometry(.01,.01,.4,4),MAT('#222'),x,3.45,z)};
  lamp(-4,0);lamp(4,0);lamp(-4,-3.5);lamp(4,-3.5);
  obs.push([-7,-5,7,-2.1]);
  if(kind==='keb'){
    box(6,1.1,.9,'#b8b0a8',0,.55,-2.6);add(new THREE.BoxGeometry(6,.45,.8),new THREE.MeshBasicMaterial({color:'#bfe6f2',transparent:true,opacity:.35}),0,1.33,-2.6);
    for(let i=0;i<5;i++)box(.9,.12,.5,['#d8a040','#c83a2a','#6aa040','#f0e0c0','#8a4a22'][i],-2.4+i*1.2,1.16,-2.6);
    const spit=add(new THREE.CylinderGeometry(.3,.4,1.1,12),MAT('#8a4a22'),-1.8,1.75,-3.9);add(new THREE.CylinderGeometry(.025,.025,1.7,6),MAT('#c0c4cc'),-1.8,1.75,-3.9);box(1,1.3,.08,new THREE.MeshBasicMaterial({color:'#ff6a2a'}),-1.8,1.75,-4.45);
    add(new THREE.PlaneGeometry(5,1.6),new THREE.MeshBasicMaterial({map:signTex(['KEBAB AL MEDINA','Durum 8 · Kebab 7 · Falafel 6','Frieten 3 · Cola 2 · Ayran 2'],'#1a1410','#ffcf3f')}),1.2,2.55,-4.88);
    box(1.4,2.2,.8,'#d8d8e0',5.9,1.1,-4.4);for(let r=0;r<4;r++)for(let k=0;k<4;k++)box(.18,.3,.1,['#c8202a','#2a8a3a','#f0a020','#2a5ad0'][(r+k)%4],5.45+k*.3,.45+r*.5,-3.98);
    add(new THREE.PlaneGeometry(1.2,2),new THREE.MeshBasicMaterial({color:'#cfefff',transparent:true,opacity:.25}),5.9,1.1,-3.99);
    for(const [x,z] of [[-4.6,2.2],[4.6,2.2],[-4.6,-.6],[4.6,-.6]]){box(1.3,.07,.9,'#3a2a20',x,.78,z,true);add(new THREE.CylinderGeometry(.05,.05,.75,6),MAT('#222'),x,.38,z);box(.45,.45,.45,'#c8402a',x-1,.23,z);box(.45,.45,.45,'#c8402a',x+1,.23,z)}
    add(new THREE.PlaneGeometry(2,1.3),new THREE.MeshBasicMaterial({map:signTex(['MAROKKO','Marrakech · Fes · Rif'],'#c84a2a','#fff1c8',256,170)}),-6.88,2.2,-1,Math.PI/2);
    g.userData.spin=spit}
  else if(kind==='gar'){
    box(3.2,1,1,'#5a4a3a',0,.5,-2.6);box(4,1,1,'#6a4a30',-4.3,.5,-4.3);for(let i=0;i<5;i++)box(.4,.12,.2,'#9aa0a8',-5.6+i*.6,1.06,-4.3);
    add(new THREE.PlaneGeometry(6,1.8),MAT('#4a3a2a'),2.5,2.2,-4.88);for(let i=0;i<6;i++){box(.9,.14,.06,'#141418',.4+(i%3)*1.6,1.75+Math.floor(i/3)*.8,-4.84);box(.14,.28,.06,'#141418',.1+(i%3)*1.6,1.62+Math.floor(i/3)*.8,-4.84)}
    const cm=carMesh('#7a2a2a',false);scene.remove(cm);cm.position.set(-3.8,0,1.6);cm.rotation.y=.3;g.add(cm);obs.push([-5.6,-1.4,-2,4.4]);
    for(let i=0;i<3;i++)add(new THREE.TorusGeometry(.42,.18,8,16).rotateX(Math.PI/2),MAT('#18161a'),5.8,.2+i*.36,3.8);obs.push([5.2,3.2,6.6,4.6]);
    for(const z of [-.5,1])add(new THREE.CylinderGeometry(.35,.35,1,12),MAT('#b82a2a'),6.2,.5,z);obs.push([5.8,-1,6.6,1.5]);
    add(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:signTex(['GARAGE DRISS','Banden · Olie · ...'],'#202024','#ffcf3f',512,140)}),-3.5,2.9,-4.88)}
  else if(ROOMBUILD[kind])ROOMBUILD[kind](box,add,lamp,g,obs);
  else{
    box(5,1.1,1,'#5a3a22',0,.55,-2.6);for(let i=0;i<6;i++)add(new THREE.CylinderGeometry(.14,.14,.32,10),new THREE.MeshLambertMaterial({color:['#8ee05a','#5ab040','#b0e070'][i%3],emissive:'#1a3a10'}),-2+i*.8,1.26,-2.6);
    for(const [col,y] of [['#c8202a',2.95],['#f0c020',2.75],['#2a8a3a',2.55]]){box(13.9,.18,.05,col,0,y,-4.86);box(.05,.18,9.9,col,-6.86,y,0);box(.05,.18,9.9,col,6.86,y,0)}
    add(new THREE.PlaneGeometry(4.4,1.3),new THREE.MeshBasicMaterial({map:signTex(['DE GROENE WOLK','Chill · Koffie · Muziek'],'#14301a','#8ee05a',512,150)}),2.6,2.0,-4.88);
    for(const [x,z,ry] of [[-5,1.5,Math.PI/2],[5,1.5,-Math.PI/2]]){box(1,.45,2.6,'#6a3a5a',x,.23,z,true);box(.3,.5,2.6,'#5a2a4a',x+(x<0?-.4:.4),.6,z);box(1,.4,1,'#3a2a20',x+(x<0?1.6:-1.6),.2,z,true)}
    for(const [x,z] of [[-6.2,4.2],[6.2,4.2],[-6.2,-1.6]]){add(new THREE.CylinderGeometry(.3,.25,.5,10),MAT('#8a4a2a'),x,.25,z);add(new THREE.IcosahedronGeometry(.6,1),MAT('#3a8a3a'),x,1,z);obs.push([x-.4,z-.4,x+.4,z+.4])}
    lamp(-5,3,'#ffb060');lamp(5,3,'#80ff90')}
  const npc=human({shirt:D.shirt,skin:D.skin,cap:kind==='gar'?1:0,capCol:'#1a1a1a',type:'norm'});scene.remove(npc);npc.position.set(0,0,-3.7);g.add(npc);
  return {kind,ox,oz,g,npc,D,obs:obs.map(b=>[b[0]+ox,b[1]+oz,b[2]+ox,b[3]+oz]),door:{x:ox,z:oz+4.6},counter:{x:ox,z:oz-1.7}};
}
function fade(fn){if(fadeBusy)return;fadeBusy=true;const f=$('fade');f.classList.add('on');setTimeout(()=>{try{fn()}catch(e){console.error(e)}setTimeout(()=>{f.classList.remove('on');fadeBusy=false},120)},280)}
function enterRoom(kind){if(P.car||P.in||fadeBusy)return;fade(()=>{const i=Object.keys(ROOMDEF).indexOf(kind),R=ROOMS[kind]||(ROOMS[kind]=buildRoom(kind,BB[2]+420+i*60,0));
  P.in=kind;P.ox=P.x;P.oz=P.z;P.x=R.ox;P.z=R.oz+3.2;P.a=-Math.PI/2;camYaw=-Math.PI/2;camD=6.5;$('mini').style.display='none';FX.door();
  toast('Je bent binnen: '+R.D.n+'.');setTimeout(()=>speak(R.D.npc,pick(R.D.hi)),500);owRoomEntered(kind)})}
function leaveRoom(){if(!P.in||fadeBusy)return;fade(()=>{const R=ROOMS[P.in];P.in=null;const k=R.kind,src=k==='keb'?keb:k==='gar'?gar:k==='shop'?shop:ROOMPOS[k];owRoomLeft(k);
  const a=Math.atan2(P.oz-src.z,P.ox-src.x);P.x=src.x+Math.cos(a)*3.4;P.z=src.z+Math.sin(a)*3.4;if(blocked(P.x,P.z,.45)){P.x=P.ox;P.z=P.oz}P.a=a;camYaw=a;P.reArm=false;$('mini').style.display='';FX.door()})}
function rBlock(R,x,z){const r=.4;if(x<R.ox-6.6||x>R.ox+6.6||z<R.oz-4.6||z>R.oz+4.7)return true;if(z>R.oz+4.4&&Math.abs(x-R.ox)>.8)return true;for(const b of R.obs)if(x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return true;return false}
function inUpdate(dt,t){const R=ROOMS[P.in];if(!R)return;const m=Math.min(1,Math.hypot(inp.x,inp.y));P.mv=m>.1;P.run=false;
  if(P.mv){const sp=(sprint?6.5:3.6)*m*dt,fx=Math.cos(camYaw),fz=Math.sin(camYaw),mx=fx*(-inp.y)-fz*inp.x,mz=fz*(-inp.y)+fx*inp.x;P.a=Math.atan2(mz,mx);const nx=P.x+mx/m*sp,nz=P.z+mz/m*sp;if(!rBlock(R,nx,P.z))P.x=nx;if(!rBlock(R,P.x,nz))P.z=nz}
  if(R.g.userData.spin)R.g.userData.spin.rotation.y+=dt*.9;
  R.npc.rotation.y=Math.PI/2-Math.atan2(P.z-(R.oz-3.7),P.x-R.ox);animH(R.npc,t,false);
  if(P.mv&&P.z>R.oz+4.45)leaveRoom()}
// ================= grote kaart (tik op de minikaart)
let WPA=null,WPB=null;
let BIG=null,bigT=0;
function bigOpen(){if(!M||P.in)return;const el=$('bigmap');el.classList.add('on');pause();bigBase();bigDraw()}
function bigClose(){$('bigmap').classList.remove('on');resume()}
function bigBase(){const cv=$('bigCv'),dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.max(50,Math.round(cv.offsetWidth*dpr));cv.height=Math.max(50,Math.round(cv.offsetHeight*dpr));
  const W=cv.width,H=cv.height,s0=Math.min(W,H)/(HALF*2)*.96;
  BIG={W,H,s0,dpr,z:BIG?BIG.z:2.2,vx:P.x,vz:P.z,img:BIG&&BIG.img,si:BIG?BIG.si:0,ix:BIG&&BIG.ix,iz:BIG&&BIG.iz};
  BIG.zmin=Math.min(1,Math.min(W/(BB[2]-BB[0]),H/(BB[3]-BB[1]))*.96/s0);
  if(BIG.dpr!==BIG.pd||BIG.s0!==BIG.ps)BIG.si=0;bigImg()}
const BIGMAX=8;let bigImgT=0;
// kaartbeeld: bij inzoomen alleen een venster rond het zichtveld (scherp), uitgezoomd de hele kaart
function bigWin(){const sd=BIG.s0*BIG.z,hw=BIG.W/sd,hh=BIG.H/sd;return [BIG.vx-hw/2,BIG.vz-hh/2,BIG.vx+hw/2,BIG.vz+hh/2]}
function bigImg(){const sd=BIG.s0*BIG.z,dpr=BIG.dpr,MX=MOB?3000:4000;let X0=BB[0]-30,Z0=BB[1]-30,X1=BB[2]+30,Z1=BB[3]+30;
  if(Math.max(X1-X0,Z1-Z0)*sd>MX){const v=bigWin(),w=Math.min(MX/sd,(v[2]-v[0])*3,X1-X0),h=Math.min(MX/sd,(v[3]-v[1])*3,Z1-Z0);X0=Math.max(X0,Math.min(X1-w,BIG.vx-w/2));Z0=Math.max(Z0,Math.min(Z1-h,BIG.vz-h/2));X1=X0+w;Z1=Z0+h}
  const s=Math.min(sd,MX/Math.max(X1-X0,Z1-Z0));if(BIG.img&&Math.abs(BIG.si-s)<1e-9&&BIG.win&&BIG.win[0]===X0&&BIG.win[1]===Z0)return;BIG.win=[X0,Z0,X1,Z1];
  const IW=Math.ceil((X1-X0)*s),IH=Math.ceil((Z1-Z0)*s),ix=-X0*s,iz=-Z0*s;const IN=(p)=>{const x=p[0]/10,z=p[1]/10;return x>X0-400&&x<X1+400&&z>Z0-400&&z<Z1+400};
  BIG.img=document.createElement('canvas');BIG.img.width=IW;BIG.img.height=IH;BIG.si=s;BIG.ix=ix;BIG.iz=iz;const ox=ix,oz=iz;
  const c=BIG.img.getContext('2d'),T=(x,z)=>[ox+x/10*s,oz+z/10*s];BIG.ps=BIG.s0;BIG.pd=dpr;c.fillStyle='#17121f';c.fillRect(0,0,IW,IH);
  const poly=(p,fill)=>{c.beginPath();for(let i=0;i<p.length;i+=2){const [u,v]=T(p[i],p[i+1]);i?c.lineTo(u,v):c.moveTo(u,v)}c.fillStyle=fill;c.fill()};
  for(const g of M.green)if(IN(g))poly(g,'#22402a');for(const w of M.water)if(w.c)poly(w.p,'#2b5a86');
  c.strokeStyle='#2b5a86';for(const w of M.water)if(!w.c){c.lineWidth=Math.max(1.5*dpr,(w.w||2)*s);c.beginPath();for(let i=0;i<w.p.length;i+=2){const [u,v]=T(w.p[i],w.p[i+1]);i?c.lineTo(u,v):c.moveTo(u,v)}c.stroke()}
  for(const e of M.bld)if(IN(e.p))poly(e.p,'#3a3046');for(const e of M.church)poly(e.p,'#5a4a3a');
  c.lineCap='round';c.lineJoin='round';
  for(const r of M.roads){c.strokeStyle=r.br?'#ffcf3f':r.c?'#8e86a0':'#5a5268';c.lineWidth=(r.c?Math.max(2,r.w*.9*s/10*10):1.2)*(r.c?1:dpr);c.beginPath();for(let i=0;i<r.p.length;i+=2){const [u,v]=T(r.p[i],r.p[i+1]);i?c.lineTo(u,v):c.moveTo(u,v)}c.stroke()}
  // straatnamen: per naam het langste stuk
  const best=new Map();for(const r of M.roads){if(!r.n)continue;for(let i=0;i+3<r.p.length;i+=2){const L=Math.hypot(r.p[i+2]-r.p[i],r.p[i+3]-r.p[i+1]);const b=best.get(r.n);if(!b||L>b.L)best.set(r.n,{L,x1:r.p[i],z1:r.p[i+1],x2:r.p[i+2],z2:r.p[i+3]})}}
  c.font=`600 ${Math.round(9*dpr)}px Rubik,sans-serif`;c.textAlign='center';c.textBaseline='middle';const boxes=[];
  for(const [n,b] of [...best].sort((a,b)=>b[1].L-a[1].L)){const [u1,v1]=T(b.x1,b.z1),[u2,v2]=T(b.x2,b.z2);let a=Math.atan2(v2-v1,u2-u1);if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;const u=(u1+u2)/2,v=(v1+v2)/2,w=c.measureText(n).width;
    if(w>Math.hypot(u2-u1,v2-v1)*3.2)continue;if(boxes.some(q=>Math.abs(q[0]-u)<(q[2]+w)/2&&Math.abs(q[1]-v)<12*dpr))continue;boxes.push([u,v,w]);
    c.save();c.translate(u,v);c.rotate(a);c.lineWidth=3*dpr;c.strokeStyle='rgba(23,18,31,.9)';c.strokeText(n,0,0);c.fillStyle='#e8e0f0';c.fillText(n,0,0);c.restore()}
  c.font=`${Math.round(46*dpr)}px Bungee,Impact,sans-serif`;c.lineWidth=6*dpr;c.strokeStyle='rgba(0,0,0,.6)';c.strokeText('GEEL',ox,oz);c.fillStyle='rgba(255,207,63,.85)';c.fillText('GEEL',ox,oz);
  if(BRG){const [u,v]=T(BRG.cx*10,BRG.cz*10);c.font=`${Math.round(13*dpr)}px Bungee,Impact,sans-serif`;c.lineWidth=4*dpr;c.strokeText('BRUG',u,v-16*dpr);c.fillStyle='#ffcf3f';c.fillText('BRUG',u,v-16*dpr)}}
function bigClamp(){BIG.z=Math.max(BIG.zmin||1,Math.min(BIGMAX,BIG.z));BIG.vx=Math.max(BB[0],Math.min(BB[2],BIG.vx));BIG.vz=Math.max(BB[1],Math.min(BB[3],BIG.vz))}
function bigZoom(f,cu,cv2){if(!BIG)return;const s=BIG.s0*BIG.z,wx=BIG.vx+(cu-BIG.W/2)/s,wz=BIG.vz+(cv2-BIG.H/2)/s;BIG.z*=f;bigClamp();const s2=BIG.s0*BIG.z;BIG.vx=wx-(cu-BIG.W/2)/s2;BIG.vz=wz-(cv2-BIG.H/2)/s2;bigClamp();bigDraw();clearTimeout(bigImgT);bigImgT=setTimeout(()=>{if(BIG){bigImg();bigDraw()}},180)}
function bigDraw(){if(!BIG)return;const cv=$('bigCv'),c=cv.getContext('2d'),dpr=BIG.dpr,s=BIG.s0*BIG.z,W=BIG.W,H=BIG.H,T=(x,z)=>[W/2+(x-BIG.vx)*s,H/2+(z-BIG.vz)*s];c.fillStyle='#17121f';c.fillRect(0,0,W,H);
  if(BIG.win){const v=bigWin(),w=BIG.win;if((v[0]<w[0]-1&&w[0]>BB[0]-29)||(v[1]<w[1]-1&&w[1]>BB[1]-29)||(v[2]>w[2]+1&&w[2]<BB[2]+29)||(v[3]>w[3]+1&&w[3]<BB[3]+29)){clearTimeout(bigImgT);bigImgT=setTimeout(()=>{if(BIG){bigImg();bigDraw()}},120)}}
  {const k=s/BIG.si,[u0,v0]=T(-BIG.ix/BIG.si,-BIG.iz/BIG.si);c.imageSmoothingEnabled=true;c.drawImage(BIG.img,u0,v0,BIG.img.width*k,BIG.img.height*k)}
  $('bmZ').textContent=BIG.z.toFixed(1)+'x';
  const dot=(x,z,col,r=4,lbl)=>{const [u,v]=T(x,z);c.beginPath();c.arc(u,v,r*dpr,0,7);c.fillStyle=col;c.fill();c.lineWidth=1.5*dpr;c.strokeStyle='#000';c.stroke();if(lbl){c.font=`700 ${Math.round(10*dpr)}px Rubik,sans-serif`;c.fillStyle='#fff';c.textAlign='left';c.fillText(lbl,u+7*dpr,v)}};
  for(const d of dealers)dot(d.x,d.z,'#8ee05a',4);for(const k of klanten)dot(k.x,k.z,'#6fd3ff',4);
  for(const [o,l] of [[shop,'Coffeeshop'],[gar,'Wapens'],[keb,'Kebab']])if(o)dot(o.x,o.z,'#ffa53a',5,l);
  const bl=Math.floor(performance.now()/350)%2;for(const k of cops)if(k.mode!=='dead')dot(k.x,k.z,bl?'#ff3a4a':'#3a6aff',3.5);
  for(const k of cars)if(k.police){const [u,v]=T(k.x,k.z);c.save();c.translate(u,v);c.rotate(k.a);c.fillStyle=bl?'#3a6aff':'#ff3a4a';c.fillRect(-6*dpr,-3*dpr,12*dpr,6*dpr);c.strokeStyle='#fff';c.lineWidth=1.5*dpr;c.strokeRect(-6*dpr,-3*dpr,12*dpr,6*dpr);c.restore()}
  const [u,v]=T(P.x,P.z);c.save();c.translate(u,v);c.rotate(P.a+Math.PI/2);c.beginPath();c.moveTo(0,-11*dpr);c.lineTo(7*dpr,8*dpr);c.lineTo(0,4*dpr);c.lineTo(-7*dpr,8*dpr);c.closePath();c.fillStyle='#fff';c.fill();c.strokeStyle='#d81b60';c.lineWidth=2.5*dpr;c.stroke();c.restore();
  if(typeof NAVR!=='undefined'&&NAVG){if(NAVR&&NAVR.length>1){c.strokeStyle='rgba(255,207,63,.85)';c.lineWidth=3*dpr;c.lineJoin='round';c.beginPath();let q=T(P.x,P.z);c.moveTo(q[0],q[1]);for(const n of NAVR){q=T(n.x,n.z);c.lineTo(q[0],q[1])}q=T(NAVG.x,NAVG.z);c.lineTo(q[0],q[1]);c.stroke()}if(!S.wp||Math.hypot(NAVG.x-S.wp.x,NAVG.z-S.wp.z)>2)dot(NAVG.x,NAVG.z,'#ffcf3f',6,NAVG.t||'Doel')}
  if(S.wp){const [mu,mv]=T(S.wp.x,S.wp.z);c.setLineDash([6*dpr,6*dpr]);c.strokeStyle='rgba(255,59,208,.8)';c.lineWidth=2*dpr;c.beginPath();c.moveTo(u,v);c.lineTo(mu,mv);c.stroke();c.setLineDash([]);
    c.save();c.translate(mu,mv);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-9*dpr,-12*dpr,-9*dpr,-24*dpr,0,-24*dpr);c.bezierCurveTo(9*dpr,-24*dpr,9*dpr,-12*dpr,0,0);c.fillStyle='#ff3bd0';c.fill();c.lineWidth=2*dpr;c.strokeStyle='#000';c.stroke();
    c.beginPath();c.arc(0,-16*dpr,3.5*dpr,0,7);c.fillStyle='#fff';c.fill();
    c.font=`700 ${Math.round(11*dpr)}px Rubik,sans-serif`;c.textAlign='center';c.lineWidth=3*dpr;const t=Math.round(Math.hypot(S.wp.x-P.x,S.wp.z-P.z)/1.3)+' m';c.strokeStyle='#000';c.strokeText(t,0,-30*dpr);c.fillStyle='#fff';c.fillText(t,0,-30*dpr);c.restore()}}
function wpSet(x,z){if(x===null){S.wp=null;save();bigDraw();return}S.wp={x,z};save();FX.buy();bigDraw()}
setInterval(()=>{if($('bigmap')&&$('bigmap').classList.contains('on'))bigDraw()},300);
// ================= spellus
let last=performance.now(),uiT=0,ready=false;const camPos=new THREE.Vector3();
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  if(!busy)update(dt,t);else owIdle(dt,t);
  render(t,dt);
  try{sndTick(dt)}catch(e){}
  requestAnimationFrame(tick);
}
function update(dt,t){
  let kx=(keys.d||keys.arrowright?1:0)-(keys.q||keys.a||keys.arrowleft?1:0),ky=(keys.s||keys.arrowdown?1:0)-(keys.z||keys.w||keys.arrowup?1:0);
  if(kx||ky){const m=Math.hypot(kx,ky);inp.x=kx/m;inp.y=ky/m;inp.k=1}else if(inp.k){inp.x=inp.y=0;inp.k=0}
  if(high&&performance.now()>high.until){high=null;toast('Je effect is uitgewerkt.')}
  heat=Math.max(0,heat-dt);P.fireT-=dt;P.aimT-=dt;
  if(P.in){inUpdate(dt,t);owUpdateIn(dt,t);uiT-=dt;if(uiT<=0){uiT=.2;ui()}return}
  if(fireHeld&&S.wcur==='uzi')fire();
  S.st.time=(S.st.time||0)+dt;
  if(P.car){const ox=P.x,oz=P.z;driveCar(dt);ST('drive',Math.hypot(P.x-ox,P.z-oz))}
  else{
    const m=Math.min(1,Math.hypot(inp.x,inp.y));P.mv=m>.1;
    const run=sprint&&P.st>0&&P.mv&&!AIM.on;P.run=run;P.st=Math.max(0,Math.min(100,P.st+(run?-17/(1+.12*S.up.stam):20)*dt));
    const tsp=P.mv?(AIM.on?Math.min(2.3,1.2+m*1.3):run?8:m<.6?1.9:4.4*m)*(high?high.e.sp:1)*(1+.05*S.up.walk)*chSp():0,ox=P.x,oz=P.z;
    P.vs=(P.vs||0)+(tsp-(P.vs||0))*Math.min(1,dt*(tsp>(P.vs||0)?7:12));if(P.vs<.05&&!P.mv)P.vs=0;const sp=P.vs*dt;
    if(P.mv){const fx=Math.cos(camYaw),fz=Math.sin(camYaw),mx=fx*(-inp.y)-fz*inp.x,mz=fz*(-inp.y)+fx*inp.x;P.md=Math.atan2(mz,mx)}
    if(AIM.on){const da=((camYaw-P.a)%6.2832+9.4248)%6.2832-3.1416;P.a+=da*Math.min(1,dt*18)}
    if(sp>0&&P.md!==undefined){const da=AIM.on?0:((P.md-P.a)%6.2832+9.4248)%6.2832-3.1416;P.a+=da*Math.min(1,dt*(P.vs>5?9:14));const mx=Math.cos(P.md),mz=Math.sin(P.md),m=1;const nx=P.x+mx/m*sp,nz=P.z+mz/m*sp;const stk=carAt(P.x,P.z)&&!blocked(P.x,P.z,.45);if(stk||!blocked(nx,P.z,.45)&&!carAt(nx,P.z))P.x=nx;if(stk||!blocked(P.x,nz,.45)&&!carAt(P.x,nz))P.z=nz}
    for(const [k,o] of [['keb',keb],['gar',gar],['shop',shop],...Object.entries(ROOMPOS)]){if(!o)continue;const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<2.1&&P.mv&&P.reArm!==false){enterRoom(k);break}}{let mn=1e9;for(const o of [keb,gar,shop,...Object.values(ROOMPOS)])if(o)mn=Math.min(mn,Math.hypot(o.x-P.x,o.z-P.z));if(mn>3.8)P.reArm=true}
    const dd=Math.hypot(P.x-ox,P.z-oz);ST('walk',dd);if(S.tut===0){tutN+=dd;if(tutN>12)tutNext(0)}
  }
  P.hp=Math.min(100,P.hp+1.5*dt);
  if(S.wp&&Math.hypot(S.wp.x-P.x,S.wp.z-P.z)<(P.car?9:5)){S.wp=null;save();FX.level();toast('Je bent bij je marker!')}
  // munten
  const mag=high?high.e.mag:1.3;
  for(let i=coins.length-1;i>=0;i--){const c=coins[i],d=Math.hypot(c.x-P.x,c.z-P.z);if(d<mag&&d>1.1){c.x+=(P.x-c.x)*Math.min(1,dt*6);c.z+=(P.z-c.z)*Math.min(1,dt*6)}if(d<=1.3+(P.car?1:0)){const v=(c.big?5:1)*(high?high.e.x:1);S.coins+=v;S.got+=v;coins.splice(i,1);setTimeout(spawnCoin,5000);hud();save();FX.coin(c.big);if(S.tut===1&&++tutN>=3)tutNext(1);if(c.big)toast(`+${v} munten!`)}}
  // mensen
  const flee=(e,dt)=>{if(e.flee>0){e.flee-=dt;const a=Math.atan2(e.z-P.z,e.x-P.x);toward(e,e.x+Math.cos(a)*5,e.z+Math.sin(a)*5,6.5,dt);e.mv=true;if(e.flee<=0&&e.w!==undefined)e.w=null;return true}e.mv=false;return false};
  for(const d of dealers)flee(d,dt);for(const k of klanten)flee(k,dt);
  for(const c of civs){if(c.dead)continue;if(!flee(c,dt)){stroll(c,PG,c.sp||1.4,dt);c.mv=true}else unOff(c)}
  {const W=[...civs,...cops.filter(c=>c.mode!=='dead'),...dealers,...klanten,{x:P.x,z:P.z,fix:1}];for(let i=0;i<W.length;i++){const a=W[i];
    for(let j=i+1;j<W.length;j++){const b=W[j],ax=a.x+(a.ox||0),az=a.z+(a.oz||0),bx=b.x+(b.ox||0),bz=b.z+(b.oz||0),dx=bx-ax,dz=bz-az;if(Math.abs(dx)>1.2||Math.abs(dz)>1.2)continue;const d=Math.hypot(dx,dz)||.01;if(d>1.05)continue;
      const pu=(1.05-d),nx=dx/d,nz=dz/d,ma=civs.includes(a),mb=civs.includes(b),sa=ma&&mb?.5:ma?1:0,sb=ma&&mb?.5:mb?1:0;if(ma){a.ox=(a.ox||0)-nx*pu*sa;a.oz=(a.oz||0)-nz*pu*sa}if(mb){b.ox=(b.ox||0)+nx*pu*sb;b.oz=(b.oz||0)+nz*pu*sb}}}}
  for(const b of bikes){stroll(b,CG,4.6,dt,true);if(Math.hypot(b.x-P.x,b.z-P.z)>150){const q=roadSpot(60,120);b.x=q.x;b.z=q.z;b.ox=undefined;placeOn(b,CG,true)}}
  // auto's
  carTraffic(dt);
  // politie
  const tx=P.x,tz=P.z;
  for(const c of cops){
    if(c.mode==='dead'){c.dead+=dt;continue}
    const d=Math.hypot(c.x+(c.ox||0)-tx,c.z+(c.oz||0)-tz);
    if(c.mode==='patrol'||c.mode==='watch'){
      const vis=d<COPR&&(d<5||los(c.x,c.z,tx,tz));
      if(c.mode==='patrol'){stroll(c,PG,1.5,dt);c.mv=true;c.wcool=(c.wcool||0)-dt}
      else{c.watchT-=dt;c.a=Math.atan2(tz-c.z,tx-c.x);c.mv=d>6;if(d>6)toward(c,tx,tz,2.4,dt);if(c.watchT<=0||d>COPR*2.2||P.car){unWatch(c);c.wcool=20}}
    }
    else{
      const sees=d<COPR*2.2&&los(c.x,c.z,tx,tz);
      if(c.far===undefined){c.far=Math.random()<.4;c.keep=rnd(11,18)}const hold=c.far&&!P.car&&sees&&d<c.keep;
      if(d>2&&!hold)toward(c,tx,tz,P.car?6:5.3,dt);else if(hold&&d<c.keep-5)toward(c,c.x-(tx-c.x),c.z-(tz-c.z),2,dt);c.mv=(d>2&&!hold)||(hold&&d<c.keep-5);c.a=Math.atan2(tz-c.z,tx-c.x);
      if(owCopMelee(c,d,dt))return;
      c.cool-=dt;if(sees&&d<20&&c.cool<=0){c.cool=rnd(.9,1.6);tracer(c.x,c.z,tx+rnd(-1,1),tz+rnd(-1,1),0x8ab4ff);bang(.45,.8);if(Math.random()<(P.car?.25:.42))hurt(rnd(8,13));if(P.hp<=0)return}
      if(sees)c.lost=0;else c.lost+=dt;if(d>60)c.lost+=dt;
      if(c.lost>7){c.mode='patrol';c.alert.visible=false;c.edge.material.color.set('#fff3a0');c.fill.material.color.set('#fff3a0');c.w=null;if(!cops.some(k=>k.mode==='chase'))ST('escapes')}
    }
  }
  if(!cops.some(c=>c.mode==='chase')&&heat>0&&!P.car)heat=Math.max(0,heat-dt*2);
  recycle(dt);dealt=Math.max(0,dealt-dt);grace-=dt;
  wantTick(dt);owUpdate(dt,t);
}
function render(t,dt){
  if(!ready){draw();return}
  // speler
  const g=P.g;place(g,P.x,P.z,P.a,gy(P.x,P.z)+(P.jy||0));animH(g,t,P.mv&&!busy&&!(P.jy>0),P.run?19:10,P.aimT>0&&!!S.wcur);owJumpPose(g);g.userData.gun.visible=!!S.wcur;
  ring.position.set(P.x,.13+gy(P.x,P.z),P.z);ring.visible=!P.car;trailTick(dt);birdTick(dt,t);
  for(const d of dealers){place(d.g,d.x,d.z,d.flee>0?d.a:Math.atan2(P.z-d.z,P.x-d.x));d.g.userData.mood=d.flee>0?3:Math.hypot(d.x-P.x,d.z-P.z)<6?2:0;animH(d.g,t,d.flee>0,14);d.g.children.at(-1).position.y=2.55+Math.sin(t*3+d.ph)*.12;d.g.children.at(-1).visible=!(d.flee>0)}
  for(const k of klanten){place(k.g3,k.x,k.z,k.flee>0?k.a:Math.atan2(P.z-k.z,P.x-k.x));k.g3.userData.mood=k.flee>0?3:Math.hypot(k.x-P.x,k.z-P.z)<6?2:0;animH(k.g3,t,k.flee>0,14);k.g3.children.at(-1).position.y=2.55+Math.sin(t*3+k.ph)*.12;k.g3.children.at(-1).visible=!(k.flee>0)}
  for(const c of civs){const x=c.x+(c.ox||0),z=c.z+(c.oz||0);place(c.g,x,z,c.a);if(c.dead){if(c.g.userData.mx){c.g.userData.dead=1;animH(c.g,t+c.ph,false)}else{c.g.rotation.x=-Math.min(Math.PI/2,(c.deadT=(c.deadT||0)+.05)*4);c.g.position.y=.3}continue}c.g.userData.mood=c.flee>0?3:0;animH(c.g,t+c.ph,true,c.flee>0?15:c.ty==='jog'?13:c.ty==='old'?4:7);
    if(c.dog){const da=c.a+.6;place(c.dog,x+Math.cos(da)*1.6,z+Math.sin(da)*1.6,c.a);const s=Math.sin(t*14+c.ph)*.6;c.dog.userData.legs.forEach((l,i)=>l.rotation.x=i%3?s:-s)}}
  for(const b of bikes){const x=b.x+(b.ox||0),z=b.z+(b.oz||0);place(b.bk,x,z,b.a);const y0=gy(x,z),ca=Math.cos(b.a),sa=Math.sin(b.a);b.g.rotation.order='YXZ';place(b.g,x-ca*.62,z-sa*.62,b.a,y0-.1);b.g.rotation.x=.32;const u=b.g.userData,s=Math.sin(t*7+b.ph)*.55;u.lL.rotation.x=-1.25+s;u.lR.rotation.x=-1.25-s;u.aL.rotation.x=-1.05;u.aR.rotation.x=-1.05;u.aL.rotation.z=.12;u.aR.rotation.z=-.12}
  for(const c of cops){
    if(c.mode==='dead'){if(c.g.userData.mx){c.g.userData.dead=1;animH(c.g,t+c.ph,false)}else{c.g.rotation.x=Math.min(Math.PI/2,c.dead*4)*-1;c.g.position.y=.3}continue}c.g.userData.mood=c.mode==='chase'?4:0;
    const cx2=c.x+(c.ox||0),cz2=c.z+(c.oz||0);place(c.g,cx2,cz2,c.a);animH(c.g,t+c.ph,c.mv&&!busy,c.mode==='chase'?14:7,c.mode==='chase');c.rg.position.set(cx2,gy(cx2,cz2)+.06,cz2);c.rg.visible=c.mode!=='dead';if(c.eye.visible)c.eye.position.y=2.55+Math.sin(t*4)*.1;
    if(c.mode==='chase')c.alert.position.y=2.6+Math.sin(t*8)*.1;
  }
  for(const c of cars){const x=c.rx??c.x,z=c.rz??c.z;place(c.g,x,z,c.a);const ca=Math.cos(c.a)*2,sa=Math.sin(c.a)*2,dy=BRG?bh(x+ca,z+sa)-bh(x-ca,z-sa):0;c.g.rotation.order='YXZ';c.g.rotation.x=-Math.atan2(dy,4)}
  blobTick();
  // munten
  coins.forEach((c,i)=>{dmy.position.set(c.x,.9+Math.sin(t*2+c.ph)*.12,c.z);dmy.rotation.set(0,t*3+c.ph,Math.PI/2);const s=c.big?1.6:1;dmy.scale.set(s,s,s);dmy.updateMatrix();coinMesh.setMatrixAt(i,dmy.matrix)});
  coinMesh.count=coins.length;coinMesh.instanceMatrix.needsUpdate=true;
  if(tool){tool.g.rotation.y=t*2;tool.g.position.y=1+Math.sin(t*3)*.2;tool.beam.visible=level()>=5}
  for(let i=tracers.length-1;i>=0;i--){tracers[i].t-=dt;if(tracers[i].t<=0){scene.remove(tracers[i].l);tracers[i].l.geometry.dispose();tracers.splice(i,1)}}
  // pijlen
  const tg=[nearestOf(dealers),nearestOf(klanten),{e:shop,d:Math.hypot(shop.x-P.x,shop.z-P.z)},{e:gar,d:Math.hypot(gar.x-P.x,gar.z-P.z)},{e:keb,d:Math.hypot(keb.x-P.x,keb.z-P.z)}];
  let bi=-1,bd=1e9;for(let i=1;i<tg.length;i++){const o=tg[i];if(o&&o.e&&o.d<bd){bd=o.d;bi=i}}const gy0=gy(P.x,P.z);
  arrows.forEach((ar,i)=>{const o=tg[i];if(true){ar.visible=false;return}ar.visible=true;const a=Math.atan2(o.e.z-P.z,o.e.x-P.x),r=(P.car?5.6:3.4)+(i?.7:0);ar.position.set(P.x+Math.cos(a)*r,gy0+.12,P.z+Math.sin(a)*r);ar.rotation.y=-a});
  if(WPA){const w=S.wp,d=w?Math.hypot(w.x-P.x,w.z-P.z):0;WPA.visible=!!w&&!P.in&&d>7;WPB.visible=!!w&&!P.in;
    if(w){const a=Math.atan2(w.z-P.z,w.x-P.x),r=(P.car?7:4.6)+Math.sin(t*5)*.25;WPA.position.set(P.x+Math.cos(a)*r,gy0+.2,P.z+Math.sin(a)*r);WPA.rotation.y=-a;WPB.position.set(w.x,40+gy(w.x,w.z),w.z);WPB.material.opacity=.22+Math.sin(t*3)*.08}}
  owRender(dt,t);
  // camera
  camUpdate(dt,t);
  plight.position.set(P.x,6,P.z);
  if(high){const k=Math.min(1,(high.until-performance.now())/4000);cam.rotation.z+=Math.sin(t*1.1)*.05*k;cv.style.filter=`hue-rotate(${Math.sin(t*.8)*60*k}deg) saturate(${1+.6*k})`}else cv.style.filter='';
  for(const c of cars)if(c.g.userData.bar){const f=Math.floor(t*6)%2;c.g.userData.bar[0].visible=!!f;c.g.userData.bar[1].visible=!f}
  draw();miniTick(dt);
  uiT-=dt;if(uiT<=0){uiT=.2;ui()}
}
function nearestOf(list){let best=null;for(const e of list){if(e.flee>0)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(!best||d<best.d)best={e,d}}return best}
let lastZone='';
function ui(){
  $('hpb').style.width=Math.max(0,P.hp)+'%';$('stb').style.width=P.st+'%';
  const ch=cops.some(c=>c.mode==='chase');const nch=cops.filter(c=>c.mode==='chase').length;if(AC&&M){musicMode('off');ambTick()}
  tutUi();{const w=$('wantP');w.style.display=WANT.on?'flex':'none';const st='★'.repeat(WANT.stars)+'☆'.repeat(5-WANT.stars);if(w.textContent!==st)w.textContent=st}
  const hp=$('highP');if(high){hp.style.display='flex';hp.textContent=`${high.e.k} · ${Math.ceil((high.until-performance.now())/1000)}s`}else hp.style.display='none';
  const st=streetAt(P.x,P.z)||ZONES[zoneAt(P.x,P.z)].n,nd=nearestOf(dealers);
  if(P.in){$('near').innerHTML=`<b>${ROOMDEF[P.in].n}</b> · binnen`;}else $('near').innerHTML=(S.wp?`<b style="color:#ff3bd0">◆ ${Math.round(Math.hypot(S.wp.x-P.x,S.wp.z-P.z)/1.3)} m</b> · `:'')+(st?`<b>${st}</b> · `:'')+(P.car?`<b>${Math.round(Math.abs(P.car.speed)*3.6)} km/u</b>`:nd?`Dealer <b>${nd.e.who.n}</b> ${Math.round(nd.d/1.3)} m`:'');
  const it=busy?null:nearestAct(),pr=$('prompt');if(it&&it.k!=='exit'){pr.innerHTML=promptText(it);pr.style.display='block'}else pr.style.display='none';
}

// ================= panelen
function portrait(w){
  const capS=w.cap===1?`<path d="M28 40a18 18 0 0 1 36 0Z" fill="#1d1226"/><rect x="46" y="36" width="26" height="6" rx="3" fill="#1d1226"/>`:`<path d="M22 60a24 26 0 0 1 48 0" fill="none" stroke="${w.hood}" stroke-width="9"/>`;
  return `<svg viewBox="0 0 92 92"><rect x="16" y="62" width="60" height="40" rx="18" fill="${w.hood}"/><rect x="22" y="66" width="6" height="26" fill="rgba(255,255,255,.2)"/><circle cx="46" cy="46" r="18" fill="${w.skin}"/><circle cx="40" cy="47" r="2.4" fill="#1d1226"/><circle cx="53" cy="47" r="2.4" fill="#1d1226"/><path d="M40 56q6 3 12 0" stroke="#1d1226" stroke-width="2.4" fill="none" stroke-linecap="round"/>${capS}</svg>`;
}
function leafIcon(col,s){return `<svg viewBox="0 0 20 20" width="${s}" height="${s}"><path d="M10 18V9M10 9C7 9 3 6 2 2c4 0 7 3 8 7 1-4 4-7 8-7-1 4-5 7-8 7Zm0 0c-3 1-6 4-6 7 3 0 5-2 6-4 1 2 3 4 6 4 0-3-3-6-6-7Z" fill="${col}" stroke="${col}" stroke-width=".6"/></svg>`}
const rar=s=>`<span class="rar" style="background:${RAR[s.r].col}">${RAR[s.r].n}</span>`;
let cur=null,mode='';const qty={};
function pause(){busy=true;inp.x=inp.y=0;jid=null;joyB.style.display='none';sprint=false;fireHeld=false;$('prompt').style.display='none'}
function resume(){busy=false;last=performance.now()}
function buyRow(s){const g=qty[s.id]||1,cost=g*PRICE,ok=S.coins>=cost;return `<div class="st">${leafIcon(s.col,44)}<div><h3>${s.n}</h3><div class="meta">${s.t} · ${s.thc}% THC${rar(s)}</div><div class="meta">Smaak: ${s.f} · ${effOf(s).k}</div></div><div class="buy"><div class="step"><button data-m="${s.id}" aria-label="Minder">−</button><span>${g} g</span><button data-p="${s.id}" aria-label="Meer">+</button></div><button class="btn" data-b="${s.id}" ${ok?'':'disabled'}>${ok?`Koop · ${cost}`:`Nog ${cost-S.coins} nodig`}</button></div></div>`}
function stepQty(b){if(b.dataset.m){qty[b.dataset.m]=Math.max(1,(qty[b.dataset.m]||1)-1);return true}if(b.dataset.p){qty[b.dataset.p]=Math.min(10,(qty[b.dataset.p]||1)+1);return true}return false}
function doBuy(id){const s=STRAINS.find(x=>x.id===id),g=qty[id]||1,cost=g*PRICE;if(S.coins<cost)return null;const nieuw=!S.found[id];S.coins-=cost;S.spent+=cost;S.stash[id]=(S.stash[id]||0)+g;S.found[id]=1;ST('boughtg',g);dealSeen();save();hud();FX.buy();addXp(2*g);if(S.tut===3){tutNext(3);tutKlant(s)}toast(nieuw?`Nieuwe strain: ${s.n}!`:`+${g} g ${s.n}`);return{s,nieuw}}
function openDeal(d){tutNext(2);pause();FX.psst();cur=d;mode='deal';d.line=pick(d.who.hi);renderDeal();$('deal').classList.add('on');speak(d.who.n,d.line)}
function renderDeal(){const d=cur,w=d.who;$('dealCard').innerHTML=`<div class="dhead">${portrait(w)}<div><h2>${w.n}</h2><div class="meta">Dealer · ${PRICE} munten per gram</div><div class="say">“${d.line}”</div></div></div>`+(d.stock.length?d.stock.map(buyRow).join(''):`<p class="say">Alles op. Kom later terug.</p>`)+`<p class="small">Je hebt <b>${S.coins}</b> munten. Let op: met wiet op zak ziet de politie je als verdacht.</p><button class="btn ghost" id="leave">Wegwezen</button>`}
function openKlant(k){pause();FX.psst();cur=k;mode='klant';renderKlant();$('deal').classList.add('on');speak(k.who.n,k.line)}
function renderKlant(){const k=cur,s=k.s,have=S.stash[s.id]||0,pay=k.g*k.ppg+Math.round(k.g*k.ppg*(k.tip||0));$('dealCard').innerHTML=`<div class="dhead">${portrait(k.who)}<div><h2>${k.who.n}</h2><div class="meta">Klant · betaalt ${k.ppg} per gram${k.tip?` + ${Math.round(k.tip*100)}% tip`:''} · +${k.g*2+1+trI(k.who.n)} respect</div>${trBar(k.who.n)}<div class="say">“${k.line}”</div></div></div><div class="st">${leafIcon(s.col,44)}<div><h3>${k.g} g ${s.n}</h3><div class="meta">${s.t}${rar(s)}</div><div class="meta">Jij hebt: ${have} g</div></div><div class="buy"><button class="btn" id="sell" ${have>=k.g?'':'disabled'}>${have>=k.g?`Verkoop · +${pay}`:`${k.g-have} g te weinig`}</button></div></div><p class="small">Koop ${s.n} bij een dealer voor ${PRICE} per gram (of een grote zak bij Ali) en verkoop hier met winst. Hoe vaker je iemand helpt, hoe meer die je vertrouwt: grotere bestellingen, betere prijs, tips.</p><button class="btn ghost" id="leave">Later</button>`}
$('dealCard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='leave')return closeDeal();
  if(mode==='deal'){if(stepQty(b))return renderDeal();if(b.dataset.b){const r=doBuy(b.dataset.b);if(!r)return;cur.stock=cur.stock.filter(x=>x!==r.s);cur.bought=1;cur.line=r.nieuw?`${r.s.n}? Goeie keuze.`:'Merci. Nog iets?';renderDeal()}}
  else if(b.id==='sell'){const k=cur,n=k.who.n,ti=trI(n),tip=Math.round(k.g*k.ppg*k.tip),pay=k.g*k.ppg+tip,rp=k.g*2+1+ti;if((S.stash[k.s.id]||0)<k.g)return;S.stash[k.s.id]-=k.g;S.coins+=pay;S.earned+=pay;S.sold+=k.g;S.rep+=rp;S.trust[n]=tr(n)+1;ST('deals');dealSeen();save();hud();FX.sell();addXp(4*k.g);tutNext(4);const ni=trI(n);toast(ni>ti?`${n} vertrouwt je meer: ${TRUST[ni][1]}! Voortaan grotere bestellingen.`:`Verkocht! +${pay} munten${tip?` (tip ${tip})`:''}, +${rp} respect`);if(ni>ti)setTimeout(()=>FX.level(),300);k.done=1;closeDeal()}});
function closeDeal(){$('deal').classList.remove('on');resume();const d=cur;cur=null;
  if(mode==='klant'){if(d.done){scene.remove(d.g3);klanten=klanten.filter(x=>x!==d);setTimeout(spawnKlant,5000)}return}
  if(d.bought||!d.stock.length){toast(d.who.bye);speak(d.who.n,d.who.bye);scene.remove(d.g);dealers=dealers.filter(x=>x!==d);setTimeout(spawnDealer,3000)}}
$('deal').addEventListener('click',e=>{if(e.target.id==='deal')closeDeal()});
// coffeeshop
let menu=[];
function openShop(){pause();FX.door();if(!menu.length){const pool=allowed();while(menu.length<3){const s=wpick(pool);if(!menu.includes(s))menu.push(s)}}renderShop();$('shop').classList.add('on')}
function renderShop(msg){const mine=STRAINS.filter(s=>S.stash[s.id]>0);
  $('shopCard').innerHTML=`<h2>Coffeeshop De Groene Wolk</h2><div class="meta">Binnen ben je veilig voor de politie. Een joint geeft je ook 25 leven terug.</div>
  <div class="say">“${msg||pick(['Welkom, zet u, doe rustig. Ik ben Mo.','Neem een zetel, de muziek is chill vandaag.','Salam! Iets van het huismenu, of rookt ge uw eigen?'])}”</div>
  <h3 style="margin:16px 0 4px">Uw eigen stash smoken</h3><div class="meta">1 g per joint, 60 seconden effect.</div>
  ${mine.length?mine.map(s=>{const e=effOf(s);return `<div class="st">${leafIcon(s.col,44)}<div><h3>${s.n}</h3><div class="meta">${S.stash[s.id]} g · ${e.k}</div><div class="meta">${e.d}</div></div><div class="buy"><button class="btn" data-smoke="${s.id}">Draai er een</button></div></div>`}).join(''):`<p class="small">Je stash is leeg.</p>`}
  <h3 style="margin:16px 0 4px">Huismenu</h3>${menu.map(buyRow).join('')}
  <h3 style="margin:16px 0 4px">Kaartje leggen met Hassan</h3><div class="st"><svg viewBox="0 0 30 40" width="34" height="44" aria-hidden="true"><rect x="1" y="1" width="28" height="38" rx="4" fill="#f4eefa"/><path d="M15 30c-6-4-9-7-9-11a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 4-3 7-9 11Z" fill="#e0453a"/></svg><div><div class="meta">Zet 10 munten in. Wint ge, dan krijgt ge er 20 terug.</div></div><div class="buy"><button class="btn" id="gamble" ${S.coins>=10?'':'disabled'}>Speel · 10</button></div></div>
  <button class="btn ghost" id="leaveShop">Naar buiten</button>`}
$('shopCard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='leaveShop'){$('shop').classList.remove('on');return resume()}
  if(stepQty(b))return renderShop(' ');
  if(b.dataset.b){const r=doBuy(b.dataset.b);if(r)renderShop(r.nieuw?`${r.s.n}, dat had ge nog nie.`:'Merci! Smakelijk.');return}
  if(b.dataset.smoke){const s=STRAINS.find(x=>x.id===b.dataset.smoke);if(!(S.stash[s.id]>0))return;S.stash[s.id]--;S.smoked++;P.hp=Math.min(100,P.hp+25);save();hud();addXp(5);const e2=effOf(s);high={s,e:e2,until:performance.now()+60000};FX.smoke();return renderShop(`Ah, ${s.n}. ${e2.k}! Voel het maar.`)}
  if(b.id==='gamble'&&S.coins>=10){S.coins-=10;const win=Math.random()<.45;if(win)S.coins+=20;save();hud();win?FX.win():FX.lose();renderShop(win?'Hassan: “Pfff, ge hebt geluk gehad. +20.”':'Hassan: “Haha, dat is voor mij. Nog eens?”')}});
$('shop').addEventListener('click',e=>{if(e.target.id==='shop'){$('shop').classList.remove('on');resume()}});
// garage van Driss (wapens)
function openGar(){pause();FX.door();renderGar();$('gar').classList.add('on')}
function renderGar(msg){
  const tm=tierMax();
  $('garCard').innerHTML=`<div class="dhead">${portrait({hood:'#3a3a3a',skin:'#a8754e',cap:1})}<div><h2>Garage van Driss</h2><div class="meta">Wapens en upgrades voor respect, kogels voor munten</div><div class="say">“${msg||'Respect verdient ge op straat, bij uw klanten. Hier betaalt ge daarmee.'}”</div></div></div>
  <div class="stats"><div class="pill">${S.rep} respect</div><div class="pill">${S.coins} munten</div><div class="pill">Max. Mk ${ROMAN[tm]}${tm<6?' · Mk '+ROMAN[tm+1]+' vanaf lvl '+tm*10:''}</div></div>
  ${Object.keys(WEAP).map(id=>{const w=wstat(id),own=id in S.weapons,t=wt(id),uc=40*t;return `<div class="st"><svg viewBox="0 0 44 44" width="44" height="44"><rect x="6" y="16" width="${id==='shotgun'?34:id==='uzi'?26:22}" height="8" rx="2" fill="${t>1?'#ffcf3f':'#bba9c8'}"/><rect x="10" y="22" width="7" height="13" rx="2" fill="#8d7c98"/></svg><div><h3>${w.n}</h3><div class="meta">Schade ${w.dmg} · bereik ${w.range} m${id==='uzi'?' · houd ingedrukt':''}</div><div class="meta">${own?`In bezit · ${S.weapons[id]} kogels`:`Kost ${w.rep} respect`}</div></div><div class="buy">${own?`<button class="btn" data-ammo="${id}" ${S.coins>=w.ammo[1]?'':'disabled'}>+${w.ammo[0]} · ${w.ammo[1]}</button>`:`<button class="btn" data-wb="${id}" ${S.rep>=w.rep?'':'disabled'}>${S.rep>=w.rep?'Koop':'Nog '+(w.rep-S.rep)}</button>`}${t<tm?`<button class="btn ghost" style="margin:4px 0 0;width:auto" data-wu="${id}" ${S.rep>=uc?'':'disabled'}>Mk ${ROMAN[t+1]} · ${uc}</button>`:''}</div></div>`}).join('')}
  <p class="small">Elke 10 levels kan Driss je wapens een stap sterker maken (meer schade, verder bereik, beter mikken). Upgrades blijven, ook als de politie je wapens afpakt.</p><button class="btn ghost" id="leaveGar">Naar buiten</button>`;
}
$('garCard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='leaveGar'){$('gar').classList.remove('on');return resume()}
  if(b.dataset.wb){const id=b.dataset.wb,w=WEAP[id];if(S.rep<w.rep)return;S.rep-=w.rep;S.weapons[id]=w.ammo[0];S.wcur=id;save();hud();blip(500);renderGar(`${wstat(id).n}, ${w.ammo[0]} kogels erbij. Doe er geen domme dingen mee.`)}
  if(b.dataset.wu){const id=b.dataset.wu,t=wt(id),uc=40*t;if(S.rep<uc||t>=tierMax())return;S.rep-=uc;S.wtier[id]=t+1;save();hud();FX.level();return renderGar(`${wstat(id).n}. Sterker dan ooit.`)}
  if(b.dataset.ammo){const id=b.dataset.ammo,w=WEAP[id];if(S.coins<w.ammo[1])return;S.coins-=w.ammo[1];S.weapons[id]+=w.ammo[0];save();hud();renderGar('Kogels, alstublieft.')}});
$('gar').addEventListener('click',e=>{if(e.target.id==='gar'){$('gar').classList.remove('on');resume()}});
// stash
function openStash2(){busy=false;openStash()}
function openStash(){if(busy)return;pause();
  const have=STRAINS.filter(s=>S.found[s.id]).length,lv=level(),st=S.st,km=m=>((m||0)/1.12/1000).toFixed(2)+' km',tm=x=>{x=Math.floor(x||0);return x>=3600?Math.floor(x/3600)+'u '+Math.floor(x%3600/60)+'m':Math.floor(x/60)+'m '+x%60+'s'};
  const stats=[['Speeltijd',tm(st.time)],['Gelopen',km(st.walk)],['Gereden',km(st.drive)],['Munten geraapt',S.got],['Wiet gekocht',(st.boughtg||0)+' g'],['Wiet verkocht',S.sold+' g'],['Verdiend',S.earned],['Uitgegeven',S.spent],['Op de bank',S.bank],['Witgewassen',st.laundered||0],['Joints',S.smoked],['Kebabs',st.kebabs||0],['Grote zakken',st.bags||0],["Auto's gestolen",st.cars||0],['Achtervolgingen',st.chases||0],['Ontsnapt',st.escapes||0],['Agenten neer',st.cops||0],['Neergeschoten',S.deaths],['Opgepakt',S.arrests],['Boetes',st.fines||0],['Celtaakjes',st.tasks||0],['Tijd in de cel',tm(st.jailtime)]];
  const ups=Object.entries(UPG).filter(([k,u])=>!u.lv||lv>=u.lv);
  $('stashCard').innerHTML=`<h2>Jouw stash</h2><p class="meta">Level ${lv} · ${S.xp} xp${lv<MAXL?` (nog ${xpFor(lv+1)-S.xp} tot level ${lv+1})`:''} · Strain-dex ${have}/${STRAINS.length}${lv>=5?' · '+(S.tool?'slim jim in bezit':'slim jim nog niet gevonden'):''}</p>
  <div class="bar" style="height:10px;margin:8px 0 4px"><i style="width:${lv<MAXL?Math.round((S.xp-xpFor(lv))/(xpFor(lv+1)-xpFor(lv))*100):100}%;background:var(--leaf)"></i></div>
  <h3 style="margin:14px 0 4px">Upgrades · ${S.pts} punt${S.pts===1?'':'en'}</h3><div class="meta">Elk nieuw level geeft 1 upgradepunt.</div>
  ${ups.map(([k,u])=>`<div class="st"><div style="font:18px Bungee,sans-serif;text-align:center">${S.up[k]}</div><div><h3>${u.n}</h3><div class="meta">${u.d} per niveau · ${S.up[k]}/${UPMAX}</div><div class="bar" style="height:7px;margin-top:4px"><i style="width:${S.up[k]*10}%;background:#ff9be0"></i></div></div><div class="buy"><button class="btn" data-up="${k}" ${S.pts>0&&S.up[k]<UPMAX?'':'disabled'}>+1</button></div></div>`).join('')}
  ${lv<5?'<p class="small">Op level 5 wordt er iets nieuws vrijgespeeld…</p>':''}
  <h3 style="margin:16px 0 6px">Statistieken</h3><div class="sgrid">${stats.map(([n,v])=>`<div><span>${n}</span><b>${v}</b></div>`).join('')}</div>
  <h3 style="margin:16px 0 4px">Je klanten</h3>${Object.keys(S.trust).length?`<div class="sgrid">${Object.keys(S.trust).sort((a,b)=>tr(b)-tr(a)).map(n=>`<div><span>${n}</span><b style="color:${TRUST[trI(n)][2]}">${TRUST[trI(n)][1]} · ${tr(n)}</b></div>`).join('')}</div>`:'<p class="small">Nog geen klanten. Verkoop aan iemand met een blauwe €-ballon.</p>'}
  <h3 style="margin:16px 0 4px">Strain-dex</h3>
  <div class="dex">${STRAINS.map(s=>S.found[s.id]?`<div class="dx">${leafIcon(s.col,36)}<h3>${s.n}</h3><div class="meta">${s.t} · ${s.thc}%</div><div class="meta"><b style="color:var(--ink)">${S.stash[s.id]||0} g</b>${rar(s)}</div></div>`:`<div class="dx no">${leafIcon('#5a4468',36)}<h3>???</h3><div class="meta">${rar(s)}</div></div>`).join('')}</div>
  <h3>Hoe speel je</h3><p class="small">Raak het scherm ergens aan om te lopen. <b>A</b> = praten, binnengaan, oprapen${lv>=5?', auto in/uit':''}. <b>B</b> ingedrukt = sprinten. Pijlen: groen = dealer, blauw = klant, roze = coffeeshop, oranje = kebabzaak, rood = wapens.<br><br>Koop aan ${PRICE} per gram (of in grote zakken in de kebabzaak), verkoop aan klanten voor munten en respect. Met respect koop je wapens. Politie ziet alles binnen hun gele cirkel: heb je wiet of een wapen op zak, dan jagen ze op je. Opgepakt of neergeschoten? Dan ben je je wiet, wapens en 30% van je munten kwijt en moet je de cel in. Geld op de bank bij Ali ben je nooit kwijt.${lv>=5?' Auto stelen kan nu: zoek eerst de slim jim (gouden lichtstraal).':''}</p>
  <h3 style="margin-top:14px">Geluid</h3><div class="stats" style="margin-top:6px"><button class="btn${SND.mus?'':' ghost'}" id="tMus" style="width:auto;margin:0">Muziek ${SND.mus?'aan':'uit'}</button><button class="btn${SND.sfx?'':' ghost'}" id="tSfx" style="width:auto;margin:0">Effecten ${SND.sfx?'aan':'uit'}</button></div>
  <p class="small">Elke wijk heeft een eigen nummer: ${Object.values(ZONES).map(z=>z.track+' ('+z.n+')').join(', ')}. Hoe meer politie achter je aan zit, hoe voller en sneller de beat. In een auto rap, in de coffeeshop reggae, bij Ali Arabische muziek.</p>
  <button class="btn ghost" id="closeStash">Terug naar de straat</button><button class="btn ghost" id="reset">Opnieuw beginnen</button>`;
  $('stash').classList.add('on')}
$('stashBtn').addEventListener('click',()=>{audio();openStash()});
$('mini').addEventListener('click',()=>{audio();bigOpen()});
{const bm=$('bigmap'),cv=$('bigCv'),PT=new Map();let g0=null;
  const lpos=el=>{let x=0,y=0;for(let e=el;e;e=e.offsetParent){x+=e.offsetLeft+(e!==el?e.clientLeft:0);y+=e.offsetTop+(e!==el?e.clientTop:0)}return [x,y]};
  const cpt=q=>{const [x,y]=lpos(cv);return [(q.x-x)*BIG.dpr,(q.y-y)*BIG.dpr]};
  const two=()=>{const [a,b]=[...PT.values()];return {d:Math.hypot(a.x-b.x,a.y-b.y)||1,m:{x:(a.x+b.x)/2,y:(a.y+b.y)/2}}};
  bm.addEventListener('pointerdown',e=>{if(!BIG||e.target.closest('button'))return;if(e.isPrimary||PT.size>=2){PT.clear();g0=null}const q=TP(e);PT.set(e.pointerId,q);try{bm.setPointerCapture(e.pointerId)}catch(_){}
    if(PT.size===1)g0={q,vx:BIG.vx,vz:BIG.vz,m:0,onCv:e.target===cv};else if(PT.size===2){const t=two();g0={pinch:1,d:t.d,z:BIG.z,m:99}}});
  bm.addEventListener('pointermove',e=>{if(!BIG||!PT.has(e.pointerId)||!g0)return;const q=TP(e);PT.set(e.pointerId,q);
    if(g0.pinch&&PT.size>=2){const t=two(),[cu,cv2]=cpt(t.m);bigZoom(g0.z*t.d/g0.d/BIG.z,cu,cv2);return}
    if(g0.pinch)return;const dx=q.x-g0.q.x,dy=q.y-g0.q.y;g0.m=Math.max(g0.m,Math.hypot(dx,dy));if(g0.m<8)return;const s=BIG.s0*BIG.z;BIG.vx=g0.vx-dx*BIG.dpr/s;BIG.vz=g0.vz-dy*BIG.dpr/s;bigClamp();bigDraw()});
  const up=e=>{if(!PT.has(e.pointerId))return;PT.delete(e.pointerId);
    if(g0&&!g0.pinch&&g0.m<8&&e.type==='pointerup'){if(g0.onCv){const [cu,cv2]=cpt(g0.q),s=BIG.s0*BIG.z,wx=BIG.vx+(cu-BIG.W/2)/s,wz=BIG.vz+(cv2-BIG.H/2)/s;
        if(S.wp&&Math.hypot((S.wp.x-wx)*s,(S.wp.z-wz)*s)<26*BIG.dpr)wpSet(null);else wpSet(wx,wz)}else if(e.target===bm)bigClose()}
    if(PT.size===1&&g0&&g0.pinch){const q=[...PT.values()][0];g0={q,vx:BIG.vx,vz:BIG.vz,m:99}}else if(!PT.size)g0=null};
  bm.addEventListener('pointerup',up);bm.addEventListener('pointercancel',up);bm.addEventListener('lostpointercapture',e=>{PT.delete(e.pointerId);if(!PT.size)g0=null});
  bm.addEventListener('wheel',e=>{e.preventDefault();if(!BIG)return;const [cu,cv2]=cpt(TP(e));bigZoom(e.deltaY<0?1.25:.8,cu,cv2)},{passive:false});
  $('bmIn').addEventListener('click',()=>BIG&&bigZoom(1.5,BIG.W/2,BIG.H/2));$('bmOut').addEventListener('click',()=>BIG&&bigZoom(1/1.5,BIG.W/2,BIG.H/2));
  $('bmMe').addEventListener('click',()=>{if(!BIG)return;BIG.vx=P.x;BIG.vz=P.z;bigClamp();bigDraw()});
  $('bmDel').addEventListener('click',()=>wpSet(null));$('bmClose').addEventListener('click',()=>bigClose())}
$('sndBtn').addEventListener('click',()=>{audio();const el=$('sndPop');el&&el.classList.contains('on')?el.classList.remove('on'):sndPop()});
addEventListener('pointerdown',()=>audio(),{capture:true});
$('stashCard').addEventListener('click',e=>{const ub=e.target.closest('[data-up]');if(ub){const k=ub.dataset.up;if(S.pts>0&&S.up[k]<UPMAX){S.pts--;S.up[k]++;save();FX.buy()}return openStash2()}if(e.target.id==='tMus'||e.target.id==='tSfx'){SND[e.target.id==='tMus'?'mus':'sfx']^=1;sndSave();return openStash2()}if(e.target.id==='closeStash'){$('stash').classList.remove('on');resume()}
  if(e.target.id==='reset'){if(e.target.dataset.sure){Object.assign(S,{coins:20,stash:{},found:{},spent:0,got:0,xp:0,earned:0,sold:0,smoked:0,rep:0,weapons:{},wcur:'',tool:0,deaths:0,arrests:0,pts:0,up:{walk:0,stam:0,car:0},st:{},bank:0,tut:99,wtier:{},jail:0,trust:{}});save();hud();$('stash').classList.remove('on');resume();if(tool){scene.remove(tool.g);scene.remove(tool.beam);tool=null}toast('Vers begin. 20 munten op zak.')}else{e.target.dataset.sure=1;e.target.textContent='Zeker? Tik nog eens'}}});
$('stash').addEventListener('click',e=>{if(e.target.id==='stash'){$('stash').classList.remove('on');resume()}});

// ================= gevangenis met taakjes
let J=null;
const CELMAAT=[['Dirk','Eerste keer? Doe uw taakjes, dan zijt ge hier rap weg.'],['Brahim','Wollah, de soep hier is erger dan de straf.'],['Kevin','Ik zit hier al drie dagen voor een fiets.'],['Rachid','Dweilen gaat het rapst, geloof mij.'],['Patrick','Zeg tegen niemand dat ik hier zit, he.']];
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function toJail(j){J={left:60,task:null,msg:'',...j};J.mate=pick(CELMAAT);S.jail=J.left;save();musicMode&&AC&&musicMode('jail');renderJail();$('dead').classList.add('on')}
function jailTask(){
  const t=J.task;if(!t)return `<h3 style="margin:14px 0 6px">Kies een taakje (−15 s)</h3><div class="stats"><button class="btn" data-jt="dweil">Gang dweilen</button><button class="btn" data-jt="seq">Was sorteren</button><button class="btn" data-jt="tim">Soep scheppen</button></div>`;
  if(t.k==='dweil')return `<div class="say">Dweil de gang: tik 20 keer op de knop binnen 8 seconden!</div><div class="bar" style="height:16px;margin:10px 0"><i id="jBar" style="width:${t.n/20*100}%;background:var(--leaf)"></i></div><button class="btn" data-jd="1" style="width:100%;min-height:72px;font-size:22px">DWEIL! ${t.n}/20</button>`;
  if(t.k==='seq')return `<div class="say">${t.show?'Onthoud de volgorde…':'Tik de was in dezelfde volgorde ('+t.i+'/'+t.seq.length+').'}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">${['Sokken','Hemden','Broeken','Handdoeken'].map((n,i)=>`<button class="btn" data-js="${i}" id="js${i}" ${t.show?'disabled':''} style="min-height:64px;background:${['#ff5a6e','#6fd3ff','#8ee05a','#ffcf3f'][i]};color:#1d1226;opacity:${t.show?.45:1}">${n}</button>`).join('')}</div>`;
  if(t.k==='tim')return `<div class="say">Schep de soep als het pijltje in het groene vak staat. ${t.hits}/3</div><div style="position:relative;height:34px;margin:12px 0;border:2px solid var(--line);border-radius:10px;background:#3a2448;overflow:hidden"><div style="position:absolute;top:0;bottom:0;left:${t.z0}%;width:${t.z1-t.z0}%;background:rgba(142,224,90,.5)"></div><div id="jMark" style="position:absolute;top:0;bottom:0;width:6px;margin-left:-3px;background:#fff;left:${t.x}%"></div></div><button class="btn" data-jm="1" style="width:100%;min-height:64px;font-size:20px">SCHEP!</button>`;
}
function renderJail(){
  const j=J,free=j.left<=0;
  $('deadCard').innerHTML=`<svg viewBox="0 0 520 70" style="width:100%;height:auto;display:block;border-radius:14px;background:#22182c;margin-bottom:12px" aria-hidden="true"><rect x="0" y="0" width="520" height="70" fill="#2a2036"/>${[...Array(13)].map((_,i)=>`<rect x="${14+i*39}" y="0" width="9" height="70" fill="#6a6474"/><rect x="${14+i*39}" y="0" width="3" height="70" fill="#9a94a4"/>`).join('')}<rect x="0" y="28" width="520" height="7" fill="#6a6474"/></svg>
  <h2 style="font-size:26px;color:var(--red)">${j.kind==='dood'?'Neergeschoten · in de cel':'Gearresteerd · in de cel'}</h2>
  ${j.fine!==undefined?`<div class="stats" style="margin-top:8px"><div class="pill">−${j.fine} munten boete (30%)</div><div class="pill">−${j.g} g wiet</div><div class="pill">${j.wn.length?'Wapens kwijt: '+j.wn.join(', '):'Geen wapens kwijt'}</div></div>`:''}
  <div style="font:44px Bungee,sans-serif;text-align:center;margin:12px 0 0" id="jTime">${free?'VRIJ!':fmtT(j.left)}</div>
  <p class="small" style="text-align:center;margin-top:0">${free?'De cipier rammelt met de sleutels.':'Elke klaar taakje haalt 15 seconden van je straf.'}</p>
  <div class="say"><b style="color:var(--ink)">${j.mate[0]}</b>: “${j.msg||j.mate[1]}”</div>
  ${free?'':jailTask()}
  <button class="btn" id="jOut" style="width:100%;margin-top:14px" ${free?'':'disabled'}>${free?'Terug de straat op':'Nog even zitten…'}</button>`;
}
function jailDone(ok,msg){const t=J.task;J.task=null;if(ok){J.left=Math.max(0,J.left-15);S.jail=J.left;ST('tasks');FX.sell();addXp(3)}else FX.lose();J.msg=msg;save();renderJail()}
setInterval(()=>{
  if(!J||document.hidden)return;
  if(J.left>0){J.left--;S.jail=J.left;ST('jailtime');const e=$('jTime');if(J.left<=0){S.jail=0;save();FX.level();renderJail()}else if(e)e.textContent=fmtT(J.left)}
},1000);
setInterval(()=>{if(J&&J.task&&J.task.k==='dweil'&&Date.now()>J.task.end)jailDone(false,'Te traag! Die gang is nog altijd vuil.')},200);
function timLoop(){const t=J&&J.task;if(!t||t.k!=='tim')return;t.x+=t.v;if(t.x>100||t.x<0){t.v=-t.v;t.x=Math.max(0,Math.min(100,t.x))}const m=$('jMark');if(m)m.style.left=t.x+'%';requestAnimationFrame(timLoop)}
$('deadCard').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!J)return;
  if(b.id==='jOut'&&J.left<=0){$('dead').classList.remove('on');J=null;S.jail=0;P.x=M.markt[0]/10;P.z=M.markt[1]/10;if(blocked(P.x,P.z,.5)){const q=roadSpot(0,40,{x:P.x,z:P.z});P.x=q.x;P.z=q.z}P.hp=100;P.st=100;save();resume();toast('Vrijgelaten. Kalm aan nu, of toch niet.');return}
  if(b.dataset.jt){const k=b.dataset.jt;
    if(k==='dweil')J.task={k,n:0,end:Date.now()+8000};
    if(k==='seq'){J.task={k,seq:[0,1,2,3,0,1,2,3].sort(()=>Math.random()-.5).slice(0,4+Math.min(2,Math.floor((S.st.tasks||0)/6))),i:0,show:true};renderJail();
      J.task.seq.forEach((n,i)=>setTimeout(()=>{const el=$('js'+n);if(el){el.style.opacity=1;el.style.transform='scale(1.06)';blip(400+n*120);setTimeout(()=>{if(el){el.style.opacity=.45;el.style.transform=''}},380)}},500+i*620));
      setTimeout(()=>{if(J&&J.task&&J.task.k==='seq'){J.task.show=false;renderJail()}},600+J.task.seq.length*620);return}
    if(k==='tim'){J.task={k,hits:0,x:0,v:1.6,z0:40,z1:62};renderJail();requestAnimationFrame(timLoop);return}
    return renderJail()}
  if(b.dataset.jd&&J.task){J.task.n++;blip(300+J.task.n*20);if(J.task.n>=20)return jailDone(true,'Blinkend! De cipier knikt.');b.textContent=`DWEIL! ${J.task.n}/20`;$('jBar').style.width=J.task.n*5+'%'}
  if(b.dataset.js!==undefined&&J.task&&!J.task.show){const n=+b.dataset.js,t=J.task;blip(400+n*120);if(n!==t.seq[t.i])return jailDone(false,'Fout! Nu moet alles opnieuw.');t.i++;if(t.i>=t.seq.length)return jailDone(true,'Mooi gesorteerd. Bijna een vakman.');renderJail()}
  if(b.dataset.jm&&J.task){const t=J.task;if(t.x>=t.z0&&t.x<=t.z1){t.hits++;blip(700);if(t.hits>=3)return jailDone(true,'Iedereen heeft soep. Respect.');const w=Math.max(8,(t.z1-t.z0)-5);t.z0=Math.floor(rnd(5,95-w));t.z1=t.z0+w;t.v*=1.25;renderJail();requestAnimationFrame(timLoop)}else jailDone(false,'Gemorst! Opnieuw.')}
});

// ================= kebabzaak Al Medina (voorkant kebab, achterkant zaken)
let kebOff=[];
function openKeb(){pause();FX.door();if(!kebOff.length)kebOff=[[25,200,1],[50,350,3],[100,650,6]].map(([g,p,l])=>({g,p,l,s:wpick(allowed())}));renderKeb();$('keb').classList.add('on')}
function renderKeb(msg){
  const lv=level();
  $('kebCard').innerHTML=`<div class="dhead">${portrait({hood:'#e8e0d0',skin:'#a8754e',cap:0})}<div><h2>Kebab Al Medina</h2><div class="meta">Voorkant: kebab. Achterkamer: zaken.</div><div class="say">“${msg||pick(['Salam! Kebab met looksaus?','Voor de echte klanten: achterin, habibi.','Ali ziet niks, Ali hoort niks.'])}”</div></div></div>
  <h3 style="margin:10px 0 4px">Eten</h3>
  ${[['eat1','Kebab mix',10,40],['eat2','Durum special',18,80]].map(([id,n,p,h])=>`<div class="st"><svg viewBox="0 0 44 44" width="44" height="44"><path d="M8 30c0-10 8-18 14-18s14 8 14 18Z" fill="#e0a050"/><path d="M12 28c3-6 7-9 10-9s7 3 10 9" stroke="#8ee05a" stroke-width="3" fill="none"/><rect x="8" y="30" width="28" height="5" rx="2" fill="#f4eefa"/></svg><div><h3>${n}</h3><div class="meta">+${h} leven</div></div><div class="buy"><button class="btn" data-eat="${id}" ${S.coins>=p?'':'disabled'}>Eet · ${p}</button></div></div>`).join('')}
  <h3 style="margin:16px 0 4px">Achterkamer: grote zakken</h3><div class="meta">Goedkoper per gram dan op straat. Pas op: met zo veel wiet op zak wil je de politie zeker niet tegenkomen.</div>
  ${kebOff.map((o,i)=>`<div class="st">${leafIcon(o.s.col,44)}<div><h3>${o.g} g ${o.s.n}</h3><div class="meta">${(o.p/o.g).toFixed(0)} per gram${rar(o.s)}</div></div><div class="buy">${lv<o.l?`<button class="btn" disabled>Vanaf lvl ${o.l}</button>`:`<button class="btn" data-bag="${i}" ${S.coins>=o.p?'':'disabled'}>${S.coins>=o.p?'Koop · '+o.p:'Nog '+(o.p-S.coins)}</button>`}</div></div>`).join('')}
  <h3 style="margin:16px 0 4px">Witwassen</h3><div class="meta">Ali draait je munten door de kassa. Gewassen geld staat veilig: dat ben je nooit kwijt in de cel. Kost 15%.</div>
  <div class="stats" style="margin-top:8px"><div class="pill">Op zak: ${S.coins}</div><div class="pill">Gewassen: ${S.bank}</div></div>
  <div class="stats" style="margin-top:8px"><button class="btn" data-wash="50" ${S.coins>=50?'':'disabled'}>Was 50</button><button class="btn" data-wash="all" ${S.coins>=10?'':'disabled'}>Was alles</button><button class="btn ghost" style="width:auto;margin:0" data-take="50" ${S.bank>=50?'':'disabled'}>Neem 50</button><button class="btn ghost" style="width:auto;margin:0" data-take="all" ${S.bank>0?'':'disabled'}>Neem alles</button></div>
  <button class="btn ghost" id="leaveKeb">Naar buiten</button>`;
}
$('kebCard').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='leaveKeb'){$('keb').classList.remove('on');return resume()}
  if(b.dataset.eat){const [p,h]=b.dataset.eat==='eat1'?[10,40]:[18,80];if(S.coins<p)return;S.coins-=p;S.spent+=p;P.hp=Math.min(100,P.hp+h);ST('kebabs');FX.buy();save();hud();return renderKeb('Smakelijk, habibi!')}
  if(b.dataset.bag){const o=kebOff[+b.dataset.bag];if(S.coins<o.p||level()<o.l)return;S.coins-=o.p;S.spent+=o.p;S.stash[o.s.id]=(S.stash[o.s.id]||0)+o.g;const nieuw=!S.found[o.s.id];S.found[o.s.id]=1;ST('bags');ST('boughtg',o.g);FX.buy();save();hud();addXp(Math.round(o.g/5));kebOff[+b.dataset.bag]={...o,s:wpick(allowed())};return renderKeb(nieuw?`${o.s.n}, vers binnen. Voorzichtig ermee.`:'Zak zit in de kebabdoos. Niemand kijkt.')}
  if(b.dataset.wash){const a=b.dataset.wash==='all'?S.coins:Math.min(50,S.coins);if(a<=0)return;const net=Math.floor(a*.85);S.coins-=a;S.bank+=net;ST('laundered',a);FX.buy();save();hud();return renderKeb(`${a} erin, ${net} proper eruit. Kassa zegt: veel kebabs verkocht vandaag.`)}
  if(b.dataset.take){const a=b.dataset.take==='all'?S.bank:Math.min(50,S.bank);S.bank-=a;S.coins+=a;save();hud();return renderKeb(`Hier, ${a}. Uw loon van de zaak.`)}
});
$('keb').addEventListener('click',e=>{if(e.target.id==='keb'){$('keb').classList.remove('on');resume()}});

// ================= tutorial
const TUT=['Stap 1/5 · Leg je vinger ergens op het scherm en sleep om te lopen.','Stap 2/5 · Raap 3 munten op (de gouden schijfjes).','Stap 3/5 · Volg de groene pijl naar een dealer en druk op A.','Stap 4/5 · Koop 1 gram wiet bij de dealer.','Stap 5/5 · Volg de blauwe pijl naar je klant en verkoop met A. Zo verdien je munten én respect.','Klaar! Pas op voor de gele cirkels van de politie: met wiet op zak jagen ze op je. Roze pijl = coffeeshop, oranje = kebabzaak, rood = wapens. In Stash vind je statistieken en upgrades.'];

function tutUi(){const el=$('tut');if(S.tut>=99||!ready){el.style.display='none';return}el.style.display='block';$('tutT').textContent=TUT[S.tut]+(S.tut===1?` (${tutN}/3)`:'');$('tutSkip').textContent=S.tut===5?'Begrepen':'Overslaan'}
function tutNext(from){if(S.tut!==from)return;S.tut++;tutN=0;save();blip(1100);tutUi()}
$('tutSkip').addEventListener('click',()=>{S.tut=99;save();tutUi()});
function tutKlant(s){let best=null,bd=1e9;for(const k of klanten){const d=Math.hypot(k.x-P.x,k.z-P.z);if(d<bd){bd=d;best=k}}if(!best)return;best.s=s;best.g=1;best.ppg=18;best.line=`Hé! Hebt gij 1 g ${s.n}? Ik geef 18 munten.`}

// ================= speler: stoer mannetje, spoor en wind
function hero(){if(CHR.ok)return heroCH();
  const CL=(S.ow&&S.ow.cloth)||{},g=new THREE.Group(),hood=CL.hood||'#1e1d28',neon=CL.neon||'#8ee05a';
  const pm=MAT(CL.pants||'#2b3550'),hm=MAT(hood),nm=new THREE.MeshBasicMaterial({color:neon}),sk=MAT('#c8906a'),wh=MAT('#f6f6f6'),gold=new THREE.MeshLambertMaterial({color:'#ffcf3f',emissive:'#6a4a00'}),blk=MAT('#111116');
  const B=(w,h,d,m,x,y,z,par)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(par||g).add(o);return o};
  // benen (jeans met knie-scheur), sneakers met zool en veter-streep
  const lg=new THREE.CapsuleGeometry(.13,.56,3,8);lg.translate(0,-.4,0);
  const lL=new THREE.Mesh(lg,pm);lL.position.set(-.15,.84,0);const lR=new THREE.Mesh(lg,pm);lR.position.set(.15,.84,0);g.add(lL,lR);
  for(const l of [lL,lR]){B(.27,.07,.05,MAT('#6a7aa0'),0,-.42,.14,l);B(.3,.17,.46,wh,0,-.76,.08,l);B(.31,.05,.47,nm,0,-.85,.08,l);B(.2,.03,.2,MAT('#d0d0d8'),0,-.66,.2,l)}
  // riem
  B(.66,.07,.3,blk,0,.86,0);B(.1,.07,.02,gold,0,.86,.16);
  // hoodie met strepen, buidelzak, koortjes
  B(.7,.8,.42,hm,0,1.24,0);B(.44,.18,.02,MAT('#2c2a38'),0,1.03,.22);
  B(.04,.8,.43,nm,-.21,1.24,0);B(.04,.8,.43,nm,.21,1.24,0);
  B(.03,.2,.02,wh,-.07,1.5,.22);B(.03,.2,.02,wh,.07,1.5,.22);
  B(.72,.06,.44,nm,0,.87,0);
  // gouden ketting met blad-hanger
  const ch=new THREE.Mesh(new THREE.TorusGeometry(.18,.025,6,18,Math.PI),gold);ch.rotation.z=Math.PI;ch.position.set(0,1.56,.23);g.add(ch);
  const pend=new THREE.Mesh(new THREE.OctahedronGeometry(.07,0),new THREE.MeshBasicMaterial({color:neon}));pend.position.set(0,1.38,.24);g.add(pend);
  // rugzak
  B(.5,.55,.22,MAT('#3a2a4a'),0,1.28,-.31);B(.42,.08,.04,nm,0,1.42,-.43);B(.06,.55,.06,blk,-.2,1.3,-.21);B(.06,.55,.06,blk,.2,1.3,-.21);
  // armen met manchet, hand, horloge
  const ag=new THREE.CapsuleGeometry(.105,.48,3,8);ag.translate(0,-.3,0);
  const aL=new THREE.Mesh(ag,hm);aL.position.set(-.47,1.56,0);const aR=new THREE.Mesh(ag,hm);aR.position.set(.47,1.56,0);g.add(aL,aR);
  for(const a of [aL,aR]){B(.21,.06,.24,nm,0,-.52,0,a);B(.16,.15,.17,sk,0,-.7,0,a)}
  B(.18,.05,.2,gold,0,-.6,0,aL);
  // hoofd: gezicht, baardje, oren, bril, koptelefoon, pet achterstevoren
  const head=new THREE.Mesh(new THREE.SphereGeometry(.26,16,12),sk);head.position.y=1.9;g.add(head);
  B(.07,.1,.06,sk,-.26,1.9,0);B(.07,.1,.06,sk,.26,1.9,0);
  B(.3,.08,.08,MAT('#2a1a12'),0,1.75,.2);B(.12,.04,.04,MAT('#7a3a3a'),0,1.79,.25);
  B(.46,.1,.06,MAT('#0c0c12'),0,1.93,.23);B(.18,.07,.02,new THREE.MeshBasicMaterial({color:'#3aff9a'}),-.11,1.93,.265);B(.18,.07,.02,new THREE.MeshBasicMaterial({color:'#3aff9a'}),.11,1.93,.265);
  const hp=new THREE.Mesh(new THREE.TorusGeometry(.27,.04,6,20,Math.PI),blk);hp.position.set(0,1.62,0);hp.rotation.x=Math.PI/2;hp.rotation.z=Math.PI;g.add(hp);
  B(.1,.16,.16,nm,-.29,1.62,.05);B(.1,.16,.16,nm,.29,1.62,.05);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.27,.28,.17,16),blk);cap.position.y=2.08;g.add(cap);
  B(.34,.04,.3,nm,0,2.01,-.29);B(.1,.06,.02,gold,0,2.1,.27);
  const gun=new THREE.Mesh(new THREE.BoxGeometry(.08,.12,.4),MAT('#111'));gun.position.set(0,-.62,.18);aR.add(gun);
  for(const o of g.children){if(o===lL||o===lR||o===aL||o===aR||o.position.y<1.6)continue;const k=.8;o.position.set(o.position.x*k,1.6+(o.position.y-1.6)*k,o.position.z*k);o.scale.multiplyScalar(k)}
  Object.assign(g.userData,{lL,lR,aL,aR,gun});g.scale.setScalar(1.5);scene.add(g);return g;
}
function silhouette(g){const sm=new THREE.MeshBasicMaterial({color:'#6fe04a',depthFunc:THREE.GreaterDepth,depthWrite:false});const L=[];g.traverse(o=>{if(o.isMesh)L.push(o)});
  for(const o of L){o.renderOrder=3;let s;if(o.isSkinnedMesh){s=new THREE.SkinnedMesh(o.geometry,sm);s.bind(o.skeleton,o.bindMatrix);s.frustumCulled=false}else s=new THREE.Mesh(o.geometry,sm);s.renderOrder=2;o.add(s)}}
const TRN=24;let trail=null,trailPts=[],trailT=0,winds=[],windT=0,wasRun=false;
function makeTrail(){
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(TRN*2*3),3));
  geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(TRN*2*3),3));
  const idx=[];for(let i=0;i<TRN-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}geo.setIndex(idx);
  trail=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  trail.frustumCulled=false;scene.add(trail);
  const wg=new THREE.PlaneGeometry(.07,1.9);wg.rotateX(-Math.PI/2);
  for(let i=0;i<14;i++){const w=new THREE.Mesh(wg,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));w.visible=false;w.userData.life=0;scene.add(w);winds.push(w)}
}
function trailTick(dt){
  if(!trail)return;
  const on=!P.car;trail.visible=on;
  trailT+=dt;
  if(trailT>.035){trailT=0;trailPts.unshift({x:P.x,z:P.z});if(trailPts.length>TRN)trailPts.length=TRN}
  if(!on||!trailPts.length){trailPts=[{x:P.x,z:P.z}]}
  const pos=trail.geometry.attributes.position,col=trail.geometry.attributes.color;
  for(let i=0;i<TRN;i++){
    const p=i===0?{x:P.x,z:P.z}:trailPts[Math.min(i,trailPts.length-1)],q=trailPts[Math.min(i+1,trailPts.length-1)]||p;
    let dx=p.x-q.x,dz=p.z-q.z;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
    const f=1-i/(TRN-1),w=.38*f,y=1.25+.3*f;
    pos.setXYZ(i*2,p.x-dz*w,y,p.z+dx*w);pos.setXYZ(i*2+1,p.x+dz*w,y,p.z-dx*w);
    const c=f*f*.55;col.setXYZ(i*2,.35*c,.9*c,.3*c);col.setXYZ(i*2+1,.35*c,.9*c,.3*c);
  }
  pos.needsUpdate=true;col.needsUpdate=true;
  // wind bij sprinten
  const run=!!P.run&&!P.car;
  if(run&&!wasRun&&FX.whoosh)FX.whoosh();wasRun=run;
  windT-=dt;
  if(run&&windT<=0){windT=.055;const w=winds.find(v=>!v.visible);if(w){
    const ca=Math.cos(P.a),sa=Math.sin(P.a),side=(Math.random()-.5)*1.6,back=.8+Math.random()*1.2;
    w.position.set(P.x-ca*back-sa*side,.6+Math.random()*1.8,P.z-sa*back+ca*side);
    w.rotation.y=-Math.atan2(sa,ca)+Math.PI/2;w.userData.life=.35;w.userData.v=[-ca*6,-sa*6];w.visible=true}}
  for(const w of winds)if(w.visible){const u=w.userData;u.life-=dt;if(u.life<=0){w.visible=false;continue}
    w.position.x+=u.v[0]*dt;w.position.z+=u.v[1]*dt;w.material.opacity=.32*Math.min(1,u.life/.35*1.6)*(u.life/.35);w.scale.set(1,1,.6+u.life*2)}
}

// ================= leven op straat: recyclen, vogels, duiven
let recT=0;
function recycle(dt){recT-=dt;if(recT>0)return;recT=.4;
  const far=(e,r)=>Math.hypot(e.x-P.x,e.z-P.z)>r;
  for(const c of civs)if(!c.dead&&far(c,115)&&!(c.flee>0)){const q=roadSpot(55,105);c.x=q.x;c.z=q.z;placeOn(c,PG,true)}
  for(const c of cars)if(c.driver&&c!==P.car&&!c.stolen&&!c.ign&&far(c,c.police?200:165)){if(c.police){const q=roadSpot(90,150);c.x=q.x;c.z=q.z;c.path=null;c.state='drive'}else{const s=freeSpot(75,140);if(s){if(c.spot)c.spot.occ=null;carPark(c,s,rnd(1,20))}}}
}
const birds=[],pigeons=[];
function birdMesh(col,s){const g=new THREE.Group(),m=MAT(col);
  const body=new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.6),m);g.add(body);const hd=new THREE.Mesh(new THREE.BoxGeometry(.16,.16,.18),m);hd.position.set(0,.08,.34);g.add(hd);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,.12),MAT('#e0a030'));bk.position.set(0,.06,.48);g.add(bk);
  const wg=new THREE.BoxGeometry(.7,.03,.32);wg.translate(.35,0,0);const wl=new THREE.Mesh(wg,m),wr=new THREE.Mesh(wg,m);wr.rotation.y=Math.PI;g.add(wl,wr);
  g.userData={wl,wr,hd};g.scale.setScalar(s);scene.add(g);return g}
function makeBirds(){
  for(let f=0;f<5;f++){const cx=P.x+rnd(-120,120),cz=P.z+rnd(-120,120),r=rnd(25,60),h=rnd(16,30),w=rnd(.25,.45)*(Math.random()<.5?1:-1);
    for(let i=0;i<5+Math.floor(Math.random()*4);i++)birds.push({f:{cx,cz,r,h,w},a:rnd(0,6.3)+i*.18,dr:rnd(-4,4),dh:rnd(-2,2),ph:rnd(0,6),g:birdMesh(f%2?'#2a2a32':'#3a3440',1.3)})}
  for(let i=0;i<18;i++){const q=roadSpot(10,70);pigeons.push({x:q.x,z:q.z,y:0,vy:0,vx:0,vz:0,fly:0,a:rnd(0,6.3),ph:rnd(0,6),g:birdMesh(pick(['#8a8a98','#9a9aa8','#6a6a78','#b0a8a0']),.9)})}
}
function birdTick(dt,t){
  const fl=new Set();
  for(const b of birds){const F=b.f;if(!fl.has(F)){fl.add(F);if(Math.hypot(F.cx-P.x,F.cz-P.z)>170){F.cx=P.x+rnd(-90,90);F.cz=P.z+rnd(-90,90)}}
    b.a+=F.w*dt;const r=F.r+b.dr,x=F.cx+Math.cos(b.a)*r,z=F.cz+Math.sin(b.a)*r,y=F.h+b.dh+Math.sin(t*.7+b.ph)*1.5;
    b.g.position.set(x,y,z);b.g.rotation.y=Math.atan2(-Math.sin(b.a)*Math.sign(F.w),Math.cos(b.a)*Math.sign(F.w));
    const fp=Math.sin(t*11+b.ph)*.7;b.g.userData.wl.rotation.z=fp;b.g.userData.wr.rotation.z=-fp}
  for(const p of pigeons){const d=Math.hypot(p.x-P.x,p.z-P.z),u=p.g.userData;
    if(!p.fly&&(d<5||(P.run&&d<10)||(P.car&&d<9))){p.fly=1;const a=Math.atan2(p.z-P.z,p.x-P.x)+rnd(-.5,.5);p.vx=Math.cos(a)*7;p.vz=Math.sin(a)*7;p.vy=5;p.a=a}
    if(p.fly){p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.vy=Math.max(1.5,p.vy-2*dt);p.fly+=dt;const fp=Math.sin(t*22+p.ph)*.9;u.wl.rotation.z=fp;u.wr.rotation.z=-fp;
      if(p.fly>5||d>140){const q=roadSpot(45,90);Object.assign(p,{x:q.x,z:q.z,y:0,fly:0})}}
    else{if(d>110){const q=roadSpot(45,90);p.x=q.x;p.z=q.z}u.wl.rotation.z=-.15;u.wr.rotation.z=.15;u.hd.position.y=.08+(Math.sin(t*3+p.ph)>.6?-.12:0);if(Math.random()<dt*.5)p.a+=rnd(-1,1);
      const nx=p.x+Math.cos(p.a)*.4*dt,nz=p.z+Math.sin(p.a)*.4*dt;if(!blocked(nx,nz,.2)){p.x=nx;p.z=nz}}
    p.g.position.set(p.x,p.y+.2,p.z);p.g.rotation.y=Math.PI/2-p.a}
}
// ================= geluidsmenu
function sndPop(){let el=$('sndPop');if(!el){el=document.createElement('div');el.id='sndPop';document.body.appendChild(el);
    el.addEventListener('input',e=>{if(e.target.dataset.v){SND[e.target.dataset.v]=e.target.value/100;sndSave()}});
    el.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){SND[b.dataset.t]^=1;sndSave();sndPop()}if(e.target.id==='sndClose')el.classList.remove('on')})}
  const row=(k,v,n)=>`<div class="sr"><b>${n}</b><button class="btn${SND[k]?'':' ghost'}" data-t="${k}">${SND[k]?'Aan':'Uit (gemute)'}</button><input type="range" min="0" max="100" value="${Math.round(SND[v]*100)}" data-v="${v}" ${SND[k]?'':'disabled'}></div>`;
  el.innerHTML=`<h3>Instellingen</h3>${row('mus','mv','Muziek')}${row('sfx','sv','Game-geluid')}<div class="sr"><b>Stemmen</b><button class="btn${SND.vox?'':' ghost'}" data-t="vox">${SND.vox?'Aan':'Uit'}</button></div><button class="btn ghost" id="sndClose">Sluiten</button>`;el.classList.add('on')}

// ================= stoepen, rijstroken, straatmeubilair
function stroll(e,gr,sp,dt,edge){walk(e,gr,sp,dt);const r=e.w&&gr.roads[e.w.r],off=r&&r.c?AH(r.w)+(edge?(WIDE(r.w)?.58:-.75):(WIDE(r.w)?1.85:.95)):0;
  if(!e.sd)e.sd=Math.random()<.5?1:-1;let tx=-Math.sin(e.a)*off*e.sd,tz=Math.cos(e.a)*off*e.sd;if(e.ox!==undefined&&off&&Math.hypot(tx-e.ox,tz-e.oz)>Math.hypot(tx+e.ox,tz+e.oz)){e.sd=-e.sd;tx=-tx;tz=-tz}if(e.ox===undefined){e.ox=tx;e.oz=tz}else{const k=Math.min(1,dt*3);e.ox+=(tx-e.ox)*k;e.oz+=(tz-e.oz)*k}}
function unOff(e){if(e.ox){e.x+=e.ox;e.z+=e.oz}e.ox=0;e.oz=0}
function boxIn(c,x,z,r){const h=carHalf(c),ca=Math.cos(c.a),sa=Math.sin(c.a),dx=x-c.x,dz=z-c.z;return Math.abs(dx*ca+dz*sa)<h[1]+r&&Math.abs(-dx*sa+dz*ca)<h[0]+r}
function carAt(x,z,r=.45){for(const c of cars){if(c===P.car)continue;const cx=c.rx??c.x,cz=c.rz??c.z;if(Math.abs(cx-x)>4||Math.abs(cz-z)>4)continue;const h=carHalf(c),ca=Math.cos(c.a),sa=Math.sin(c.a),dx=x-cx,dz=z-cz;if(Math.abs(dx*ca+dz*sa)<h[1]+r*.8&&Math.abs(-dx*sa+dz*ca)<h[0]+r*.8)return true}return false}
const laneOf=c=>{const r=c.w&&CG.roads[c.w.r];return r?LANEO(r.w):1.4};
function streetProps(m,dmy){
  const T={bench:[],bin:[],plant:[],rack:[],sign:[],awn:[],win:[],zebra:[],stop:[]},AC=['#c03040','#2a6a4a','#d88a2a','#2a4a8a','#7a3a7a','#c8b040','#e05a8a'];
  for(const r of m.roads){if(!r.c)continue;const p=r.p;let acc=0;
    for(let i=0;i+3<p.length;i+=2){const x1=p[i]/10,z1=p[i+1]/10,x2=p[i+2]/10,z2=p[i+3]/10,len=Math.hypot(x2-x1,z2-z1);if(len<6)continue;const ux=(x2-x1)/len,uz=(z2-z1)/len,a=Math.atan2(uz,ux);
      for(let d=4+hash(i,len)*8;d<len-3;d+=9+hash(d,i)*10){for(const sd of [-1,1]){const h=hash(Math.round(x1+d),Math.round(z1*sd+d));
        const at=o=>[x1+ux*d-uz*o*sd,z1+uz*d+ux*o*sd];const [bx,bz]=at(SWE(r.w)+.5),[sx,sz]=at(AH(r.w)+(WIDE(r.w)?1.4:.75));
        if(!inside(sx,sz,10)||onBr(sx,sz)||onBr(bx,bz))continue;
        if(blocked(bx,bz,.3)&&!blocked(sx,sz,.4)&&h<.42){const [ax,az]=at(SWE(r.w)-.3);T.awn.push([ax,az,a+(sd>0?0:Math.PI),AC[Math.floor(h*97)%AC.length]]);const [wx,wz]=at(SWE(r.w)+.02);T.win.push([wx,wz,a+(sd>0?0:Math.PI)]);continue}
        if(blocked(sx,sz,.5)||nearRoad(sx,sz,.5))continue;
        const k=h<.55?'bench':h<.68?'bin':h<.8?'plant':h<.88?'rack':h<.94?'sign':'stop';T[k].push([sx,sz,a+(sd>0?0:Math.PI)])}}}}
  // zebrapaden bij kruispunten
  for(const [key,list] of CG.junc){if(list.length<3)continue;const [x0,z0]=key.split(',').map(v=>v/10);if(!inside(x0,z0,10)||onBr(x0,z0))continue;
    for(const [ri,vi] of list){const r=CG.roads[ri],n=r.p.length/2;for(const dv of [-1,1]){const k=vi+dv;if(k<0||k>=n)continue;const x=r.p[k*2]/10,z=r.p[k*2+1]/10,L=Math.hypot(x-x0,z-z0);if(L<r.w+4)continue;const ux=(x-x0)/L,uz=(z-z0)/L,dd=SWE(r.w)+.6;
      for(let s=-AH(r.w)+.4;s<=AH(r.w)-.3;s+=.9)T.zebra.push([x0+ux*dd-uz*s,z0+uz*dd+ux*s,Math.atan2(uz,ux)])}}}
  const inst=(geo,mat,list,y,fn)=>{if(!list.length)return;const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((q,i)=>{dmy.position.set(q[0],y,q[1]);dmy.rotation.set(0,Math.PI/2-q[2]+Math.PI/2,0);dmy.scale.set(1,1,1);dmy.updateMatrix();im.setMatrixAt(i,dmy.matrix);if(fn)fn(im,q,i)});dmy.rotation.set(0,0,0);scene.add(im);return im};
  const G=(l)=>{const mm=mg(l);return mm.geometry};
  inst(G([[gBox(2.2,.12,.6),'#7a5a3a',0,.5,0],[gBox(2.2,.5,.1),'#7a5a3a',0,.8,-.28],[gBox(.1,.5,.5),'#333',-1,.25,0],[gBox(.1,.5,.5),'#333',1,.25,0]]),VCM,T.bench,0);
  inst(G([[gCyl(.3,.26,.9,10),'#2a4a3a',0,.45,0],[gCyl(.32,.32,.08,10),'#1a2a20',0,.92,0]]),VCM,T.bin,0);
  inst(G([[gBox(1.4,.6,.7),'#8a8478',0,.3,0],[gSph(.42,8,6),'#3a8a3a',-.35,.75,0],[gSph(.4,8,6),'#4a9a3a',.35,.78,0],[gSph(.12,6,5),'#ff5a8a',-.2,1.05,.15],[gSph(.12,6,5),'#ffcf3f',.4,1.08,.1],[gSph(.11,6,5),'#ff8a2a',.1,1.12,-.1]]),VCM,T.plant,0);
  inst(G([[new THREE.TorusGeometry(.4,.04,5,12,Math.PI),'#9a9aa8',-.6,0,0],[new THREE.TorusGeometry(.4,.04,5,12,Math.PI),'#9a9aa8',0,0,0],[new THREE.TorusGeometry(.4,.04,5,12,Math.PI),'#9a9aa8',.6,0,0],[gBox(.05,.6,.9),'#c03040',.3,.45,.3]]),VCM,T.rack,0);
  inst(G([[gCyl(.05,.05,2.6,6),'#9a9aa8',0,1.3,0],[gBox(.7,.7,.05),'#f4f4f4',0,2.5,0,0,0,Math.PI/4],[gBox(.55,.55,.06),'#2a5ac8',0,2.5,0,0,0,Math.PI/4]]),VCM,T.sign,0);
  inst(G([[gBox(2.8,.08,1.1),'#4a5058',0,2.5,0],[gBox(.08,2.5,.08),'#9a9aa8',-1.3,1.25,-.45],[gBox(.08,2.5,.08),'#9a9aa8',1.3,1.25,-.45],[gBox(2.6,1.6,.04),'#9ad0ff',0,1.5,-.5],[gBox(1.8,.12,.4),'#7a5a3a',0,.5,-.3],[gBox(.5,.5,.05),'#ffcf3f',1.2,2.8,.4]]),VCM,T.stop,0);
  inst(new THREE.BoxGeometry(2,.02,.45),new THREE.MeshBasicMaterial({color:'#d8d4cc'}),T.zebra,.1);
  const awg=new THREE.BoxGeometry(2.6,.08,1.2);awg.rotateX(.35);
  inst(awg,new THREE.MeshLambertMaterial({color:'#ffffff'}),T.awn,3.0,(im,q,i)=>im.setColorAt(i,new THREE.Color(q[3])));
  inst(new THREE.BoxGeometry(2.2,1.6,.05),new THREE.MeshBasicMaterial({color:'#ffd9a0'}),T.win,1.2);
}
// puntdaken voor kleine huizen
function roofOf(p,h,rc,RP,RC){const n=p.length/2;if(n!==4)return false;const P=[];for(let k=0;k<4;k++)P.push([p[k*2],p[k*2+1]]);
  const e0=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),e1=Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1]);if(e0*e1>220||Math.min(e0,e1)<3)return false;
  const Q=e0>=e1?P:[P[1],P[2],P[3],P[0]],s=Math.min(e0,e1),rh=h+s*.45,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const m1=mid(Q[0],Q[3]),m2=mid(Q[1],Q[2]),tri=(a,b,c)=>{RP.push(...a,...b,...c);for(let i=0;i<3;i++)RC.push(rc.r,rc.g,rc.b)},V=(q,y)=>[q[0],y,q[1]];
  tri(V(Q[0],h),V(Q[1],h),V(m2,rh));tri(V(Q[0],h),V(m2,rh),V(m1,rh));tri(V(Q[2],h),V(Q[3],h),V(m1,rh));tri(V(Q[2],h),V(m1,rh),V(m2,rh));
  const gc={r:rc.r*1.25,g:rc.g*1.15,b:rc.b*1.1};const t2=(a,b,c)=>{RP.push(...a,...b,...c);for(let i=0;i<3;i++)RC.push(gc.r,gc.g,gc.b)};t2(V(Q[3],h),V(Q[0],h),V(m1,rh));t2(V(Q[1],h),V(Q[2],h),V(m2,rh));
  return true}

// ================= ontwerp D: pixelbeeld en minikaart
var RT=null,PQ=null,PS=null,PCAM=null;
function postInit(){RT=new THREE.WebGLRenderTarget(2,2,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
  PQ=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{t:{value:RT.texture},res:{value:new THREE.Vector2(2,2)}},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform sampler2D t;uniform vec2 res;varying vec2 vUv;
float b2(vec2 a){a=floor(a);return fract(a.x*.5+a.y*a.y*.75);}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
void main(){vec2 px=floor(vUv*res);vec3 c=texture2D(t,(px+.5)/res).rgb;float l=dot(c,vec3(.299,.587,.114));
l=clamp((l-.04)*1.7,0.,1.);l+=(b4(px)-.5)*.12;
vec3 o=l<.22?vec3(.059,.22,.059):l<.42?vec3(.188,.384,.188):l<.68?vec3(.545,.675,.059):vec3(.608,.737,.059);
gl_FragColor=vec4(o,1.);}`}));
  PS=new THREE.Scene();PS.add(PQ);PCAM=new THREE.OrthographicCamera(-1,1,1,-1,0,1)}
function postSize(w,h){if(!RT)return;RT.setSize(Math.max(1,Math.round(w/2.2)),Math.max(1,Math.round(h/2.2)));PQ.material.uniforms.res.value.set(RT.width,RT.height)}
function draw(){if(SND.px&&RT){R.setRenderTarget(RT);R.render(scene,cam);R.setRenderTarget(null);R.render(PS,PCAM)}else R.render(scene,cam)}
var mmBase=null,mmT=0,MMS=2.4;
function miniInit(){MMS=Math.max(2.4,Math.max(BB[2]-BB[0],BB[3]-BB[1])/2600);const NX=Math.ceil((BB[2]-BB[0])/MMS),NZ=Math.ceil((BB[3]-BB[1])/MMS);mmBase=document.createElement('canvas');mmBase.width=NX;mmBase.height=NZ;const c=mmBase.getContext('2d');
  c.fillStyle='#1a1424';c.fillRect(0,0,NX,NZ);const T=(x)=>(x/10-BB[0])/MMS,TZ=(z)=>(z/10-BB[1])/MMS;
  c.fillStyle='#2b5a86';for(const w of M.water)if(w.c){const p=w.p;c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(T(p[i]),TZ(p[i+1])):c.moveTo(T(p[i]),TZ(p[i+1]));c.fill()}
  c.strokeStyle='#2b5a86';c.lineCap='round';for(const w of M.water)if(!w.c){c.lineWidth=Math.max(1,(w.w||2)/MMS);c.beginPath();for(let i=0;i<w.p.length;i+=2)i?c.lineTo(T(w.p[i]),TZ(w.p[i+1])):c.moveTo(T(w.p[i]),TZ(w.p[i+1]));c.stroke()}
  c.fillStyle='#3a3046';for(const e of M.bld){const p=e.p;c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(T(p[i]),TZ(p[i+1])):c.moveTo(T(p[i]),TZ(p[i+1]));c.fill()}
  c.strokeStyle='#8a8098';c.lineCap='round';c.lineJoin='round';for(const r of M.roads){c.lineWidth=r.c?2.2:1;c.strokeStyle=r.br?'#ffcf3f':'#8a8098';c.beginPath();for(let i=0;i<r.p.length;i+=2)i?c.lineTo(T(r.p[i]),TZ(r.p[i+1])):c.moveTo(T(r.p[i]),TZ(r.p[i+1]));c.stroke()}}
function miniTick(dt){mmT-=dt;const cv2=$('mini');if(mmT>0||!cv2||!mmBase)return;mmT=.12;const c=cv2.getContext('2d'),W=cv2.width,cx=(P.x-BB[0])/MMS,cz=(P.z-BB[1])/MMS;
  c.imageSmoothingEnabled=false;c.fillStyle='#1a1424';c.fillRect(0,0,W,W);c.drawImage(mmBase,Math.round(cx-W/2),Math.round(cz-W/2),W,W,0,0,W,W);
  const at=(x,z)=>[Math.round((x-BB[0])/MMS-cx+W/2),Math.round((z-BB[1])/MMS-cz+W/2)],ok=([u,v])=>u>=1&&v>=1&&u<W-1&&v<W-1;
  c.fillStyle='#8ee05a';for(const d of dealers){const q=at(d.x,d.z);if(ok(q)){c.fillRect(q[0]-1,q[1],3,1);c.fillRect(q[0],q[1]-1,1,3)}}
  for(const k of klanten){const q=at(k.x,k.z);if(ok(q)){c.fillStyle='#6fd3ff';c.fillRect(q[0]-1,q[1]-1,3,3)}}
  for(const s of [shop,gar,keb]){if(!s)continue;const q=at(s.x,s.z);if(ok(q)){c.strokeStyle='#ffa53a';c.lineWidth=1;c.strokeRect(q[0]-1.5,q[1]-1.5,4,4)}}
  const bl=performance.now()%500<250;c.fillStyle=bl?'#ff4a5e':'#5a8aff';for(const k of cops){if(k.mode==='dead')continue;if(k.mode==='chase'&&bl)continue;const q=at(k.x,k.z);if(ok(q)){c.fillRect(q[0]-1,q[1]-1,1,1);c.fillRect(q[0]+1,q[1]-1,1,1);c.fillRect(q[0],q[1],1,1);c.fillRect(q[0]-1,q[1]+1,1,1);c.fillRect(q[0]+1,q[1]+1,1,1)}}
  owMini(c,at,ok);c.save();c.translate(W/2,W/2);c.rotate(P.a+Math.PI/2);c.fillStyle='#ffffff';c.beginPath();c.moveTo(0,-3.5);c.lineTo(3,3);c.lineTo(-3,3);c.closePath();c.fill();c.restore();
  if(S.wp){let [u,v]=at(S.wp.x,S.wp.z);u=Math.max(3,Math.min(W-4,u));v=Math.max(3,Math.min(W-4,v));c.fillStyle='#ff3bd0';c.beginPath();c.moveTo(u,v-3);c.lineTo(u+3,v);c.lineTo(u,v+3);c.lineTo(u-3,v);c.closePath();c.fill()}
  c.strokeStyle='#ffcf3f';c.lineWidth=2;c.strokeRect(1,1,W-2,W-2)}

// ================= third-person camera
var camYaw=-Math.PI/2,camD=13,camH=7,camG=0;
var CUT={uP:{value:new THREE.Vector3(0,-999,0)},uC:{value:new THREE.Vector3()}};
function cutMat(m){m.onBeforeCompile=sh=>{sh.uniforms.uP=CUT.uP;sh.uniforms.uC=CUT.uC;
  sh.vertexShader='varying vec3 vWp;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvWp=(modelMatrix*wq).xyz;');
  sh.fragmentShader='varying vec3 vWp;uniform vec3 uP;uniform vec3 uC;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{vec3 d=uP-uC;float L=length(d);vec3 n=d/L;vec3 w=vWp-uC;float t=dot(w,n)/L;if(t>.02&&t<.9){float r=length(w-n*t*L),R=1.7+(1.-t)*2.6;if(r<R-.7)discard;if(r<R&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<1.)discard;}}');};return m}
var BLOB=null;
function blobTick(){if(!BLOB){const t=canvasTex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.6,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  BLOB=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),260);BLOB.renderOrder=0;BLOB.frustumCulled=false;scene.add(BLOB)}
  BLOB.visible=!SHAD;if(SHAD)return;
  let n=0;const m=_m4,q=_q,v=_v,sc=_sc;const put=(x,z,a,w,l)=>{if(n>=260||Math.abs(x-P.x)>70||Math.abs(z-P.z)>70)return;q.setFromAxisAngle(_up,Math.PI/2-a);m.compose(v.set(x,gy(x,z)+.035,z),q,sc.set(w,1,l));BLOB.setMatrixAt(n++,m)};
  if(!P.car)put(P.x,P.z,P.a,1.3,1.3);
  for(const e of civs)put(e.x+(e.ox||0),e.z+(e.oz||0),e.a||0,1.2,1.2);
  for(const e of dealers)put(e.x,e.z,0,1.2,1.2);for(const e of klanten)put(e.x,e.z,0,1.2,1.2);
  for(const e of cops)if(e.mode!=='dead')put(e.x+(e.ox||0),e.z+(e.oz||0),0,1.2,1.2);
  for(const c of cars)put(c.rx??c.x,c.rz??c.z,c.a,2.7,5.6);
  BLOB.count=n;BLOB.instanceMatrix.needsUpdate=true}
const _up=new THREE.Vector3(0,1,0);
function camBlock(px,pz,cx,cz,ch){for(let t=.1;t<=1.001;t+=.035){const x=px+(cx-px)*t,z=pz+(cz-pz)*t,y=1.8+(ch-1.8)*t;
  for(const [ox,oz] of [[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]]){const L=grid.get(Math.floor((x+ox)/GS)+','+Math.floor((z+oz)/GS));if(!L)continue;
    for(const p of L){const b=p.bb;if(x+ox<b[0]||x+ox>b[2]||z+oz<b[1]||z+oz>b[3])continue;if((p.h||2.5)+.4>y&&inPoly(x+ox,z+oz,p))return Math.max(0,t-.06)}}}return 1}
function camUpdate(dt,t){
  if(owCam(dt,t))return;
  camG+=(gy(P.x,P.z)-camG)*Math.min(1,dt*6);
  const car=P.car,head=car?(car.speed>3&&car.va!==undefined?car.va+(((car.a-car.va)%6.2832+9.4248)%6.2832-3.1416)*.35:car.a):P.a;let d=((head-camYaw)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
  let rate=car?(Math.abs(car.speed)>1?2.6:.6):(P.mv?3.2:.35);if(AIM.z>0)rate=0;if(P.in){rate=0;camYaw=-Math.PI/2}
  camYaw+=d*Math.min(1,rate*dt*owCamFollow(dt));
  const az=AIM.z,sz=AIM.sc,fx=Math.cos(camYaw),fz=Math.sin(camYaw),rx=-fz,rz=fx,sd=(.95*az)*(1-sz);
  const want=(car?16:P.in?6.2:9.2)*(1-az)+(3.3*(1-sz)+.05*sz)*az,h=((car?7.6:P.in?6.4:4.6)+owCamPitch())*(1-az)+(2.0-AIM.pitch*.9*(1-sz)-.38*sz)*az;
  const bt=camBlock(P.x,P.z,P.x-fx*want,P.z-fz*want,h),D=Math.max((car?8:P.in?6.5:4.4)*(1-az)+.05*az,want*bt-.4*(1-az));
  camD+=(D-camD)*Math.min(1,dt*(D<camD?16:2.2));
  const k=camD/want,y=h+(1-k)*2.5+camG;camH+=(y-camH)*Math.min(1,dt*8);
  const shk=camShake*(OWS.shake===0?0:1);cam.position.set(P.x-fx*camD+rx*sd+(Math.random()-.5)*shk*.5,camH+(Math.random()-.5)*shk*.4,P.z-fz*camD+rz*sd+(Math.random()-.5)*shk*.5);
  const lk=(car?6:P.in?2.6:3.2)*(1-az)+20*az,ly=((car?1.4:P.in?.9:1.3)+camG)*(1-az)+(camH+Math.tan(AIM.pitch)*20)*az;cam.lookAt(P.x+fx*lk+rx*sd,ly,P.z+fz*lk+rz*sd);
  if(WTEX){WTEX.offset.x=t*.012;WTEX.offset.y=t*.007}
  if(sky)sky.position.copy(cam.position);CUT.uP.value.set(P.x,1.6,P.z);CUT.uC.value.copy(cam.position);
}
var sky=null;
function makeSky(){const g=new THREE.SphereGeometry(320,24,12);sky=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  vertexShader:'varying vec3 vp;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  uniforms:{day:{value:0},dusk:{value:0},cloud:{value:0}},fragmentShader:'uniform float day,dusk,cloud;varying vec3 vp;void main(){float h=normalize(vp).y;vec3 top=vec3(.03,.02,.08),mid=vec3(.12,.07,.2),hor=vec3(.36,.18,.3);vec3 c=h>.25?mix(mid,top,clamp((h-.25)/.6,0.,1.)):mix(hor,mid,clamp(h/.25,0.,1.));vec3 dt=vec3(.22,.45,.85),dh=vec3(.72,.84,.95);vec3 d=mix(dh,dt,clamp(h/.6,0.,1.));vec3 kt=vec3(.35,.25,.45),kh=vec3(1.,.55,.3);vec3 k=mix(kh,kt,clamp(h/.45,0.,1.));c=mix(c,d,day);c=mix(c,k,dusk*(1.-day*.5));vec3 g=mix(vec3(.08,.08,.1),vec3(.62,.64,.68),day);c=mix(c,g,cloud);float s=step(.9975,fract(sin(dot(floor(normalize(vp)*180.),vec3(12.9898,78.233,37.719)))*43758.5453))*step(.15,h)*(1.-day)*(1.-cloud);gl_FragColor=vec4(c+s*.8,1.);}'}));
  sky.renderOrder=-1;scene.add(sky);
  const moon=new THREE.Mesh(new THREE.CircleGeometry(14,24),new THREE.MeshBasicMaterial({color:'#ffe9c8',fog:false}));moon.userData.moon=1;sky.add(moon);moon.position.set(-150,190,-180);moon.lookAt(0,0,0)}
// ================= verkeer: routes en parkeren
var NAV=null,SPOTS=[];
function navBuild(){const N=new Map();const node=(k,x,z)=>{let n=N.get(k);if(!n){n={k,x,z,e:[]};N.set(k,n)}return n};
  for(const r of CG.roads){const p=r.p;for(let i=0;i+3<p.length;i+=2){const a=node(p[i]+','+p[i+1],p[i]/10,p[i+1]/10),b=node(p[i+2]+','+p[i+3],p[i+2]/10,p[i+3]/10),L=Math.hypot(a.x-b.x,a.z-b.z);if(!L||!inside(a.x,a.z,22)||!inside(b.x,b.z,22))continue;a.e.push([b,L,r.w]);b.e.push([a,L,r.w])}}
  NAV=[...N.values()].filter(n=>n.e.length);
  for(const n of NAV)for(const [o,L,w] of n.e){if(n.k>o.k||L<13||!WIDE(w))continue;const ux=(o.x-n.x)/L,uz=(o.z-n.z)/L;
    for(let d=7;d<L-6;d+=8.5)for(const sd of [1,-1]){const off=SPOT(w),x=n.x+ux*d-uz*off*sd,z=n.z+uz*d+ux*off*sd;if(!inside(x,z,25)||onBr(x,z)||blocked(x,z,1.3))continue;
      SPOTS.push({x,z,a:sd>0?Math.atan2(uz,ux):Math.atan2(-uz,-ux),from:sd>0?n:o,to:sd>0?o:n,w,occ:null})}}}
function nearNode(x,z,a){let best=null,bd=1e9;for(const n of NAV){const dx=n.x-x,dz=n.z-z;if(Math.abs(dx)>60||Math.abs(dz)>60)continue;let d=Math.hypot(dx,dz);if(a!==undefined&&d>1&&(dx*Math.cos(a)+dz*Math.sin(a))<0)d+=25;if(d<bd){bd=d;best=n}}return best}
function astar(s,g){if(s===g)return [s];const G=new Map([[s,0]]),F=new Map(),open=[[Math.hypot(s.x-g.x,s.z-g.z),s]],seen=new Set();let it=0;
  while(open.length&&it++<6000){let bi=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[bi][0])bi=i;const [,n]=open.splice(bi,1)[0];if(n===g){const out=[n];let c=n;while(F.has(c)){c=F.get(c);out.unshift(c)}return out}
    if(seen.has(n))continue;seen.add(n);for(const [o,L] of n.e){const ng=G.get(n)+L;if(ng<(G.get(o)??1e9)){G.set(o,ng);F.set(o,n);open.push([ng+Math.hypot(o.x-g.x,o.z-g.z),o])}}}return null}
function lanePts(nodes){const pts=[];for(let i=0;i<nodes.length;i++){const n=nodes[i],a=nodes[Math.max(0,i-1)],b=nodes[Math.min(nodes.length-1,i+1)];let dx=b.x-a.x,dz=b.z-a.z;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
  const w=(n.e.find(e=>e[0]===b||e[0]===a)||[0,0,6])[2],ln=LANEO(w);pts.push([n.x-dz*ln,n.z+dx*ln])}return pts}
function carTrip(c){if(c.spot){c.spot.occ=null;c.spot=null}c.path=null;c.pi=0;c.state='drive';
  const st=nearNode(c.x,c.z,c.a);if(!st)return;let goal=null,spot=null;
  if(!c.police){const L=SPOTS.filter(s=>!s.occ&&Math.hypot(s.x-P.x,s.z-P.z)<=170&&Math.hypot(s.x-c.x,s.z-c.z)>=40);if(L.length){spot=pick(L);goal=spot.from}}
  if(!goal){const L=NAV.filter(n=>Math.hypot(n.x-P.x,n.z-P.z)<170&&Math.hypot(n.x-c.x,n.z-c.z)>50);if(L.length)goal=pick(L)}
  if(!goal)return;const route=astar(st,goal);if(!route)return;
  const pts=lanePts(route);
  if(spot){spot.occ=c;c.spot=spot;const ux=Math.cos(spot.a),uz=Math.sin(spot.a),ln=LANEO(spot.w);pts.push([spot.x-ux*5.5+uz*(SPOT(spot.w)-ln)*.5,spot.z-uz*5.5-ux*(SPOT(spot.w)-ln)*.5]);pts.push([spot.x,spot.z])}
  c.path=pts;c.pi=0;
}
function carPark(c,s,tm){c.x=c.rx=s.x;c.z=c.rz=s.z;c.a=s.a;s.occ=c;c.spot=s;c.state='parked';c.park=tm;c.speed=0;c.path=null}
function carDrive(c,dt,hold){
  if(c.state==='parked'){c.park-=dt;if(c.park<=0)carTrip(c);return}
  if(!c.path){carTrip(c);if(!c.path){c.state='parked';c.park=3}return}
  const last=c.path.length-1;let tg=c.path[c.pi],dx=tg[0]-c.x,dz=tg[1]-c.z,d=Math.hypot(dx,dz);
  for(let g=0;g<4;g++){let da0=Math.abs(((Math.atan2(dz,dx)-c.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);
    if(d<(c.pi===last?.7:2.4)||(c.pi<last&&da0>1.7&&d<7)){c.pi++;if(c.pi>last){if(c.spot){c.state='parked';c.park=rnd(18,50);c.speed=0;c.x=c.spot.x;c.z=c.spot.z;c.a=c.spot.a}else c.path=null;return}tg=c.path[c.pi];dx=tg[0]-c.x;dz=tg[1]-c.z;d=Math.hypot(dx,dz)}else break}
  const da=((Math.atan2(dz,dx)-c.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
  let vmax=c.vmax||(c.police?10:8.5);if(Math.abs(da)>.45)vmax=Math.min(vmax,4.2);if(Math.abs(da)>1.1)vmax=Math.min(vmax,2.2);
  if(c.spot&&c.pi>=last-1){vmax=Math.min(vmax,Math.max(1.4,(d+(c.pi<last?6:0))*.5))}
  if(c.pi<last){const n2=c.path[c.pi+1],a2=Math.atan2(n2[1]-tg[1],n2[0]-tg[0]),turn=Math.abs(((a2-Math.atan2(dz,dx))%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(turn>.6&&d<14)vmax=Math.min(vmax,3+d*.35)}
  if(hold)vmax=0;
  c.speed+=Math.max(-16*dt,Math.min(5*dt,vmax-c.speed));if(c.speed<.01)return;
  const rate=Math.max(.9,c.speed/3.2);c.a+=Math.sign(da)*Math.min(Math.abs(da),rate*dt);
  c.x+=Math.cos(c.a)*c.speed*dt;c.z+=Math.sin(c.a)*c.speed*dt;
  if(c.state==='parked'&&c.spot)c.a=c.spot.a;
}

// ================= opstarten
function makeTool(){
  const p=roadSpot(300,900,{x:M.markt[0]/10,z:M.markt[1]/10}),g=new THREE.Group();
  const gm=new THREE.MeshLambertMaterial({color:'#ffcf3f',emissive:'#7a5200'});
  const bar=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,1.3),gm),hook=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,6,12,Math.PI),gm);hook.position.z=.65;hook.rotation.y=Math.PI/2;g.add(bar,hook);
  g.position.set(p.x,1,p.z);scene.add(g);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,70,10,1,true),new THREE.MeshBasicMaterial({color:'#ffcf3f',transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.set(p.x,35,p.z);scene.add(beam);
  tool={x:p.x,z:p.z,g,beam};
}
function start(){
  P.x=M.markt[0]/10;P.z=M.markt[1]/10;if(blocked(P.x,P.z,.5)){const q=roadSpot(0,30,{x:P.x,z:P.z});P.x=q.x;P.z=q.z}
  cam.position.set(P.x,34,P.z+22);
  P.g=hero();silhouette(P.g);makeSky();camYaw=-Math.PI/2;postInit();postSize(LW(),LH());miniInit();
  ring=new THREE.Mesh(new THREE.RingGeometry(.7,.95,28).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#8ee05a',transparent:true,opacity:.8,depthWrite:false}));scene.add(ring);
  coinMesh=new THREE.InstancedMesh(new THREE.CylinderGeometry(.38,.38,.09,16),new THREE.MeshLambertMaterial({color:'#ffcf3f',emissive:'#8a5c00'}),300);coinMesh.frustumCulled=false;scene.add(coinMesh);
  for(let i=0;i<Math.round(200*NPCF);i++)spawnCoin();
  for(let i=0;i<7;i++)spawnDealer();for(let i=0;i<4;i++)spawnKlant();for(let i=0;i<Math.round(30*.85*NPCF);i++)spawnCiv();for(let i=0;i<Math.round(5*.85*NPCF);i++)spawnBike();for(let i=0;i<6;i++)spawnCop();
  for(let i=0;i<Math.round(11*NPCF);i++)spawnCar(false);for(let i=0;i<Math.round(12*NPCF);i++)spawnCar(true);
  for(let i=0;i<4;i++){const c=carMesh('#fff',true);const e={x:0,z:0,a:0,w:null,speed:0,driver:true,police:1,g:c};const q=roadSpot(60,200);e.x=q.x;e.z=q.z;cars.push(e)}
  for(const c of cars){if(c.police)continue;const s=freeSpot(c.driver?15:12,c.driver?260:220);if(!s){c.x=1e4;continue}carPark(c,s,c.driver?(Math.random()<.5?rnd(0,2):rnd(4,30)):1e9)}
  for(let i=cars.length-1;i>=0;i--)if(cars[i].x>=1e4){scene.remove(cars[i].g);cars.splice(i,1)}
  for(const c of civs){const q=roadSpot(10,105);c.x=q.x;c.z=q.z;placeOn(c,PG,true)}
  makeBirds();
  // coffeeshop en garage
  const mk=new THREE.Group();let sp=owFacadeSpot(()=>roadSpot(50,110));shop={x:sp.x,z:sp.z};
  const s1=sign('COFFEESHOP','#8ee05a','De Groene Wolk');owPlaceDoor(s1,sp,4.6);scene.add(s1);
  const door=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.6,.3),new THREE.MeshBasicMaterial({color:'#ff9be0'}));owPlaceDoor(door,sp,1.3);scene.add(door);
  sp=owFacadeSpot(()=>roadSpot(160,300));gar={x:sp.x,z:sp.z};
  const s2=sign('WAPENS','#ff4a5e','Garage van Driss');owPlaceDoor(s2,sp,4.6);scene.add(s2);
  const gd=new THREE.Mesh(new THREE.BoxGeometry(3.2,2.8,.3),MAT('#7a7a82'));owPlaceDoor(gd,sp,1.4);scene.add(gd);
  sp=owFacadeSpot(()=>roadSpot(90,200,{x:M.markt[0]/10,z:M.markt[1]/10}));keb={x:sp.x,z:sp.z};
  const s3=sign('KEBAB','#ffa53a','Al Medina');owPlaceDoor(s3,sp,4.6);scene.add(s3);
  const kd=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,.3),new THREE.MeshBasicMaterial({color:'#ffd08a'}));owPlaceDoor(kd,sp,1.3);scene.add(kd);
  const spit=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,1.4,10),MAT('#b0703a'));spit.position.set(keb.x+1.8,1.2,keb.z);scene.add(spit);
  const ag=new THREE.Shape();ag.moveTo(.8,0);ag.lineTo(-.4,-.55);ag.lineTo(-.15,0);ag.lineTo(-.4,.55);ag.closePath();
  WPA=new THREE.Mesh(new THREE.ShapeGeometry(ag).rotateX(-Math.PI/2).scale(1.5,1,1.5),new THREE.MeshBasicMaterial({color:'#ff3bd0',transparent:true,opacity:.95,depthTest:false}));WPA.renderOrder=3;WPA.visible=false;scene.add(WPA);
  WPB=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,80,12,1,true),new THREE.MeshBasicMaterial({color:'#ff3bd0',transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));WPB.visible=false;scene.add(WPB);
  arrows=['#8ee05a','#6fd3ff','#ff9be0','#ff4a5e','#ffa53a'].map(c=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(ag).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9}));m.renderOrder=1;scene.add(m);return m});
  if(!S.tool&&level()>=5)makeTool();
  makeTrail();
}
hud();sndUi();
fetch('geel3d_ow.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(async m=>{
  $('loadT').textContent='Personages laden…';await chLoad();
  $('loadT').textContent='Straten en gebouwen plaatsen…';
  try{await document.fonts.ready}catch(e){}
  await new Promise(r=>setTimeout(r,30));
  buildWorld(m);owRaster();start();owInit();ready=true;busy=true;$('load').style.display='none';
  owMenu();
  setInterval(()=>{if(ready&&!busy)save()},5000);
}).catch(e=>{console.error(e);$('loadT').textContent='De kaart kon niet laden. Herlaad de pagina.'});
/*@@OW@@*/
requestAnimationFrame(tick);
}
