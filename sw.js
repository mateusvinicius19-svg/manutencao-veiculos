// Abre sem internet: tenta a rede (sem cópia velha do navegador) e, se falhar, usa a cópia guardada. As fontes vêm primeiro da cópia.
const C='carros-6',BASE=['./','manifest.webmanifest','icone-v3-192.png','icone-v3-512.png',...['prata','branco','preto','cinza','vermelho','vinho','azul','verde','amarelo','bege'].map(c=>`carros/${c}.webp`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carros-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&u.origin!==location.origin)return;
  const save=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r};
  e.respondWith(font?caches.match(e.request).then(h=>h||fetch(e.request).then(save)):fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request).then(h=>h||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
