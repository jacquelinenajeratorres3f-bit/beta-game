// Núcleo de datos compartido entre la pantalla de la niña (tablet) y el panel de administración (tu celular).
// Los datos viven en la base de datos del artifact, en dos documentos:
//   app/admin -> lo que solo cambias tú: tareas, premios, ajustes, monedas, XP, aprobaciones, historial, mensaje para ella
//   app/kid   -> lo que solo cambia ella: tareas marcadas, fondo elegido, pedidos, mensajes para ti, payasos ya vistos
// Así nunca se pisan los cambios de los dos dispositivos. Cada uno guarda una copia en el navegador para abrir rápido.
(function(){
const KEY='payasos-demo';
const VAL={f:5,m:10,d:20};               // monedas y XP por dificultad
const PEN={f:2,m:5,d:10};                // penalización por tarea no hecha
const DIF={f:'Fácil',m:'Media',d:'Difícil'};
const BLK={m:'Mañana',t:'Tarde',n:'Noche'};
const DAYS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
// XP acumulada para cada nivel. Pensado para terminar a Alfa Prime hacia finales de marzo (unas 110 XP al día).
const XPL=[0,200,400,600,800,1000,1550,2100,2850,3600,4350,5100,5850,6600,8100,9600];
const NAMES=['AZAZEL','DUFFY','MINI MINI','DIN DON','LULY','ALFA','INFERNO','404','EL NIÑO','¿?','¿?','GUARDIÁN DEL BOSQUE','EL CONEJO','MINI MINI.EXE','MINI MINI.ULTRA','ALFA PRIME'];
const PHASE_END={6:'Fase 1',14:'Subfase Backrooms',16:'Fase 2'}; // +50 monedas al llegar a estos niveles
const IC={
 cama:'<path fill="#e85d75" d="M0 3h3v2H0z"/><path fill="#f2f2f2" d="M0 2h2v1H0z"/><path fill="#6fa8ff" d="M2 4h6v2H2z"/><path fill="#8a5a2b" d="M0 6h8v1H0zM0 7h1v1H0zm7 0h1v1H7z"/>',
 dientes:'<path fill="#6fd3ff" d="M3 3h1v5H3z"/><path fill="#fff" d="M2 0h3v3H2z"/><path fill="#9be7ff" d="M2 1h1v1H2zm2 0h1v1H4z"/>',
 plato:'<path fill="#dfe6f0" d="M1 2h6v1h1v3H7v1H1V6H0V3h1z"/><path fill="#9fb2c8" d="M2 3h4v3H2z"/><path fill="#f2c14e" d="M3 4h2v1H3z"/>',
 ropa:'<path fill="#ff8fb1" d="M2 0h4v1h2v3H6v4H2V4H0V1h2z"/><path fill="#c9557a" d="M3 1h2v1H3z"/>',
 planta:'<path fill="#57d94a" d="M3 0h2v1h1v2H5v1H3V3H2V1h1z"/><path fill="#2f8f2a" d="M4 3h1v2H4z"/><path fill="#b0623a" d="M2 5h4v3H2z"/>',
 basura:'<path fill="#9aa5b8" d="M1 1h6v1H1z"/><path fill="#6c7891" d="M3 0h2v1H3zM2 2h4v6H2z"/><path fill="#9aa5b8" d="M3 3h1v4H3z"/>',
 libro:'<path fill="#5f8fe8" d="M1 0h6v8H1z"/><path fill="#fff" d="M2 1h1v6H2z"/><path fill="#ffd23f" d="M4 2h2v1H4z"/>',
 perro:'<path fill="#c98a4b" d="M1 2h2v1h3V2h1v3H6v2H5V5H3v2H2V5H1z"/><path fill="#7a4e22" d="M1 1h1v2H1zm5 0h1v2H6z"/><path fill="#000" d="M3 3h1v1H3z"/>',
 ducha:'<path fill="#9aa5b8" d="M1 0h4v1h1v1H5V1H2v7H1z"/><path fill="#6fd3ff" d="M4 3h1v1H4zm2 0h1v1H6zM5 5h1v1H5zm2 0h1v1H7zM4 7h1v1H4z"/>',
 escoba:'<path fill="#b0623a" d="M5 0h1v4H5z"/><path fill="#ffd23f" d="M3 4h5v1H3zM2 5h6v3H2z"/><path fill="#c99700" d="M3 6h1v2H3zm2 0h1v2H5z"/>',
 mochila:'<path fill="#e85d75" d="M2 1h4v1h1v6H1V2h1z"/><path fill="#7a1f33" d="M3 0h2v1H3zM2 4h4v2H2z"/>',
 juguete:'<path fill="#ffd23f" d="M0 4h4v4H0z"/><path fill="#5f8fe8" d="M4 1h4v4H4z"/><path fill="#57d94a" d="M3 0h2v2H3z"/>',
 tablet:'<path fill="#2b2f3a" d="M1 0h6v8H1z"/><path fill="#6fd3ff" d="M2 1h4v5H2z"/><path fill="#fff" d="M3 7h2v1H3z"/>',
 helado:'<path fill="#ff8fb1" d="M2 0h4v1h1v2H1V1h1z"/><path fill="#fff3a6" d="M3 1h1v1H3z"/><path fill="#d9a35b" d="M2 3h4v1H5v2H4v2H3V5H2z"/>',
 pelicula:'<path fill="#2b2f3a" d="M0 1h8v6H0z"/><path fill="#fff" d="M1 2h1v1H1zm0 2h1v1H1zm5-2h1v1H6zm0 2h1v1H6z"/><path fill="#ffd23f" d="M3 2h2v4H3z"/>',
 regalo:'<path fill="#e85d75" d="M1 3h6v5H1z"/><path fill="#ffd23f" d="M3 3h2v5H3zM0 2h8v1H0zM2 0h1v2H2zm3 0h1v2H5z"/>',
 pizza:'<path fill="#f2c14e" d="M0 0h8v1H7v1H6v2H5v2H4v2H3V6H2V4H1V2H0z"/><path fill="#e85d75" d="M2 2h1v1H2zm3 0h1v1H5zM3 4h1v1H3z"/>',
 juego:'<path fill="#5f8fe8" d="M0 2h8v4H0z"/><path fill="#fff" d="M1 3h1v2H1zm5-1h1v1H5zm1 1h1v1H6z"/>',
 agua:'<path fill="#cfe8ff" d="M1 0h6v1H6v7H2V1H1z"/><path fill="#3fa9f5" d="M2 3h4v5H2z"/><path fill="#9fd8ff" d="M3 4h1v2H3z"/>',
 duo:'<path fill="#58cc02" d="M1 1h6v6H1z"/><path fill="#fff" d="M2 2h2v2H2zm2 0h2v2H4z"/><path fill="#000" d="M3 3h1v1H3zm2 0h1v1H5z"/><path fill="#ffc800" d="M3 5h2v1H3z"/>',
 lapiz:'<path fill="#ffd23f" d="M5 0h2v1h1v2H7v1H6v1H5v1H4v1H3v1H1V6h1V5h1V4h1V3h1V2h1V1H5z"/><path fill="#ff8fb1" d="M6 0h1v1h1v1H7V1H6z"/><path fill="#2b2f3a" d="M0 7h1v1H0z"/>',
 receta:'<path fill="#fff8e6" d="M1 0h6v8H1z"/><path fill="#b4232c" d="M2 1h4v1H2z"/><path fill="#6b6b80" d="M2 3h4v1H2zm0 2h3v1H2z"/>',
 calma:'<path fill="#ff8fb1" d="M1 1h2v1h2V1h2v1h1v2H7v1H6v1H5v1H3V6H2V5H1V4H0V2h1z"/>',
 notablet:'<path fill="#2b2f3a" d="M1 0h6v8H1z"/><path fill="#6fd3ff" d="M2 1h4v5H2z"/><path fill="#ff3b3b" d="M0 1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6V7H5V6H4V5H3V4H2V3H1V2H0zM7 1h1v1H7v1H6v1H5v1H4V4h1V3h1V2h1z"/><path fill="#ff3b3b" d="M3 5h1v1H3v1H2v1H1V7h1V6h1z"/>',
 sopa:'<path fill="#fff" d="M1 3h6v1H7v2H6v1H2V6H1V4H0V3z"/><path fill="#e85d22" d="M1 3h6v1H1z"/><path fill="#ffd23f" d="M2 4h4v1H2z"/><path fill="#cfd6e4" d="M2 0h1v3H2zm2 0h1v3H4z"/><path fill="#ff3b3b" d="M6 0h2v2H6z"/>',
 hojas:'<path fill="#cfd6e4" d="M2 0h6v6H2z"/><path fill="#fff" d="M0 2h6v6H0z"/><path fill="#6b6b80" d="M1 3h4v1H1zm0 2h4v1H1zm0 2h3v1H1z"/>',
 sudadera:'<path fill="#2f6fe8" d="M2 0h4v1h1v1h1v4H7v2H1V6H0V2h1V1h1z"/><path fill="#1c3f8f" d="M3 0h2v2H3zM2 5h4v1H2z"/><path fill="#fff" d="M3 2h1v2H3zm1 0h1v2H4z"/>',
 boca:'<path fill="#ffb0a0" d="M1 2h6v4H1z"/><path fill="#b4232c" d="M2 3h4v2H2z"/><path fill="#ff3b3b" d="M0 0h1v1h1v1h1v1h2V2h1V1h1V0h1v1H7v1H6v1H5v1h1v1h1v1h1v1H7V7H6V6H5V5H3v1H2v1H1v1H0V7h1V6h1V5h1V4H2V3H1V2H0z"/>',
 fantasma:'<path fill="#eef2ff" d="M2 0h4v1h1v7H6V7H5v1H3V7H2v1H1V1h1z"/><path fill="#000" d="M2 2h1v2H2zm3 0h1v2H5z"/><path fill="#ff3b3b" d="M0 6h8v1H0z"/>',
 panuelo:'<path fill="#fff" d="M1 1h6v6H1z"/><path fill="#9fd8ff" d="M2 2h4v4H2z"/><path fill="#ffb0a0" d="M0 4h2v4H0zm6 0h2v4H6z"/>',
 frio:'<path fill="#9fd8ff" d="M3 0h2v8H3zM0 3h8v2H0z"/><path fill="#fff" d="M1 1h1v1H1zm5 0h1v1H6zM1 6h1v1H1zm5 0h1v1H6zM3 3h2v2H3z"/>',
 reloj:'<path fill="#ffd23f" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z"/><path fill="#fff8e6" d="M2 1h4v1h1v4H6v1H2V6H1V2h1z"/><path fill="#2b2f3a" d="M4 2h1v2h1v1H4z"/>',
 estrella:'<path fill="#ffd23f" d="M3 0h2v2h3v2H7v1h1v3H6V7H2v1H0V5h1V4H0V2h3z"/><path fill="#fff3a6" d="M3 2h1v2H3z"/>',
 fuego:'<path fill="#ff5a1f" d="M3 0h1v1h1v1h1v1h1v4H6v1H2V7H1V4h1V2h1z"/><path fill="#ffb02e" d="M3 3h1v1h1v1h1v2H2V5h1z"/><path fill="#fff3a6" d="M3 5h2v2H3z"/>',
 pausa:'<path fill="#ffd23f" d="M3 0h2v2H3z"/><path fill="#57d94a" d="M2 2h4v3H2z"/><path fill="#ffd23f" d="M0 2h2v1H0zm6 0h2v1H6z"/><path fill="#5f8fe8" d="M2 5h1v3H2zm3 0h1v3H5z"/>'
};
const icon=k=>`<svg viewBox="0 0 8 8" shape-rendering="crispEdges">${IC[k]||IC.libro}</svg>`;
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;   // fecha local
const today=()=>ymd(new Date());
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};

// monedas de una misión (cada misión puede tener su propio valor) y lo que pierde si no la hace (la mitad)
const difOf=v=>v<=5?'f':v<=12?'m':'d';
const val=t=>t.v||VAL[t.d]||5;
const pen=t=>t.pv||Math.ceil(val(t)/2);
const OPT_IDS=[1,4,8,10,12,13,15]; // opcionales por defecto: agua, lectura, orden, calma, baño
const T=(id,n,i,v,b,type='fija',days=[])=>({id,n,i,v,d:difOf(v),b,type,days,date:'',on:true});
const DEFAULT_TASKS=[
 T(1,'Vaso de agua 1','agua',12,'m'),T(2,'Tender la cama','cama',5,'m'),T(3,'Dientes y cara (mañana)','dientes',5,'m'),
 T(4,'Vaso de agua 2','agua',12,'t'),T(5,'Duolingo: 1 lección de inglés y 1 de música','duo',10,'t'),T(6,'Ejercicios de escritura cursiva','lapiz',10,'t'),
 T(7,'Pausa activa de movimiento','pausa',15,'t'),T(8,'Lectura positiva (10 minutos)','libro',10,'t'),T(9,'Escribir 1 receta','receta',10,'t'),
 T(10,'Orden: cuarto, ropa y peinador','escoba',15,'t'),T(11,'Lavar los trastes','plato',20,'t','semanal',[1,3]),
 T(12,'Vaso de agua 3','agua',12,'n'),T(13,'Calma: meditar 10 min y 3 respiraciones','calma',5,'n'),T(14,'Dientes y cara (noche)','dientes',5,'n'),
 T(15,'Baño y desodorante','ducha',15,'n','semanal',[0,1,4])
];
DEFAULT_TASKS.forEach(t=>{if(OPT_IDS.includes(t.id))t.opt=true;if(t.id===11)t.pv=20});
// faltas que registra la administradora (no son misiones). Montos por nivel.
const FALTA_LVL={1:5,2:15,3:20,4:25};
const FALTAS=[
 {id:'tapar',n:'No taparse al estornudar, toser o eructar',lvl:1,i:'panuelo'},{id:'frio',n:'Calcetas delgadas o cosas frías con frío',lvl:1,i:'frio'},
 {id:'despertar',n:'Levantarse después de las 10:00 AM',lvl:1,i:'reloj'},{id:'desayuno',n:'Tardar más de 1 hora en desayunar',lvl:1,i:'plato'},
 {id:'pausa',n:'Pedir el desbloqueo de la tablet sin mandar el video de pausa activa',lvl:2,i:'notablet'},
 {id:'tabletnoche',n:'No entregar la tablet a su hora',lvl:3,i:'tablet'},{id:'dormir',n:'Dormirse después de su hora',lvl:3,i:'cama'},
 {id:'groseria',n:'Decir una grosería o maldición',lvl:4,i:'boca'},{id:'burla',n:'Burlarse de alguien',lvl:4,i:'boca'},
 {id:'terror',n:'Ver cosas de terror en la noche',lvl:4,i:'fantasma'},{id:'trampa',n:'Hacer trampa con la evidencia',lvl:4,i:'hojas'}];
const COMBO=10;
// rachas: días seguidos cumpliendo la meta. Premio (monedas y XP) al llegar a cada marca.
const RACHA={3:15,7:40,14:80,21:100,30:150};
const rachaPrize=n=>RACHA[n]||(n>30&&n%30===0?150:0);
const nextRacha=n=>{for(const k of [3,7,14,21,30])if(k>n)return{at:k,c:RACHA[k]};const k=(Math.floor(n/30)+1)*30;return{at:k,c:150}};
// meta del día: en adaptación, cuántas misiones (cualquiera); en modo normal, todas las obligatorias
function goalInfo(a,list,ds,okFn){const stg=stageFor(a,ds),done=list.filter(okFn).length;
 if(stg.meta!=null){const g=Math.min(stg.meta,list.length);return{goal:g,done,met:list.length>0&&done>=g,adapt:true}}
 const mand=list.filter(t=>!isOpt(a,t,ds)),dm=mand.filter(okFn).length;
 return{goal:mand.length,done:dm,met:mand.length?dm>=mand.length:done>0,adapt:false}}
const isOpt=(a,t,ds)=>!!t.opt&&!((a.ped||{})[ds]||{})[t.id]; // opcional y no se la pidieron ese día
const yday=ds=>{const d=parse(ds);d.setDate(d.getDate()-1);return ymd(d)};

const P=(id,n,i,price,tier)=>({id,n,i,price,tier,on:true});
const defPrizes=()=>[
 P(1,'30 minutos extra de tablet (antes de tu hora límite)','tablet',60,1),P(2,'Elegir la película de la noche en familia','pelicula',70,1),
 P(3,'Elegir qué cenar o qué snack/postre comprar','pizza',80,1),P(4,'Quedarte 30 minutos más despierta (solo viernes o sábado)','juego',90,1),
 P(5,'Comodín: saltarte 1 día de lavar trastes','plato',250,2),P(6,'Ir por un helado, frappé o café frío especial','helado',300,2),
 P(7,'Stickers, plumones, libretas o papelería bonita','lapiz',350,2),P(8,'Reto del Chef del Día (cocinar juntas tu receta)','receta',400,2),
 P(9,'Maquillaje de fantasía, accesorios para el cabello o funda para la tablet','regalo',900,3),P(10,'Un peluche nuevo (mediano)','juguete',1000,3),
 P(11,'Ir a la plaza a pasear y comer algo que te guste','regalo',1200,3),P(12,'Ir al cine con palomitas y refresco','pelicula',1500,3),
 P(13,'Tarjeta de Roblox con Robux','juego',3000,4),P(14,'Artículo oficial de tu youtuber favorito','regalo',3500,4)];
const TIERS={1:'Nivel 1 · Rápidos',2:'Nivel 2 · Medianos',3:'Nivel 3 · Grandes',4:'Nivel 4 · Épicos'};
const DEF_CAST=[{id:1,n:'Quitarle la tablet por 1 día',i:'notablet'},{id:2,n:'Hacer de comer un viernes sin su sopa favorita (Maruchan)',i:'sopa'},{id:3,n:'Hacer 3 hojas extra de ejercicios de orden o tareas del hogar',i:'hojas'},{id:4,n:'Quitarle temporalmente su sudadera favorita',i:'sudadera'}];
const CASTIGOS=DEF_CAST.map(c=>c.n);
const castListOf=a=>(a&&a.castList)||JSON.parse(JSON.stringify(DEF_CAST));
const EXTRA='Más de 3 castigos en una semana';
const weekStart=ds=>{const d=parse(ds);d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
const hm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const markWin=s=>{const w=(s.cfg&&s.cfg.mark)||['07:00','21:00'],t=hm();return{from:w[0],to:w[1],open:t>=w[0]&&t<w[1],before:t<w[0]}};
// modo adaptación: cada 3 días sube la meta mínima. Días 1 a 3 sin perder monedas; desde el día 4 pierde por las que le falten para la meta.
const STAGES=[{to:3,meta:3,pen:false},{to:6,meta:4,pen:true},{to:9,meta:5,pen:true},{to:12,meta:6,pen:true},{to:15,meta:8,pen:true},{to:18,meta:10,pen:true}];
const defAdmin=()=>({v:4,tasks:JSON.parse(JSON.stringify(DEFAULT_TASKS)),prizes:defPrizes(),
 cfg:{pin:'1234',close:'21:30',closeW:'23:00',mark:['07:00','21:00'],blocks:{m:['10:00','11:59'],t:['12:00','18:59'],n:['19:00','21:30']}},
 coins:0,xp:0,dec:{},log:[],pend:[],rst:{},msg:null,inboxSeen:{},inboxDel:{},bonusDay:'',lastClosed:'',seq:100,
 adapt:{start:ymd(new Date())},avisos:0,avisoLog:[],cast:[],castList:JSON.parse(JSON.stringify(DEF_CAST)),sugSt:{}});
const defKid=()=>({v:3,marks:{},bg:0,seenLvl:null,req:[],inbox:[],msgReadAt:0,sug:[]});
const CACHE='payasos-cache-v3';
let role='kid',A=null,K=null,S=null,mode='connecting',db=null,aOK=false,kOK=false,subs=[],writing={admin:Promise.resolve(),kid:Promise.resolve()};
try{const c=JSON.parse(localStorage.getItem(CACHE)||'null');if(c){A=c.A||null;K=c.K||null}}catch(e){}
const cache=()=>{try{localStorage.setItem(CACHE,JSON.stringify({A,K}))}catch(e){}};
const clone=o=>JSON.parse(JSON.stringify(o));
const lvl=xp=>{let l=1;while(l<XPL.length&&xp>=XPL[l])l++;const a=XPL[l-1],b=XPL[l]??a;return{l,p:b>a?(xp-a)/(b-a):1,next:b>a?b-xp:0}};
function tasksFor(s,ds){const wd=parse(ds).getDay();
 return s.tasks.filter(t=>t.on&&(t.type==='fija'||(t.type==='semanal'&&t.days.includes(wd))||(t.type==='especial'&&t.date===ds)))
  .sort((a,b)=>'mtn'.indexOf(a.b)-'mtn'.indexOf(b.b));}
const todayTasks=s=>tasksFor(s,s.day);
// hora de cierre: domingo a jueves cfg.close, viernes y sábado cfg.closeW
const closeOf=(a,ds)=>{const wd=parse(ds).getDay();return (wd===5||wd===6)?(a.cfg.closeW||a.cfg.close||'23:00'):(a.cfg.close||'21:30')};
const closeTime=(a,ds)=>{ds=ds||today();const[h,m]=closeOf(a,ds).split(':').map(Number);const d=parse(ds);d.setHours(h,m,0,0);return d};
function stageFor(a,ds){const st=a&&a.adapt&&a.adapt.start;if(!st||ds<st)return {n:0,meta:null,pen:true,adapt:false};
 const n=Math.round((parse(ds)-parse(st))/864e5)+1;const s=STAGES.find(x=>n<=x.to);
 return s?{n,meta:s.meta,pen:s.pen,adapt:true,to:s.to}:{n,meta:null,pen:true,adapt:false}}
// estado de una tarea en un día: ok (aprobada), w (esperando), no (rechazada), p (pendiente)
function status(a,k,id,d){const m=(k.marks[d]||{})[id]||0,dc=(a.dec[d]||{})[id];
 if(dc&&dc.r==='ok')return 'ok';if(m&&(!dc||m>dc.t))return 'w';if(dc&&dc.r==='no')return 'no';return 'p'}
function derive(){
 const a=A||defAdmin(),k=K||defKid(),day=today();
 const s={day,ready:aOK&&kOK||mode==='local',mode,tasks:a.tasks,prizes:a.prizes,cfg:a.cfg,coins:a.coins,xp:a.xp,log:a.log,pend:a.pend,
  bonusDay:a.bonusDay,seq:a.seq,bg:k.bg,seenLvl:k.seenLvl,closed:!!a.lastClosed&&a.lastClosed>=day,
  msg:a.msg?{t:a.msg.t,at:a.msg.at,read:k.msgReadAt>=a.msg.at}:null,st:{},
  stage:stageFor(a,day),adaptStart:a.adapt&&a.adapt.start||'',avisos:a.avisoDay===day?(a.avisos||0):0,avisoLog:a.avisoLog||[],cast:a.cast||[],seenNoticeAt:k.seenNoticeAt||0,racha:a.racha||{n:0,best:0},castList:castListOf(a),ped:(a.ped||{})[day]||{},exento:!!(a.exento||{})[day],faltas:a.faltas||[]};
 const seenN=k.seenNoticeAt||0;
 s.notice=!!(s.msg&&!s.msg.read)||s.avisoLog.some(x=>x.at>seenN)||s.cast.some(x=>(x.appliedAt||x.at)>seenN);
 s.welcome=!!k.welcome;s.friskDay=k.friskDay||'';s.mt={};const mk=k.marks[day]||{};
 tasksFor(s,day).forEach(t=>{s.st[t.id]=status(a,k,t.id,day);if(mk[t.id])s.mt[t.id]=mk[t.id]});
 s.redeem=k.req.map(r=>({...r,st:(a.rst[r.id]||{}).st||'pedido',at:(a.rst[r.id]||{}).at}));
 const ss=a.sugSt||{};s.sug=(k.sug||[]).filter(x=>!(ss[x.id]&&ss[x.id].st==='borrado')).map(x=>({...x,...(ss[x.id]||{st:'revision'})}));
 s.inbox=k.inbox.filter(m=>!a.inboxDel[m.id]).map(m=>({...m,read:!!a.inboxSeen[m.id]}));
 S=s;return s;
}
derive();
function emit(){derive();subs.forEach(f=>{try{f(S)}catch(e){console.error(e)}})}
const lastW={admin:'',kid:''};
function push(which){cache();if(mode!=='cloud'||!db)return;
 const json=JSON.stringify(which==='admin'?A:K);if(json===lastW[which])return;lastW[which]=json;const data=JSON.parse(json);
 writing[which]=writing[which].then(()=>db.doc('app/'+which).set(data)).catch(e=>console.warn('No se pudo guardar',e));}
// --- conexión con la base de datos
async function connect(){
 let d=null;try{d=window.claude&&await window.claude.use('db')}catch(e){}
 if(!d){mode='local';if(!A)A=defAdmin();if(!K)K=defKid();emit();return}
 db=d;mode='cloud';
 const sub=(which,set)=>db.doc('app/'+which).onSnapshot(snap=>{
  const fromCache=!!(snap.metadata&&snap.metadata.fromCache);
  if(snap.exists){const v=clone(snap.data());set(v);lastW[which]=JSON.stringify(v);if(!fromCache)which==='admin'?aOK=true:kOK=true}
  else if(!fromCache){ // de verdad no existe todavía
   if(which==='kid'){K=K||defKid();kOK=true}
   else{aOK=true;if(!A&&role==='admin'){A=Object.assign(defAdmin(),window.SEED_ADMIN||{});push('admin')}}
  }
  cache();if(role==='admin')rollover();emit();
 },err=>{console.warn(err)});
 sub('admin',v=>A=v);sub('kid',v=>K=v);
}
// --- cierre de día (lo hace el panel): penaliza las tareas que nunca marcó; las que esperan pasan a "días anteriores"
function rollover(){
 if(role!=='admin'||!(aOK&&kOK)||!A)return;K=K||defKid();
 const day=today(),now=new Date();let last=A.lastClosed,changed=false;
 if(!last){const y=new Date();y.setDate(y.getDate()-1);A.lastClosed=ymd(y);push('admin');return}
 let d=parse(last);const stopAt=now>=closeTime(A,day)?day:ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-1));
 let n=0;
 while(n<31){d.setDate(d.getDate()+1);const ds=ymd(d);if(ds>stopAt)break;n++;
  const list=tasksFor(A,ds),stg=stageFor(A,ds),ex=!!(A.exento||{})[ds];let done=0;const missing=[];
  list.forEach(t=>{const k=status(A,K,t.id,ds);
   if(k==='w'){A.pend.push({date:ds,id:t.id,n:t.n,b:t.b,d:t.d,v:val(t),mt:(K.marks[ds]||{})[t.id]||0});done++}
   else if(k==='ok')done++;else if(!isOpt(A,t,ds))missing.push(t)}); // las opcionales no hechas no cuentan
  // se penalizan: ninguna (días 1 a 3 o día justificado), solo las obligatorias que faltaron para la meta (adaptación) o todas las obligatorias (modo normal)
  let nPen=(!stg.pen||ex)?0:stg.meta!=null?Math.max(0,Math.min(stg.meta,list.length)-done):missing.length;
  const order=missing.slice().sort((x,y)=>pen(x)-pen(y));let lost=0,np=0;
  order.forEach((t,i)=>{const p=i<nPen?pen(t):0;if(p)np++;lost+=p;A.coins-=p;A.log.push({date:ds,id:t.id,n:t.n,b:t.b,d:t.d,res:'miss',coins:-p,ex:ex||undefined})});
  {const gi=goalInfo(A,list,ds,t=>{const k=status(A,K,t.id,ds);return k==='ok'||k==='w'});A.racha=A.racha||{n:0,best:0};
   if(ex){} else if(gi.met){A.racha.n++;A.racha.best=Math.max(A.racha.best,A.racha.n);const pz=rachaPrize(A.racha.n);
    if(pz){A.coins+=pz;addXP(A,pz);A.log.push({date:ds,id:0,n:'Racha de '+A.racha.n+' días',b:'',d:'',res:'racha',coins:pz})}}
   else A.racha.n=0; A.racha.date=ds}
  if(np>=3){lost+=COMBO;A.coins-=COMBO;A.log.push({date:ds,id:0,n:'Día incompleto (3 o más misiones sin hacer)',b:'',d:'',res:'combo',coins:-COMBO})}
  if(lost>0&&A.coins<=0&&!(A.cast||[]).some(x=>!x.which&&x.reason===R0))addCast('Llegó a 0 monedas o menos',ds);
  A.lastClosed=ds;changed=true;}
 if(changed){trimLog();push('admin')}
}
function trimLog(){const c=new Date();c.setDate(c.getDate()-120);const f=ymd(c);A.log=A.log.filter(r=>r.date>=f);
 const m=new Date();m.setDate(m.getDate()-14);const mf=ymd(m);Object.keys(A.dec).forEach(k=>{if(k<mf)delete A.dec[k]})}
const R0='Llegó a 0 monedas o menos';
function addCast(reason,ds,extra){A.cast=A.cast||[];A.seq=(A.seq||100)+1;ds=ds||today();A.cast.push({id:A.seq,at:Date.now(),date:ds,reason,which:'',extra:!!extra});
 if(extra)return;const w=weekStart(ds),inW=A.cast.filter(c=>c.date>=w&&weekStart(c.date)===w);
 if(inW.filter(c=>!c.extra&&!c.forgiven).length>3&&!inW.some(c=>c.extra))addCast(EXTRA,ds,true)}
setInterval(()=>{if(S&&S.day!==today()){if(role==='admin')rollover();emit()}else if(role==='admin'&&A&&A.lastClosed<today()&&new Date()>=closeTime(A)){rollover();emit()}},60000);
// --- uso desde las páginas
function init(r,cb){role=r;if(cb)subs.push(cb);connect();return derive()}
const load=()=>derive();
function save(s){ // guarda lo que la página cambió, solo en el documento de quien la usa
 if(role==='admin'){A=A||defAdmin();K=K||defKid();
  Object.assign(A,{tasks:s.tasks,prizes:s.prizes,cfg:s.cfg,coins:s.coins,xp:s.xp,log:s.log,pend:s.pend,bonusDay:s.bonusDay,seq:s.seq,
   msg:s.msg&&s.msg.t?{t:s.msg.t,at:s.msg.at||Date.now()}:null});
  const keep=new Set((s.inbox||[]).map(m=>m.id));
  K.inbox.forEach(m=>{if(!keep.has(m.id))A.inboxDel[m.id]=1});(s.inbox||[]).forEach(m=>{if(m.read)A.inboxSeen[m.id]=1});
  (s.redeem||[]).forEach(r=>{if(r.st!=='pedido')A.rst[r.id]={st:r.st,at:r.at||today()}});
  trimLog();push('admin');
 }else{K=K||defKid();
  K.bg=s.bg;if(s.msg&&s.msg.read&&A&&A.msg)K.msgReadAt=A.msg.at;
  push('kid');
 }
 derive();
}
function decide(ds,id,r){A.dec[ds]=A.dec[ds]||{};A.dec[ds][id]={r,t:Date.now()}}
function addXP(s,n){const before=lvl(s.xp).l;s.xp+=n;const after=lvl(s.xp).l;const ev=[];
 for(let L=before+1;L<=after;L++){ev.push({type:'level',l:L,name:NAMES[L-1]});if(PHASE_END[L]){s.coins+=50;ev.push({type:'phase',name:PHASE_END[L]})}}
 return ev;}
function mark(s,id){if(role!=='kid'||s.closed)return;if(!markWin(s).open)return 'fuera';K=K||defKid();const d=today(),k=s.st[id]||'p';
 K.marks[d]=K.marks[d]||{};
 if(k==='p'||k==='no')K.marks[d][id]=Date.now();else if(k==='w')delete K.marks[d][id];else return;
 const m=new Date();m.setDate(m.getDate()-14);const mf=ymd(m);Object.keys(K.marks).forEach(x=>{if(x<mf)delete K.marks[x]});
 push('kid');const n=derive();s.st[id]=n.st[id];}
function approve(s,id,fromPend){
 let t,ds=s.day;
 if(fromPend!=null){const p=s.pend[fromPend];if(!p)return[];s.pend.splice(fromPend,1);t=p;ds=p.date}
 else{t=s.tasks.find(x=>x.id===id);if(!t||s.st[id]!=='w')return[];s.st[id]='ok'}
 A=A||defAdmin();decide(ds,t.id,'ok');
 const v=t.v||val(t);s.coins+=v;const ev=addXP(s,v);
 s.log.push({date:ds,id:t.id,n:t.n,b:t.b,d:t.d,res:'ok',coins:v,time:new Date().toTimeString().slice(0,5)});
 if(fromPend==null){const all=todayTasks(s),ok=all.filter(x=>s.st[x.id]==='ok').length,stg=s.stage||{};
  const gi=goalInfo(A,all,s.day,x=>s.st[x.id]==='ok'); // en adaptación: llegar a la meta; normal: todas las obligatorias
  if(gi.met&&s.bonusDay!==s.day){s.bonusDay=s.day;s.coins+=15;ev.push(...addXP(s,15));ev.push({type:stg.meta!=null?'meta':'bonus'})}}
 save(s);return ev;
}
function penOnReject(s,t,ds){const a=A||defAdmin(),stg=stageFor(a,ds);
 if(!stg.pen||(a.exento||{})[ds]||isOpt(a,t,ds))return 0;
 if(stg.meta!=null){const done=s.log.filter(r=>r.date===ds&&r.res==='ok').length+s.pend.filter(p=>p.date===ds).length;if(done>=stg.meta)return 0}
 return pen(s.tasks.find(x=>x.id===t.id)||t)}
function reject(s,id,fromPend,trampa){
 let t,ds=s.day;
 if(fromPend!=null){const p=s.pend[fromPend];if(!p)return;s.pend.splice(fromPend,1);t=p;ds=p.date}
 else{t=s.tasks.find(x=>x.id===id);if(!t||s.st[id]!=='w')return;s.st[id]='no'}
 A=A||defAdmin();decide(ds,t.id,'no');
 s.log.push({date:ds,id:t.id,n:t.n,b:t.b,d:t.d,res:'no',coins:0,time:new Date().toTimeString().slice(0,5)});
 if(fromPend!=null){const p=penOnReject(s,t,ds);if(p){s.coins-=p;s.log.push({date:ds,id:t.id,n:t.n,b:t.b,d:t.d,res:'miss',coins:-p})}}
 save(s);
 if(trampa)addFalta('trampa','Misión: '+t.n);
}
// --- tienda
const reserved=s=>s.redeem.filter(r=>r.st==='pedido').reduce((a,r)=>a+r.price,0);
const available=s=>s.coins-reserved(s);
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function request(s,pid){if(role!=='kid')return false;const p=s.prizes.find(x=>x.id===pid);if(!p||available(s)<p.price)return false;
 K=K||defKid();K.req.push({id:uid('r'),pid,n:p.n,i:p.i,price:p.price,date:today()});if(K.req.length>200)K.req=K.req.slice(-200);
 push('kid');Object.assign(s,derive());return true}
function redeemSet(s,id,st){const r=s.redeem.find(x=>x.id===id);if(!r)return false;
 if(st==='aprobado'){if(r.st!=='pedido'||s.coins<r.price)return false;s.coins-=r.price}
 if(st==='rechazado'&&r.st!=='pedido')return false;
 r.st=st;r.at=today();save(s);return true}
// nivel en que se desbloquea cada fondo (mismo orden que BGS). Duffy (nivel 2) no tiene fondo.
const BG_LVL=[1,3,4,5,6,7,8,9,10,11,13,12,14,15,16];
const bgOpen=(s,i)=>lvl(s.xp).l>=(BG_LVL[i]||99);
const bgBest=s=>{let b=0;BG_LVL.forEach((l,i)=>{if(bgOpen(s,i))b=i});return b};
const BGS=[{"n": "Casa Fede", "img": "bg/01.jpg", "th": "bg/01-th.jpg"}, {"n": "Casa de campo Dr. Lizárraga", "img": "bg/02.jpg", "th": "bg/02-th.jpg"}, {"n": "Templo de los payasos", "img": "bg/03.jpg", "th": "bg/03-th.jpg"}, {"n": "Circo 1", "img": "bg/04.jpg", "th": "bg/04-th.jpg"}, {"n": "Casa rosa", "img": "bg/05.jpg", "th": "bg/05-th.jpg"}, {"n": "Circo 2", "img": "bg/06.jpg", "th": "bg/06-th.jpg"}, {"n": "Orfanato", "img": "bg/07.jpg", "th": "bg/07-th.jpg"}, {"n": "Casas de colores", "img": "bg/08.jpg", "th": "bg/08-th.jpg"}, {"n": "Cuarto de ojos", "img": "bg/09.jpg", "th": "bg/09-th.jpg"}, {"n": "Pasillo", "img": "bg/10.jpg", "th": "bg/10-th.jpg"}, {"n": "Cuarto de los toboganes", "img": "bg/11.jpg", "th": "bg/11-th.jpg"}, {"n": "Cuarto del bosque", "img": "bg/12.jpg", "th": "bg/12-th.jpg"}, {"n": "Backrooms 1", "img": "bg/13.jpg", "th": "bg/13-th.jpg"}, {"n": "Backrooms 2", "img": "bg/14.jpg", "th": "bg/14-th.jpg"}, {"n": "Backrooms 3", "img": "bg/15.jpg", "th": "bg/15-th.jpg"}];
function sendMsg(s,t){if(role!=='kid')return false;t=String(t||'').trim().slice(0,300);if(!t)return false;K=K||defKid();
 K.inbox.push({id:uid('m'),t,at:Date.now()});if(K.inbox.length>100)K.inbox=K.inbox.slice(-100);push('kid');return true}
const seen=()=>(K||defKid()).seenLvl;
// pérdidas de monedas que ella todavía no ha visto (penalizaciones del cierre de día)
function newLosses(){if(!(aOK&&kOK)&&mode!=='local')return null;K=K||defKid();const a=A||defAdmin();
 const miss=a.log.filter(r=>(r.res==='miss'||r.res==='combo')&&r.coins<0);
 const aj=a.log.filter(r=>r.res==='ajuste'&&r.coins<0);if(K.seenAjAt==null){K.seenAjAt=aj.reduce((m,r)=>Math.max(m,r.at||0),0);push('kid')}
 const na=aj.filter(r=>(r.at||0)>K.seenAjAt);
 const fal=(a.faltas||[]).filter(f=>f.st!=='anulada'&&f.coins>0);
 if(K.seenMissDay==null){K.seenMissDay=miss.reduce((m,r)=>r.date>m?r.date:m,'');K.seenFaltaAt=fal.reduce((m,f)=>f.at>m?f.at:m,0);push('kid');return null}
 if(K.seenFaltaAt==null){K.seenFaltaAt=fal.reduce((m,f)=>f.at>m?f.at:m,0);push('kid')}
 const nw=miss.filter(r=>r.date>K.seenMissDay),nf=fal.filter(f=>f.at>K.seenFaltaAt);if(!nw.length&&!nf.length&&!na.length)return null;
 const nm=nw.filter(r=>r.res==='miss').length,total=nw.reduce((s,r)=>s-r.coins,0)+nf.reduce((s,f)=>s+f.coins,0)+na.reduce((s,r)=>s-r.coins,0);
 const parts=[];if(nm)parts.push(nm===1?'No hiciste 1 misión.':`No hiciste ${nm} misiones.`);if(nw.some(r=>r.res==='combo'))parts.push('Día incompleto: −'+COMBO+'.');
 nf.forEach(f=>parts.push(f.n+(f.lvlA>f.lvl?' (repetida)':'')+'.'));na.forEach(r=>parts.push(r.n+'.'));
 return {total,n:nm+nf.length+na.length,sub:parts.join(' '),maxA:na.reduce((m,r)=>Math.max(m,r.at||0),K.seenAjAt),max:nw.reduce((m,r)=>r.date>m?r.date:m,K.seenMissDay),maxF:nf.reduce((m,f)=>f.at>m?f.at:m,K.seenFaltaAt)}}
function ackLosses(max,maxF,maxA){if(role!=='kid')return;K=K||defKid();K.seenMissDay=max;if(maxF!=null)K.seenFaltaAt=maxF;if(maxA!=null)K.seenAjAt=maxA;push('kid')}
// --- avisos y castigos (los maneja el panel)
function addAviso(note){if(role!=='admin')return null;A=A||defAdmin();const d=today();if(A.avisoDay!==d){A.avisoDay=d;A.avisos=0}
 if(A.avisos>=3)return 'lleno';A.avisos=(A.avisos||0)+1;A.avisoLog=A.avisoLog||[];
 A.avisoLog.push({at:Date.now(),date:today(),note:String(note||'').slice(0,120),n:A.avisos});let c=false;
 if(A.avisos>=3){addCast('3 llamadas de atención en un día');c=true} // el contador se queda en 3 hasta mañana
 if(A.avisoLog.length>200)A.avisoLog=A.avisoLog.slice(-200);push('admin');emit();return c}
function quitarAviso(){if(role!=='admin'||!A||A.avisoDay!==today()||!(A.avisos>0))return;A.avisos--;A.avisoLog.pop();push('admin');emit()}
function setCast(id,which){if(role!=='admin')return;const x=(A.cast||[]).find(c=>c.id===id);if(!x)return;x.which=which;x.appliedAt=Date.now();push('admin');emit()}
function delCast(id){if(role!=='admin')return;const x=(A.cast||[]).find(c=>c.id===id);if(!x)return;x.which='Perdonado';x.forgiven=true;x.appliedAt=Date.now();push('admin');emit()}
// ajuste manual de monedas (la administradora da o quita)
function ajustar(n,note){if(role!=='admin')return false;n=parseInt(n,10);if(!n)return false;A=A||defAdmin();
 const d=today(),why=String(note||'').trim().slice(0,120);A.coins+=n;
 A.log.push({date:d,id:'a'+Date.now(),n:(n>0?'Monedas de tu hermana':'Tu hermana te quitó monedas')+(why?': '+why:''),b:'',d:'',res:'ajuste',coins:n,at:Date.now(),time:new Date().toTimeString().slice(0,5)});
 if(n<0&&A.coins<=0&&!(A.cast||[]).some(x=>!x.which&&x.reason===R0))addCast(R0,d);
 trimLog();push('admin');emit();return true}
function newGifts(){if(role!=='kid'||!(aOK&&kOK)&&mode!=='local')return null;K=K||defKid();const a=A||defAdmin();
 const g=a.log.filter(r=>r.res==='ajuste'&&r.coins>0);const last=g.reduce((m,r)=>Math.max(m,r.at||0),0);
 if(K.seenGiftAt==null){K.seenGiftAt=last;push('kid');return null}
 const nw=g.filter(r=>(r.at||0)>K.seenGiftAt);if(!nw.length)return null;
 return{total:nw.reduce((s,r)=>s+r.coins,0),why:nw.map(r=>r.n.replace(/^Monedas de tu hermana:? ?/,'')).filter(Boolean).join(' · '),max:last}}
function ackGifts(max){if(role!=='kid')return;K=K||defKid();K.seenGiftAt=max;push('kid')}
function addFalta(fid,note){if(role!=='admin')return null;A=A||defAdmin();const F=FALTAS.find(x=>x.id===fid);if(!F)return null;
 const d=today(),stg=stageFor(A,d);A.faltas=A.faltas||[];
 const rep=F.lvl<=2&&A.faltas.some(x=>x.fid===fid&&x.date===yday(d)&&x.st!=='anulada');
 const lvlA=rep?F.lvl+1:F.lvl,coins=stg.pen?FALTA_LVL[lvlA]:0;A.seq=(A.seq||100)+1;
 const rec={id:A.seq,fid,n:F.n,i:F.i,date:d,at:Date.now(),lvl:F.lvl,lvlA,coins,why:rep?'Repetida dos días seguidos':(!stg.pen?'Días de adaptación: no se descuenta':''),note:String(note||'').slice(0,120),st:'ok'};
 A.faltas.push(rec);if(A.faltas.length>300)A.faltas=A.faltas.slice(-300);
 if(coins){A.coins-=coins;A.log.push({date:d,id:'f'+rec.id,n:'Falta: '+F.n,b:'',d:'',res:'falta',coins:-coins,time:new Date().toTimeString().slice(0,5)});
  if(A.coins<=0&&!(A.cast||[]).some(x=>!x.which&&x.reason===R0))addCast(R0,d)}
 trimLog();push('admin');emit();return rec}
function anularFalta(id){if(role!=='admin')return;const x=(A.faltas||[]).find(f=>f.id===id);if(!x||x.st==='anulada')return;
 x.st='anulada';if(x.coins){A.coins+=x.coins;A.log=A.log.filter(r=>r.id!=='f'+x.id)}push('admin');emit()}
function setPedido(id,on){if(role!=='admin')return;A=A||defAdmin();const d=today();A.ped=A.ped||{};A.ped[d]=A.ped[d]||{};
 if(on)A.ped[d][id]=1;else delete A.ped[d][id];Object.keys(A.ped).forEach(k=>{if(k<yday(yday(yday(d))))delete A.ped[k]});push('admin');emit()}
function setExento(on){if(role!=='admin')return;A=A||defAdmin();const d=today();A.exento=A.exento||{};if(on)A.exento[d]=1;else delete A.exento[d];push('admin');emit()}
function ackFrisk(d){if(role!=='kid')return;K=K||defKid();K.friskDay=d;push('kid')}
function seenWelcome(){if(role!=='kid')return;K=K||defKid();K.welcome=1;push('kid')}
function newRacha(){if(role!=='kid'||!(aOK&&kOK)&&mode!=='local')return null;K=K||defKid();const a=A||defAdmin();
 const rs=a.log.filter(r=>r.res==='racha');const last=rs.reduce((m,r)=>r.date>m?r.date:m,'');
 if(K.seenRacha==null){K.seenRacha=last;push('kid');return null}
 const nw=rs.filter(r=>r.date>K.seenRacha);if(!nw.length)return null;const r=nw[nw.length-1];return{n:parseInt(r.n.replace(/\D/g,''),10)||0,c:nw.reduce((s,x)=>s+x.coins,0),max:last}}
function ackRacha(max){if(role!=='kid')return;K=K||defKid();K.seenRacha=max;push('kid')}
function addCastNow(reason){if(role!=='admin')return;A=A||defAdmin();addCast(String(reason||'Castigo').slice(0,120));push('admin');emit()}
function castItem(op,it){if(role!=='admin')return;A=A||defAdmin();A.castList=castListOf(A);
 if(op==='add'){const n=String(it.n||'').trim().slice(0,120);if(!n)return;A.castList.push({id:Date.now(),n,i:it.i||'hojas'})}
 else if(op==='del')A.castList=A.castList.filter(c=>c.id!==it.id);
 push('admin');emit()}
function suggest(t){if(role!=='kid')return false;t=String(t||'').trim().slice(0,120);if(!t)return false;K=K||defKid();K.sug=K.sug||[];
 K.sug.push({id:uid('s'),t,at:Date.now(),date:today()});if(K.sug.length>60)K.sug=K.sug.slice(-60);push('kid');emit();return true}
function sugSet(id,st,p){if(role!=='admin')return false;A=A||defAdmin();A.sugSt=A.sugSt||{};
 if(st==='aprobado'){const price=parseInt(p.price,10);if(!(price>0)||!p.n)return false;A.seq=(A.seq||100)+1;
  A.prizes.push({id:A.seq,n:String(p.n).slice(0,120),i:p.i||'regalo',price,tier:+p.tier||1,on:true});
  A.sugSt[id]={st,price,tier:+p.tier||1,pid:A.seq,n:String(p.n).slice(0,120),at:Date.now()}}
 else A.sugSt[id]={st,at:Date.now(),note:p&&p.note?String(p.note).slice(0,120):''};
 push('admin');emit();return true}
function setAdaptStart(ds){if(role!=='admin')return;A=A||defAdmin();A.adapt=ds?{start:ds}:null;push('admin');emit()}
function ackNotices(){if(role!=='kid')return;K=K||defKid();K.seenNoticeAt=Date.now();if(A&&A.msg)K.msgReadAt=A.msg.at;push('kid');emit()}
function setSeen(l){if(role!=='kid')return;K=K||defKid();K.seenLvl=l;push('kid')}
function resetAdmin(){if(role!=='admin')return;const pin=A&&A.cfg?A.cfg.pin:'1234';A=defAdmin();A.cfg.pin=pin;A.lastClosed=today();
 const k=K||defKid();k.req.forEach(r=>A.rst[r.id]={st:'rechazado',at:today()});k.inbox.forEach(m=>A.inboxDel[m.id]=1);push('admin');emit()}
window.CORE={ajustar,newGifts,ackGifts,ackFrisk,RACHA,nextRacha,goalInfo:(s,list)=>goalInfo(A||defAdmin(),list,s.day,x=>s.st[x.id]==='ok'),seenWelcome,newRacha,ackRacha,FALTAS,FALTA_LVL,COMBO,isOpt:(t,ds)=>isOpt(A||defAdmin(),t,ds||today()),addFalta,anularFalta,setPedido,setExento,markWin,addCastNow,castItem,suggest,sugSet,EXTRA,weekStart,DEF_CAST,val,pen,TIERS,CASTIGOS,STAGES,stageFor:ds=>stageFor(A||defAdmin(),ds),closeOf:ds=>closeOf(A||defAdmin(),ds),addAviso,quitarAviso,setCast,delCast,setAdaptStart,ackNotices,BG_LVL,bgBest,newLosses,ackLosses,init,load,save,mark,approve,reject,addXP,request,redeemSet,bgOpen,available,reserved,sendMsg,seen,setSeen,resetAdmin,
 isReady:()=>!!(S&&S.ready),mode:()=>mode,BGS,KEY,VAL,PEN,DIF,BLK,DAYS,XPL,NAMES,IC,icon,today,ymd,parse,lvl,tasksFor,todayTasks};
})();
