// Animación "¡Nuevo payaso desbloqueado!" con redoble, "ding" y la frase de cada payaso.
// Se usa en Tareas y en Progreso. UNLOCK.check(xp) muestra los payasos que ella aún no ha visto aparecer.
(function(){
const XPL=[0,200,400,600,800,1000,1550,2100,2850,3600,4350,5100,5850,6600,8100,9600];
// [imagen, fase, nombre]  (fase: f1 = Fase 1, f2 = Fase 2, sb = Backrooms)
const LV=[['f1-azazel','f1','AZAZEL'],['f1-duffy','f1','DUFFY'],['f1-mini-mini','f1','MINI MINI'],['f1-dindon','f1','DIN DON'],['f1-luly','f1','LULY'],['f1-alfa','f1','ALFA'],
 ['f2-inferno','f2','INFERNO'],['f2-404','f2','404'],['sb-nino','sb','EL NIÑO'],['sb-m1','sb','¿?'],['sb-m2','sb','¿?'],['sb-guardian','sb','GUARDIÁN DEL BOSQUE'],['sb-conejo','sb','EL CONEJO'],['sb-exe','sb','MINI MINI.EXE'],
 ['f2-ultra','f2','MINI MINI.ULTRA'],['f2-prime','f2','ALFA PRIME']];
// Frases de cada payaso (las pasa Jacqui). Para agregar una: poner el archivo en sounds/ y su nombre aquí.
const SND={'f1-duffy':'sounds/f1-duffy.mp3?v=3','f1-mini-mini':'sounds/f1-mini-mini.mp3?v=3','f1-dindon':'sounds/f1-dindon.mp3?v=3','f1-luly':'sounds/f1-luly.mp3?v=3','f1-alfa':'sounds/f1-alfa.mp3?v=3','f2-inferno':'sounds/f2-inferno.mp3?v=3','f2-404':'sounds/f2-404.mp3?v=3','sb-exe':'sounds/sb-exe.mp3?v=3','f2-ultra':'sounds/f2-ultra.mp3?v=3','f2-prime':'sounds/f2-prime.mp3?v=3'};
const card=k=>'cards/'+k+'.webp';
const lvlOf=xp=>{let l=1;while(l<XPL.length&&xp>=XPL[l])l++;return l};
const data=l=>({lvl:l,img:LV[l-1][0],art:LV[l-1][1],name:LV[l-1][2]});
const SPK='<svg viewBox="0 0 10 10" width="26" height="26" shape-rendering="crispEdges"><path fill="#fff" d="M1 3h2l2-2h1v8H5L3 7H1z"/><path class="w" fill="#fff" d="M7 3h1v1H7zm1 1h1v2H8zM7 6h1v1H7z"/><path class="x" fill="#ff5a5a" d="M7 3h1v1h1v1H8v1h1v1H8V6H7V5h1V4H7z" style="display:none"/></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>
#unlock{position:fixed;inset:0;z-index:60;display:none;place-items:center;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle at 50% 48%,#0d1838 0,#03060f 70%);--tc:#ff4d4d}
#unlock.show{display:grid}
#unlock.f2{--tc:#8fd3f4}#unlock.sb{--tc:#f2c94c}
.ul-in{position:relative;display:flex;flex-direction:column;align-items:center;gap:2vh;width:100%;padding:16px}
.ul-rays{position:absolute;left:50%;top:50%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;opacity:0;pointer-events:none;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--tc) 30%,transparent) 0 9deg,transparent 9deg 22.5deg);-webkit-mask-image:radial-gradient(circle,#000 0,#000 12%,transparent 46%);mask-image:radial-gradient(circle,#000 0,#000 12%,transparent 46%)}
.rev .ul-rays{opacity:1;animation:ulspin 14s linear infinite,ulfade .6s}
@keyframes ulspin{to{transform:rotate(360deg)}}@keyframes ulfade{from{opacity:0}}
.ul-top{font:clamp(14px,4.4vw,26px)/1.4 'Press Start 2P',monospace;color:#fff;text-align:center;text-shadow:4px 4px 0 #000,0 0 18px var(--tc);opacity:0;margin:0}
.ul-top small{display:block;font-size:.5em;color:var(--tc);margin-top:8px}
.rev .ul-top{opacity:1;animation:uldrop .55s cubic-bezier(.2,1.6,.4,1)}
@keyframes uldrop{from{transform:translateY(-60px);opacity:0}}
.ul-card{position:relative;width:min(68vw,46vh,380px);image-rendering:pixelated}
.ul-card img{display:block;width:100%;filter:drop-shadow(6px 6px 0 #000c)}
.ul-wait .ul-card{animation:ulshake .9s steps(2) 1 forwards}
@keyframes ulshake{0%{transform:translate(0)}10%{transform:translate(-3px,1px)}20%{transform:translate(3px,-1px)}30%{transform:translate(-5px,2px)}40%{transform:translate(5px,-2px)}50%{transform:translate(-7px,1px) rotate(-1deg)}60%{transform:translate(7px,-1px) rotate(1deg)}70%{transform:translate(-9px,2px) rotate(-2deg)}80%{transform:translate(9px,-2px) rotate(2deg)}90%{transform:translate(-10px,0) rotate(-2deg) scale(1.03)}100%{transform:translate(0) scale(1.06)}}
.rev .ul-card{animation:ulpop .5s cubic-bezier(.2,1.7,.4,1),ulhop 1.3s .55s ease-in-out,ulbob 2.4s 1.9s ease-in-out infinite;transform-origin:50% 100%}
@keyframes ulpop{from{transform:scale(.3)}}
@keyframes ulhop{0%,100%{transform:none}12%{transform:scale(1.12,.86)}28%{transform:translateY(-14%) scale(.92,1.1) rotate(-6deg)}42%{transform:scale(1.1,.9)}56%{transform:translateY(-9%) scale(.95,1.06) rotate(6deg)}70%{transform:scale(1.06,.94)}82%{transform:rotate(-3deg)}92%{transform:rotate(2deg)}}
@keyframes ulbob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-3%) rotate(1.5deg)}}
.ul-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.rev .ul-flash{animation:ulflash .7s ease-out}
@keyframes ulflash{0%{opacity:1}100%{opacity:0}}
.ul-name{font:clamp(14px,4.6vw,28px)/1.3 'Press Start 2P',monospace;color:var(--tc);text-shadow:4px 4px 0 #000;text-align:center;opacity:0;margin:0}
.ul-name span{display:block;font:clamp(11px,2.8vw,15px) Silkscreen,sans-serif;color:#cfe0ff;margin-top:6px}
.rev .ul-name{opacity:1;animation:ulup .5s .35s both cubic-bezier(.2,1.6,.4,1)}
@keyframes ulup{from{transform:translateY(40px) scale(.6);opacity:0}}
.ul-tap{font:clamp(9px,2.4vw,12px) 'Press Start 2P',monospace;color:#9fb0d6;opacity:0;margin:1vh 0 0}
.done .ul-tap{opacity:1;animation:ulblink 1.1s steps(1) infinite}
@keyframes ulblink{50%{opacity:.15}}
.ul-px{position:absolute;left:50%;top:46%;width:10px;height:10px;background:var(--c);box-shadow:2px 2px 0 #000;opacity:0;pointer-events:none}
.rev .ul-px{animation:ulburst 1.4s var(--d) cubic-bezier(.1,.8,.3,1) both}
@keyframes ulburst{0%{opacity:1;transform:translate(-50%,-50%)}80%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(var(--r))}}
.ul-mute{position:absolute;top:14px;right:14px;z-index:3;width:52px;height:52px;display:grid;place-items:center;background:#0b1430;border:4px solid #000;box-shadow:inset 0 0 0 3px #3d8fc2;cursor:pointer}
.ul-mute.m .w{display:none}.ul-mute.m .x{display:inline!important}

.ul-use{display:none;width:auto;margin-bottom:0;font:11px 'Press Start 2P',monospace;padding:14px 18px;min-height:48px;border:4px solid #000;background:#1d5a17;color:#fff;box-shadow:inset 0 0 0 3px #57d94a,5px 5px 0 #0008;cursor:pointer;margin-top:1vh}
#unlock.bgs .ul-use{display:inline-block}
#unlock.bgs .ul-card{width:min(58vw,44vh,320px);border:6px solid #000;box-shadow:0 0 0 4px var(--tc),0 0 40px var(--tc);background:#000}
#unlock.bgs .ul-card img{filter:none;aspect-ratio:3/4;object-fit:cover}
#unlock.bgs{--tc:#ffd23f}
#loss{position:fixed;inset:0;z-index:61;display:none;overflow:hidden;cursor:pointer;background:#120000eb;-webkit-tap-highlight-color:transparent}
#loss.show{display:block}
@keyframes lsshake{0%,100%{transform:none}20%{transform:translate(-14px,6px)}40%{transform:translate(12px,-8px)}60%{transform:translate(-8px,4px)}80%{transform:translate(6px,-3px)}}
#loss svg.crk{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#loss .crk path{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:square;filter:drop-shadow(2px 2px 0 #000);stroke-dasharray:var(--l);stroke-dashoffset:var(--l);animation:lsdraw .35s var(--d) forwards}
@keyframes lsdraw{to{stroke-dashoffset:0}}
#loss .ls-flash{position:absolute;inset:0;background:#fff;opacity:0;animation:ulflash .4s ease-out}
#loss .ls-guy{position:absolute;left:50%;bottom:3vh;width:0;height:min(52vh,470px);will-change:transform}
#loss .ls-guy img{position:absolute;bottom:0;left:0;height:100%;width:auto;transform:translateX(-50%);image-rendering:pixelated;filter:drop-shadow(8px 8px 0 #000c)}
#loss .ls-flash{animation:none}#loss .ls-flash.go{animation:ulflash .35s ease-out}
#loss.hit{animation:lsshake .45s steps(2) 1}#loss.hit2{animation:lsshake2 .6s steps(2) 1}
@keyframes lsshake2{0%,100%{transform:none}15%{transform:translate(-22px,10px)}30%{transform:translate(18px,-12px)}45%{transform:translate(-14px,8px)}60%{transform:translate(10px,-6px)}80%{transform:translate(-5px,3px)}}
#loss .ls-txt,#loss .ls-tap{visibility:hidden}#loss.txt .ls-txt,#loss.txt .ls-tap{visibility:visible}
#loss .shard{position:absolute;width:14px;height:14px;background:#dfefff;border:2px solid #000;animation:lsshard .9s ease-in forwards}
@keyframes lsshard{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
#loss .ls-txt{position:absolute;left:50%;transform:translateX(-50%);top:7vh;width:min(92vw,560px);text-align:center;padding:16px 18px;background:#000d;border:4px solid #000;box-shadow:inset 0 0 0 3px #ff4d4d;z-index:2}
#loss .ls-txt b{display:block;font:clamp(16px,5vw,30px)/1.3 'Press Start 2P',monospace;color:#ff4d4d;text-shadow:4px 4px 0 #000;animation:uldrop .5s .3s both cubic-bezier(.2,1.6,.4,1)}
#loss .ls-txt span{display:block;margin-top:12px;font:clamp(13px,3.4vw,18px)/1.4 Silkscreen,sans-serif;color:#fff;text-shadow:2px 2px 0 #000;animation:ulfade .5s .6s both}
#loss .ls-tap{position:absolute;left:0;right:0;bottom:2vh;z-index:2;text-shadow:2px 2px 0 #000;text-align:center;font:clamp(9px,2.4vw,12px) 'Press Start 2P',monospace;color:#ffb4a8;animation:ulblink 1.1s 1.2s steps(1) infinite;opacity:.9}
@media (prefers-reduced-motion:reduce){.ul-top,.ul-name,.ul-tap{opacity:1!important}.rev .ul-rays{opacity:1}}
</style>`);
const ul=document.createElement('div');ul.id='unlock';ul.setAttribute('role','dialog');ul.setAttribute('aria-modal','true');ul.setAttribute('aria-live','assertive');ul.setAttribute('aria-label','Nuevo payaso desbloqueado');
ul.innerHTML=`<div class="ul-rays"></div><button class="ul-mute" type="button" aria-label="Silenciar">${SPK}</button><div class="ul-in"><p class="ul-top">¡NUEVO PAYASO!<small>DESBLOQUEADO</small></p><div class="ul-card"><img alt=""></div><p class="ul-name"></p><button class="ul-use" type="button">Usar este fondo</button><p class="ul-tap">Toca para continuar</p></div><div class="ul-fx"></div><div class="ul-flash"></div>`;
const mount=()=>document.body.append(ul);document.body?mount():addEventListener('DOMContentLoaded',mount);
const img=ul.querySelector('.ul-card img'),nm=ul.querySelector('.ul-name'),fx=ul.querySelector('.ul-fx'),mb=ul.querySelector('.ul-mute');
const top=ul.querySelector('.ul-top'),use=ul.querySelector('.ul-use');
// ----- sonidos
let muted=false;try{muted=localStorage.getItem('ul-muted')==='1'}catch(e){}
const setMb=()=>{mb.classList.toggle('m',muted);mb.setAttribute('aria-label',muted?'Activar sonido':'Silenciar')};setMb();
let actx=null,phrase=null;
const ac=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.state==='suspended'&&actx.resume()}catch(e){}return actx};
function stopAll(){if(phrase){phrase.pause();phrase=null}}
function sfxRoll(){const c=ac();if(!c||muted)return;const t0=c.currentTime; // redoble 8 bits
 for(let i=0;i<14;i++){const t=t0+i*0.065,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=90+i*9;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.06+i*0.006,t+0.005);g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+0.06)}}
function sfxDing(){const c=ac();if(!c||muted)return;const t0=c.currentTime; // "¡ding!"
 [523.25,659.25,783.99,1046.5].forEach((f,i)=>{const t=t0+i*0.07,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.07,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+(i===3?0.7:0.18));
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+0.75)})}
function say(k,force){stopAll();if((muted&&!force)||!SND[k])return;phrase=new Audio(SND[k]);phrase.play().catch(()=>{})}
mb.addEventListener('click',e=>{e.stopPropagation();muted=!muted;try{localStorage.setItem('ul-muted',muted?'1':'0')}catch(_){}setMb();
 if(muted)stopAll();else if(st>=2&&curD)say(curD.img)});

// ----- pérdida de monedas: un personaje rompe la pantalla
const BETA={quieto:'beta/quieto.webp',camina:'beta/camina2.webp',golpe:'beta/golpe.webp'};
Object.values(BETA).forEach(s=>{const i=new Image();i.src=s});
const FIST=[.77,.33]; // dónde está el puño en beta/golpe.webp (proporción del ancho y alto)
const ls=document.createElement('div');ls.id='loss';ls.setAttribute('role','dialog');ls.setAttribute('aria-modal','true');ls.setAttribute('aria-label','Perdiste monedas');
const mountL=()=>document.body.append(ls);document.body?mountL():addEventListener('DOMContentLoaded',mountL);
function crackSVG(cx,cy,big){const W=innerWidth,H=innerHeight;let p='';const N=big?13:8,K=big?8:5,S=big?1:.6;
 for(let i=0;i<N;i++){let a=i/N*6.283+Math.random()*.4,x=cx,y=cy,d=`M${x|0} ${y|0}`,len=0;
  for(let k=0;k<K;k++){const s=(40+Math.random()*90)*S;a+=(Math.random()-.5)*.6;x+=Math.cos(a)*s;y+=Math.sin(a)*s;len+=s;d+=` L${x|0} ${y|0}`}
  p+=`<path d="${d}" style="--l:${len|0};--d:${(Math.random()*.12).toFixed(2)}s"/>`}
 for(let r=1;r<=(big?3:2);r++){let d='',len=0;const R=(26*r+Math.random()*14)*S;for(let k=0;k<=9;k++){const a=k/9*6.283,x=cx+Math.cos(a)*R*(0.8+Math.random()*.4),y=cy+Math.sin(a)*R*(0.8+Math.random()*.4);d+=(k?' L':'M')+(x|0)+' '+(y|0);len+=R*.7}
  p+=`<path d="${d}" style="--l:${len|0};--d:${(.08+r*.05).toFixed(2)}s"/>`}
 return `<svg class="crk" viewBox="0 0 ${W} ${H}">${p}</svg>`}
function sfxCrash(v){const c=ac();if(!c||muted)return;v=v||1;const t0=c.currentTime,len=0.6,buf=c.createBuffer(1,c.sampleRate*len,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.5);
 const n=c.createBufferSource();n.buffer=buf;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=1800;const g=c.createGain();g.gain.value=.35*v;n.connect(f).connect(g).connect(c.destination);n.start(t0);
 const o=c.createOscillator(),og=c.createGain();o.type='square';o.frequency.setValueAtTime(220,t0+.02);o.frequency.exponentialRampToValueAtTime(55,t0+.6);og.gain.setValueAtTime(.1*v,t0+.02);og.gain.exponentialRampToValueAtTime(.0001,t0+.65);o.connect(og).connect(c.destination);o.start(t0+.02);o.stop(t0+.7)}
function sfxStep(){const c=ac();if(!c||muted)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.15)}
let lsDone=null,lsT=[],lsWalk=0,lsPhase=0,lsTxt=null;
const lw=(fn,ms)=>lsT.push(setTimeout(fn,ms));
function lsClear(){lsT.forEach(clearTimeout);lsT=[];clearInterval(lsWalk)}
function loss(total,n,cb,sub){lsDone=cb;lsClear();lsPhase=1;
 ls.innerHTML=`<div class="ls-flash"></div><div class="ls-guy"><img alt=""></div><div class="ls-txt"><b></b><span></span></div><div class="ls-tap">Toca para continuar</div>`;
 ls.querySelector('.ls-txt b').textContent=`¡Perdiste ${total} monedas!`;
 ls.querySelector('.ls-txt span').textContent=sub||(n===1?'No hiciste 1 misión.':`No hiciste ${n} misiones.`);
 const guy=ls.querySelector('.ls-guy'),im=guy.querySelector('img'),fl=ls.querySelector('.ls-flash');
 const frame=k=>{im.src=BETA[k]};
 const T=(tr,tf,o)=>{guy.style.transition=tr;if(o)guy.style.transformOrigin=o;guy.style.transform=tf};
 const showTxt=()=>{ls.classList.add('txt');lsPhase=2};
 lsTxt=()=>{lsClear();im.style.transform='';frame('quieto');T('none','none','50% 100%');if(!ls.querySelector('.crk'))ls.insertAdjacentHTML('beforeend',crackSVG(innerWidth/2,innerHeight*.4,true));showTxt()};
 ls.className='show';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){lsTxt();sfxCrash();return}
 // 1) entra caminando desde la izquierda
 frame('camina');T('none',`translateX(-${innerWidth*.75}px) scale(.85)`,'50% 100%');
 requestAnimationFrame(()=>requestAnimationFrame(()=>T('transform 1.9s linear','translateX(0) scale(1)')));
 let st=0;lsWalk=setInterval(()=>{st^=1;im.style.transform=`translateX(-50%) translateY(${st?-8:0}px)`;sfxStep()},230);
 // 2) se detiene y mira
 lw(()=>{clearInterval(lsWalk);im.style.transform='';frame('quieto')},1950);
 // 3) golpes a la pantalla
 const punch=(big,at)=>{
  lw(()=>{frame('golpe');T('none','none',`${(FIST[0]*100)|0}% ${(FIST[1]*100)|0}%`)},at);
  lw(()=>{const r=im.getBoundingClientRect(),fx=r.left+r.width*FIST[0],fy=r.top+r.height*FIST[1],o=`${(fx-guy.getBoundingClientRect().left)|0}px ${(fy-guy.getBoundingClientRect().top)|0}px`;
   T('transform .13s cubic-bezier(.5,0,1,1)',`scale(${big?2.7:1.9})`,o);
   lw(()=>{ls.insertAdjacentHTML('beforeend',crackSVG(fx,fy,big));fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');
    ls.classList.remove('hit','hit2');void ls.offsetWidth;ls.classList.add(big?'hit2':'hit');sfxCrash(big?1.3:.8);
    if(big){let s='';for(let i=0;i<14;i++){const a=Math.random()*6.283,d=120+Math.random()*220;s+=`<i class="shard" style="left:${fx|0}px;top:${fy|0}px;--x:${Math.cos(a)*d|0}px;--y:${(Math.sin(a)*d+160)|0}px;--r:${(Math.random()*720-360)|0}deg"></i>`}ls.insertAdjacentHTML('beforeend',s)}
   },130)},at+60);
  lw(()=>{T('transform .3s ease-out','none');},at+520);
  lw(()=>frame('quieto'),at+800)};
 punch(false,2500);punch(true,3500);
 lw(showTxt,4500)}
ls.addEventListener('click',()=>{if(lsPhase===1){lsTxt&&lsTxt();return}
 lsClear();lsPhase=0;ls.className='';const f=lsDone;lsDone=null;f&&f()});
// ----- animación
const COLS=['#ff4d4d','#ffd34d','#5fbf4a','#8fd3f4','#ff8ad8','#ffffff'];
let q=[],st=0,tm=[],curD=null,onEnd=null;
function confetti(){let h='';for(let i=0;i<36;i++){const a=Math.random()*6.283,r=28+Math.random()*30;h+=`<i class="ul-px" style="--c:${COLS[i%COLS.length]};--x:${Math.cos(a)*r}vmin;--y:${Math.sin(a)*r}vmin;--r:${Math.random()*540-270}deg;--d:${Math.random()*.15}s"></i>`}fx.innerHTML=h}
function showBg(d){tm.forEach(clearTimeout);tm=[];curD=d;const b=(window.CORE&&window.CORE.BGS||[])[d.i];if(!b){next();return}
 top.innerHTML='¡NUEVO FONDO!<small>DESBLOQUEADO</small>';img.src=b.img;img.alt=b.n;nm.innerHTML='';nm.append(b.n);const s=document.createElement('span');s.textContent='Con '+d.from;nm.append(s);
 ul.className='show rev bgs';st=2;confetti();sfxDing();tm.push(setTimeout(()=>{ul.classList.add('done');st=3},1400))}
function show(d){if(d.type==='bg'){showBg(d);return}top.innerHTML='¡NUEVO PAYASO!<small>DESBLOQUEADO</small>';tm.forEach(clearTimeout);tm=[];ul.className='show ul-wait '+d.art;st=1;curD=d;
 img.src=card(d.art+'-base');img.alt='Payaso bloqueado';nm.innerHTML='';nm.append(d.name);const s=document.createElement('span');s.textContent='Nivel '+d.lvl;nm.append(s);
 let h='';for(let i=0;i<36;i++){const a=Math.random()*6.283,r=28+Math.random()*30;h+=`<i class="ul-px" style="--c:${COLS[i%COLS.length]};--x:${Math.cos(a)*r}vmin;--y:${Math.sin(a)*r}vmin;--r:${Math.random()*540-270}deg;--d:${Math.random()*.15}s"></i>`}
 fx.innerHTML=h;sfxRoll();tm.push(setTimeout(()=>reveal(d),950))}
function reveal(d){tm.forEach(clearTimeout);tm=[];img.src=card(d.img);img.alt=d.name;ul.className='show rev '+d.art;st=2;
 sfxDing();tm.push(setTimeout(()=>say(d.img),450));tm.push(setTimeout(()=>{ul.classList.add('done');st=3},1900))}
function next(){const d=q.shift();stopAll();if(d)show(d);else{ul.className='';st=0;onEnd&&onEnd()}}
use.addEventListener('click',e=>{e.stopPropagation();if(curD&&curD.type==='bg'&&window.UNLOCK.onUseBg){window.UNLOCK.onUseBg(curD.i);use.textContent='¡Listo!';setTimeout(()=>{use.textContent='Usar este fondo';next()},600)}});
ul.addEventListener('click',()=>{if(st===1)reveal(curD);else if(st===2){ul.classList.add('done');st=3}else if(st===3)next()});
document.addEventListener('keydown',e=>{if(st&&(e.key==='Enter'||e.key===' '||e.key==='Escape')){e.preventDefault();ul.click()}});
LV.forEach(l=>{const i=new Image();i.src=card(l[0])});['f1','f2','sb'].forEach(a=>{const i=new Image();i.src=card(a+'-base')});
// ----- lluvia de Frisks: cuando cumple su meta del día. Nivel 1 a 4 según la meta (crece y se queda en 4).
const frk=document.createElement('div');frk.id='frk';frk.setAttribute('role','dialog');frk.setAttribute('aria-modal','true');frk.setAttribute('aria-label','Lluvia de Frisks');
const frStyle=document.createElement('style');frStyle.textContent=`
#frk{position:fixed;inset:0;z-index:88;display:none;overflow:hidden;background:#050a28a6;-webkit-tap-highlight-color:transparent}
#frk.on{display:block}
#frk .ft{position:absolute;left:50%;top:5vh;width:min(86vw,560px);transform:translateX(-50%);filter:drop-shadow(4px 4px 0 #0008);animation:frt .9s cubic-bezier(.2,1.6,.4,1) both;z-index:3}
@keyframes frt{from{transform:translate(-50%,-60vh) scale(.6)}to{transform:translate(-50%,0) scale(1)}}
#frk .fd{position:absolute;top:-16vh;width:var(--s);height:auto;image-rendering:pixelated;filter:drop-shadow(3px 3px 0 #0006);animation:frf var(--t) linear var(--d) both;z-index:2}
@keyframes frf{from{transform:translateY(0) rotate(var(--r0))}to{transform:translateY(125vh) rotate(var(--r1))}}
#frk .fm{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;image-rendering:pixelated;transform:translateY(100%);transition:transform 3.2s cubic-bezier(.2,.8,.3,1) .5s;z-index:2}
#frk.grow .fm{transform:translateY(0)}
#frk .fx{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.6);opacity:0;width:min(88vw,460px);text-align:center;background:#000d;border:4px solid #000;box-shadow:inset 0 0 0 3px #ffd23f,6px 6px 0 #000;padding:16px;color:#fff;z-index:4;transition:transform .4s cubic-bezier(.2,1.6,.4,1),opacity .3s}
#frk.txt .fx{opacity:1;transform:translate(-50%,-50%) scale(1)}
#frk .fx b{display:block;font:13px/1.6 'Press Start 2P',monospace;color:#ffd23f;margin-bottom:6px}
#frk .fx span{font-size:17px}#frk .fx small{display:block;margin-top:12px;font-size:13px;color:#cfd8ff}
@media (prefers-reduced-motion:reduce){#frk .ft{animation:none}#frk .fd{display:none}#frk .fm{transition:none}}`;
document.head.append(frStyle);
const mountF=()=>document.body.append(frk);document.body?mountF():addEventListener('DOMContentLoaded',mountF);
['titulo','monton2','monton3','monton4',...Array.from({length:10},(_,i)=>'d'+(i+1))].forEach(n=>{const i=new Image();i.src='frisks/'+n+'.webp'});
let frDone=null,frT=[],frPh=0;
function frPop(at,f){const c=ac();if(!c||muted)return;const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2.2,t+.07);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+.1);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.11)}
function frisks(level,cb,bonus){level=Math.max(1,Math.min(4,level||1));frDone=cb;frT.forEach(clearTimeout);frT=[];frPh=1;
 const N=[0,16,28,42,64][level],rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let h=`<img class="ft" src="frisks/titulo.webp" alt="Lluvia de Frisks">`;
 for(let i=0;i<N;i++){const s=(Math.random()*5+7).toFixed(1),t=(Math.random()*1.2+1.8).toFixed(2),d=(Math.random()*(2.4+level*.4)).toFixed(2),r0=(Math.random()*360|0),r1=r0+(Math.random()>.5?1:-1)*(180+Math.random()*360|0);
  h+=`<img class="fd" src="frisks/d${1+Math.floor(Math.random()*10)}.webp" alt="" style="left:${(Math.random()*96-4).toFixed(1)}vw;--s:min(${s}vw,${s*1.4}vh);--t:${t}s;--d:${d}s;--r0:${r0}deg;--r1:${r1}deg">`}
 if(level>=2)h+=`<img class="fm" src="frisks/monton${level}.webp" alt="">`;
 h+=`<div class="fx"><b>¡Cumpliste tu meta de hoy!</b><span>${bonus?`+${bonus} monedas de premio`:'¡Sigue así!'}</span><small>Toca para continuar</small></div>`;
 frk.innerHTML=h;frk.className='on';requestAnimationFrame(()=>requestAnimationFrame(()=>frk.classList.add('grow')));
 if(!rm)for(let i=0;i<Math.min(14,N/3);i++)frPop(.4+i*(2.6/14)+Math.random()*.1,500+Math.random()*500);
 const end=()=>{frk.classList.add('txt','grow');frPh=2};
 if(rm)end();else frT.push(setTimeout(end,3800+level*300))}
frk.addEventListener('click',()=>{if(frPh===1){frT.forEach(clearTimeout);frk.querySelectorAll('.fd').forEach(e=>e.remove());frk.classList.add('txt','grow');frPh=2;return}
 frPh=0;frk.className='';frk.innerHTML='';const f=frDone;frDone=null;f&&f()});
window.UNLOCK={frisks,
 levels:LV,SND,
 queue(levels){levels.forEach(l=>{const d=data(l);q.push(d);const C=window.CORE,B=C&&C.BGS||[],bi=C?C.BG_LVL.indexOf(l):-1;if(l>=2&&bi>=0&&B[bi])q.push({type:'bg',i:bi,from:d.name})});if(!st)next()},
 onUseBg:null,
 queueBg(i){const l=window.CORE?window.CORE.BG_LVL[i]:i+1;q.push({type:'bg',i,from:(LV[l-1]||LV[0])[2]});if(!st)next()},
 say:k=>say(k,true),stop:stopAll,loss,
 // revisa si hay payasos nuevos que ella aún no vio y los muestra uno por uno (solo con los datos ya cargados)
 check(xp){const C=window.CORE;if(!C||!C.isReady())return;const l=lvlOf(xp??C.load().xp),seen=C.seen();
  if(seen==null){C.setSeen(l);return}
  if(l>seen){const list=[];for(let i=seen+1;i<=Math.min(l,LV.length);i++)list.push(i);C.setSeen(l);this.queue(list)}
  else if(l<seen)C.setSeen(l)}
};
})();
