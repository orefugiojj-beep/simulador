'use strict';
const PRE='simulador-',V=PRE+'f42e392c4146',F=["./abrir.css","./abrir.js","./archivo.woff2","./conteudo.bin","./icone-180.png","./icone-192.png","./icone-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true})||fetch(r)))});
