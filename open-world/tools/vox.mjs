// Haalt alle vaste NPC-zinnen uit game.js en maakt er Piper-stemmen van (mp3) in open-world/vox/
import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
import * as acorn from 'acorn';import * as walk from 'acorn-walk';
const [,,GAME,OUT,TTS]=process.argv;
const src=fs.readFileSync(GAME,'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest'});
const str=n=>n&&(n.type==='Literal'&&typeof n.value==='string'?n.value:n.type==='TemplateLiteral'&&n.expressions.length===0?n.quasis[0].value.cooked:null);
const lines=new Map();const add=(who,t)=>{if(!t||t.length<3||!/[a-zA-Z]/.test(t))return;if(!lines.has(t))lines.set(t,who)};
const NOTWHO=w=>!w||/^[A-Z0-9 '!]+$/.test(w)&&w.length>3||/[?,.!:]/.test(w)||/_/.test(w)||w.startsWith('📱');
walk.full(ast,n=>{
  if(n.type==='ArrayExpression'&&n.elements.length===2){const w=str(n.elements[0]),t=str(n.elements[1]);if(w!=null&&t!=null&&!NOTWHO(w)&&w.length<=26&&/^[A-ZÀ-Ý]/.test(w))add(w,t)}
  if(n.type==='ObjectExpression'){const P={};for(const p of n.properties)if(p.key)P[p.key.name||p.key.value]=p.value;
    if(P.hi&&P.hi.type==='ArrayExpression'){const who=str(P.npc)||str(P.n)||'*dealer';for(const e of P.hi.elements)add(who,str(e));if(P.bye)add(who,str(P.bye))}}
  if(n.type==='VariableDeclarator'&&n.id.name==='ADS'&&n.init.type==='ArrayExpression')for(const e of n.init.elements)add('Omroeper',str(e));
});
// stemmen
const FEM=new Set(['Moeke','Hilde Claes','Josée','Mariette','Tante Rita','Sofie','Lotte','Fatima','Nadia','Imane','Jana','Jolien','Mistwijf','Fietster']);
const VO={};const vm=src.match(/const VOICES=(\{[^;]*\});/);if(vm)Object.assign(VO,Function('return '+vm[1])());
const hash=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)};
const hn=s=>{let h=7;for(const c of s)h=(h*31+c.codePointAt(0))>>>0;return h};
const FV=['nathalie-x-low','mls_5809-low','mls_7432-low'];
function voice(who,t){const k=who==='*dealer'?t:who,h=hn(k),v=VO[who];
  const fem=v?!!v.fem:FEM.has(who)||(who==='*dealer'?false:false);
  let r=v?v.r:.92+(h%9)*.025,p=v?v.p:(fem?1.05:.8)+(h>>4)%7*.04;
  if(who==='Robke'){r=1.02;p=.92}
  if(who==='Omroeper'){r=1.15;p=.9}
  const model=fem?FV[(v?v.vi:h)%3]:'rdh-medium';
  // toonhoogte: man = rdh verschoven; vrouw lichter verschoven
  const pf=Math.min(1.2,Math.max(.78,fem?Math.pow(p/1.1,.5):Math.pow(p/.85,.45)));
  return {model,len:Math.min(1.35,Math.max(.75,1/r)),pf,fx:who==='Spook'||who==='Stem uit de Nete'?'ghost':who==='Omroeper'?'radio':''}}
const clean=t=>t.replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').replace(/[“”"«»]/g,'').replace(/\.\.\./g,', ').replace(/\s+/g,' ').trim();
fs.mkdirSync(OUT,{recursive:true});
const PB=path.join(TTS,'piper_linux_x86_64/piper/piper'),tmp=path.join(OUT,'..','_tmp.wav');
const man={};let n=0,skip=0;
for(const [t,who] of lines){const id=hash(t),f=path.join(OUT,id+'.mp3');man[id]=1;if(fs.existsSync(f)){skip++;continue}
  const v=voice(who,t),m=path.join(TTS,'voice-nl-'+v.model,'nl-'+v.model+'.onnx'),sr=v.model==='rdh-medium'?22050:16000;
  execFileSync(PB,['-m',m,'-f',tmp,'-q','--length_scale',String(v.len),'--sentence_silence','0.15'],{input:clean(t)});
  let af=`asetrate=${Math.round(sr*v.pf)},aresample=22050,atempo=${(1/v.pf).toFixed(3)},silenceremove=start_periods=1:start_threshold=-45dB`;
  if(v.fx==='ghost')af+=',aecho=0.8:0.7:90|160:0.4|0.25';if(v.fx==='radio')af+=',highpass=f=300,lowpass=f=3400';
  af+=',loudnorm=I=-17:TP=-1.5:LRA=11';
  execFileSync('ffmpeg',['-y','-loglevel','error','-i',tmp,'-af',af,'-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','32k',f]);n++;
  if(n%25===0)console.log(n,'gemaakt');}
for(const f of fs.readdirSync(OUT))if(f.endsWith('.mp3')&&!man[f.slice(0,-4)])fs.unlinkSync(path.join(OUT,f));
try{fs.unlinkSync(tmp)}catch(e){}
fs.writeFileSync(path.join(OUT,'index.json'),JSON.stringify(Object.keys(man)));
console.log('klaar:',lines.size,'zinnen,',n,'nieuw,',skip,'bestonden al');
const by={};for(const w of lines.values())by[w]=(by[w]||0)+1;console.log(Object.entries(by).map(x=>x.join(':')).join('  '));
