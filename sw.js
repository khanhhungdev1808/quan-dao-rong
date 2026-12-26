// Giữ sẵn hình và mã trên máy người chơi: lần sau mở gần như tức thì, mất mạng vẫn chơi được.
// Mỗi lần mở trang, so danh sách mã băm tep.json: tệp nào đổi thì bỏ bản cũ trước khi trang tải, nên không bao giờ trộn hình cũ với mã mới.
const K = 'quan-dao-rong', goc = self.registration.scope, dc = p => new URL(p, goc).href;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const sach = u => { const x = new URL(u); x.search = ''; x.hash = ''; return x.href; };
const han = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(j, ms, Error('chậm')))]);
const moTrang = async () => {
  const c = await caches.open(K);
  try {
    const [t, m] = await han(Promise.all([fetch(goc, { cache: 'no-cache' }), fetch(dc('tep.json'), { cache: 'no-cache' })]), 6000);
    if (!t.ok || !m.ok) throw 0;
    const moi = await m.clone().json(), cu = await (await c.match(dc('tep.json')))?.json() || {};
    await Promise.all((await c.keys()).map(r => { const f = r.url.slice(goc.length); return f && f !== 'tep.json' && moi[f] !== cu[f] ? c.delete(r) : 0; }));
    await c.put(dc('tep.json'), m); await c.put(goc, t.clone()); return t;
  } catch { return await c.match(goc) || fetch(goc); }
};
const layTep = async r => {
  const c = await caches.open(K), k = sach(r.url), co = await c.match(k); if (co) return co;
  const x = await fetch(k, { cache: 'no-cache' }); if (x.status === 200) c.put(k, x.clone()).catch(() => {}); return x;
};
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(goc) || r.headers.has('range')) return;
  if (r.mode === 'navigate') { const p = sach(r.url); if (p === goc || p === dc('index.html')) e.respondWith(moTrang()); return; }
  if (sach(r.url) === dc('tep.json') || sach(r.url) === dc('sw.js')) return;
  e.respondWith(layTep(r));
});
