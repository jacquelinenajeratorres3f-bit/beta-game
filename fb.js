// Conexión de Beta Game con Firebase (reemplaza la base de datos de Claude).
// Debe cargarse después de los SDK de Firebase y antes de core.js.
(function(){
const CONFIG={
  apiKey:"AIzaSyCHXCSP_b7vCNAFvxfKhH28TdA4WcRmJ_E",
  authDomain:"beta-game-11768.firebaseapp.com",
  projectId:"beta-game-11768",
  storageBucket:"beta-game-11768.firebasestorage.app",
  messagingSenderId:"933163861062",
  appId:"1:933163861062:web:f9bcba78cf4e0a94e4f647"
};
const ADMIN_UID='NIiqnV8Dq3Y2NQTLr6GkcWwH3BY2'; // Jacqueline
const KID_UID='69dseHynilf3QCCo3YW0UNQ6P3F2';   // Vanessa

// Datos iniciales del panel (se usan solo si la base de datos está vacía)
window.SEED_ADMIN={adapt:{start:'2026-12-25'},lastClosed:'2026-12-24'};

firebase.initializeApp(CONFIG);
const auth=firebase.auth(),fs=firebase.firestore();
try{fs.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}

let resolveDb;const dbReady=new Promise(r=>resolveDb=r);
const wrap={doc(path){const ref=fs.doc(path);return{
  set:data=>ref.set(data),
  onSnapshot:(cb,err)=>ref.onSnapshot({includeMetadataChanges:true},snap=>cb({exists:snap.exists,metadata:snap.metadata,data:()=>snap.data()}),err)
 }}};
window.claude={use:async n=>n==='db'?dbReady:null,signOut:()=>auth.signOut().then(()=>{try{localStorage.removeItem('perfil');sessionStorage.clear()}catch(e){}location.href='index.html'})};

// ----- pantalla de inicio de sesión
const css=`#fblog{position:fixed;inset:0;z-index:999;display:none;place-items:center;background:radial-gradient(ellipse at 50% 40%,#0a2560,#020a24 70%);padding:20px;font-family:system-ui,sans-serif;color:#eef3ff}
#fblog.on{display:grid}
#fblog form{width:min(400px,100%);background:#0b1a4a;border:4px solid #000;box-shadow:inset 0 0 0 3px #3fa8ff,8px 8px 0 #000;padding:22px}
#fblog h1{font:18px/1.4 'Press Start 2P',monospace;margin:0 0 6px;color:#7fd0ff;text-align:center;text-shadow:3px 3px 0 #000}
#fblog p{margin:0 0 18px;text-align:center;font-size:14px;color:#b9c8f0}
#fblog label{display:block;font-size:14px;margin:10px 0 6px}
#fblog input{width:100%;box-sizing:border-box;padding:12px;font-size:16px;border:3px solid #000;min-height:50px}
#fblog button{width:100%;margin-top:18px;min-height:54px;font:12px 'Press Start 2P',monospace;border:3px solid #000;background:#36d35a;color:#000;cursor:pointer;box-shadow:inset 0 -4px 0 #1f8a37}
#fblog .err{min-height:20px;margin-top:12px;color:#ff8a8a;font-size:14px;text-align:center}`;
function ui(){if(document.getElementById('fblog'))return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
 const d=document.createElement('div');d.id='fblog';d.innerHTML=`<form autocomplete="on"><h1>BETA GAME</h1><p>Inicia sesión para entrar</p>
 <label for="fbe">Correo</label><input id="fbe" type="email" autocomplete="username" required>
 <label for="fbp">Contraseña</label><input id="fbp" type="password" autocomplete="current-password" required>
 <button type="submit">Entrar</button><div class="err" id="fberr" role="alert"></div></form>`;document.body.append(d);
 d.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const b=d.querySelector('button');b.disabled=true;document.getElementById('fberr').textContent='';
  try{await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);await auth.signInWithEmailAndPassword(document.getElementById('fbe').value.trim(),document.getElementById('fbp').value)}
  catch(err){document.getElementById('fberr').textContent=/network/i.test(err.code||'')?'Sin internet. Revisa la conexión.':'Correo o contraseña incorrectos.'}
  b.disabled=false})}
function showLogin(on){const go=()=>{ui();document.getElementById('fblog').classList.toggle('on',on)};document.body?go():addEventListener('DOMContentLoaded',go)}

let started=false;
auth.onAuthStateChanged(u=>{
 if(!u){showLogin(true);return}
 if(u.uid!==ADMIN_UID&&u.uid!==KID_UID){showLogin(true);document.getElementById('fberr')&&(document.getElementById('fberr').textContent='Esta cuenta no tiene acceso.');auth.signOut();return}
 showLogin(false);
 const want=u.uid===ADMIN_UID?'admin':'nina';let cur=null;try{cur=localStorage.getItem('perfil')}catch(e){}
 if(!cur||(want==='nina'&&cur!=='nina')){try{localStorage.setItem('perfil',want)}catch(e){}}
 const page=location.pathname.split('/').pop()||'index.html';
 // la niña nunca entra al panel; la administradora va directo a su panel
 if(want==='nina'&&page==='admin.html'){location.replace('index.html');return}
 if(want==='admin'&&!cur&&page==='index.html'&&location.hash!=='#ver'){location.replace('admin.html');return}
 const p=document.getElementById('perfil');if(p)p.classList.remove('on');
 if(!started){started=true;resolveDb(wrap)}
});

// instalación como app
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
