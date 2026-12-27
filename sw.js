const C = 'desenha-passo-a-passo-v3';
const ARQUIVOS = [
 "./",
 "index.html",
 "manifest.json",
 "icon.svg",
 "icon-192.png",
 "icon-512.png",
 "desenhos/borboleta/final.webp",
 "desenhos/borboleta/passo-1.webp",
 "desenhos/borboleta/passo-2.webp",
 "desenhos/borboleta/passo-3.webp",
 "desenhos/borboleta/passo-4.webp",
 "desenhos/borboleta/passo-5.webp",
 "desenhos/borboleta/passo-6.webp",
 "desenhos/cachorro/final.webp",
 "desenhos/cachorro/passo-1.webp",
 "desenhos/cachorro/passo-2.webp",
 "desenhos/cachorro/passo-3.webp",
 "desenhos/cachorro/passo-4.webp",
 "desenhos/cachorro/passo-5.webp",
 "desenhos/cachorro/passo-6.webp",
 "desenhos/coruja/final.webp",
 "desenhos/coruja/passo-1.webp",
 "desenhos/coruja/passo-2.webp",
 "desenhos/coruja/passo-3.webp",
 "desenhos/coruja/passo-4.webp",
 "desenhos/coruja/passo-5.webp",
 "desenhos/coruja/passo-6.webp",
 "desenhos/dinossauro/final.webp",
 "desenhos/dinossauro/passo-1.webp",
 "desenhos/dinossauro/passo-2.webp",
 "desenhos/dinossauro/passo-3.webp",
 "desenhos/dinossauro/passo-4.webp",
 "desenhos/dinossauro/passo-5.webp",
 "desenhos/dinossauro/passo-6.webp",
 "desenhos/flor/final.webp",
 "desenhos/flor/passo-1.webp",
 "desenhos/flor/passo-2.webp",
 "desenhos/flor/passo-3.webp",
 "desenhos/flor/passo-4.webp",
 "desenhos/flor/passo-5.webp",
 "desenhos/foguete/final.webp",
 "desenhos/foguete/passo-1.webp",
 "desenhos/foguete/passo-2.webp",
 "desenhos/foguete/passo-3.webp",
 "desenhos/foguete/passo-4.webp",
 "desenhos/foguete/passo-5.webp",
 "desenhos/foguete/passo-6.webp",
 "desenhos/gato/final.webp",
 "desenhos/gato/passo-1.webp",
 "desenhos/gato/passo-2.webp",
 "desenhos/gato/passo-3.webp",
 "desenhos/gato/passo-4.webp",
 "desenhos/gato/passo-5.webp",
 "desenhos/gato/passo-6.webp",
 "desenhos/gato/passo-7.webp",
 "desenhos/peixe/final.webp",
 "desenhos/peixe/passo-1.webp",
 "desenhos/peixe/passo-2.webp",
 "desenhos/peixe/passo-3.webp",
 "desenhos/peixe/passo-4.webp",
 "desenhos/peixe/passo-5.webp",
 "desenhos/peixe/passo-6.webp"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const cp = r.clone();
      caches.open(C).then(c => c.put(e.request, cp));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
