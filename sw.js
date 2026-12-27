/* 把網站本體存在手機裡，沒網路也打得開。資料的離線由 Firebase 自己處理，這裡不碰。
   版本號由 build.mjs 依檔案內容自動產生，內容有變才會更新。 */
const V = 'trip-ff1670402f', FILES = ["./","app.js","config.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","photos/airport.jpg","photos/bamboo.jpg","photos/castle.jpg","photos/deer.jpg","photos/garden.jpg","photos/gold.jpg","photos/neon.jpg","photos/river.jpg","photos/stage.jpg","photos/station.jpg","photos/street.jpg","photos/temple.jpg","photos/torii.jpg","styles.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
/* 只刪自己的舊版；同一個網域下還有其他網頁，不能動到它們的快取 */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^trip-[0-9a-f]{10}$/.test(x) && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const net = (r, ms) => new Promise((ok, no) => { const t = setTimeout(no, ms); fetch(r).then(x => { clearTimeout(t); x.ok ? ok(x) : no(); }, e => { clearTimeout(t); no(e); }); });
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(caches.open('trip-fonts').then(async c => { const h = await c.match(r); const f = fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; }); if (h) { f.catch(() => {}); return h; } return f; })); return; }
  if (u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') { e.respondWith(net(r, 3000).catch(() => caches.open(V).then(c => c.match('index.html')))); return; }
  e.respondWith(caches.open(V).then(async c => await c.match(r, { ignoreSearch: true }) || fetch(r))); });
