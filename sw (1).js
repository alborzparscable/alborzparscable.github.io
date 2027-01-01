// باز شدن سایت بدون اینترنت
const C = 'anbar-v1';
const FILES = ['./', 'https://cdn.tailwindcss.com/', 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => Promise.allSettled(FILES.map(u => fetch(u, { mode: u === './' ? 'same-origin' : 'no-cors' }).then(r => c.put(u, r))))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.url.includes('script.google')) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; });
    const hit = await c.match(req);
    if (!hit) return net;
    return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), 4000))]);
  })());
});
