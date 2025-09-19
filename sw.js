const VERSION='fq-v9.3.3';
const APP_SHELL=['./','./index.html','./styles.css','./app.js','./offline.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/logo-fouquets.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(APP_SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k))))).then(()=>self.clients.claim())});
async function swr(req){const cache=await caches.open(VERSION);const cached=await cache.match(req);const net=fetch(req).then(res=>{cache.put(req,res.clone());return res}).catch(()=>null);return cached||net||caches.match('./offline.html')}
async function netFirst(req){try{const res=await fetch(req);const cache=await caches.open(VERSION);cache.put(req,res.clone());return res}catch(e){const cache=await caches.open(VERSION);const cached=await cache.match(req);return cached||caches.match('./offline.html')}}
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);const same=url.origin===location.origin;if(!same&&/script\.google\.com/.test(url.hostname)){e.respondWith(netFirst(e.request));return}if(e.request.destination==='document'){e.respondWith(netFirst(e.request));return}e.respondWith(swr(e.request))});
