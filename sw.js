/* Guarda o site inteiro no aparelho: abre na hora e funciona sem internet.
   A versão muda sozinha a cada publicação (montar.py). */
const PRE='cor-na-estrada-',V=PRE+'fc70328a1d',ARQ=["./", "jogo.css", "web.css", "jogo.js", "web.js", "overpass.woff2", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-mascara-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('./'):Response.error()))))});
