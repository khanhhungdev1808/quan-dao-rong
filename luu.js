// Bản dự phòng: chép bản lưu sang IndexedDB, giữ bản mới nhất và 7 ngày gần nhất. Cứu được khi bản lưu chính hỏng hoặc người chơi lỡ tay nhập nhầm bản khác.
// Không cứu được khi xóa toàn bộ dữ liệu trang, lúc đó cần tệp hoặc mã đã cất ở ngoài
const Kho = (() => {
  let db = null; const mo = () => db ??= new Promise((z, j) => { const r = indexedDB.open('quan-dao-rong', 1); r.onupgradeneeded = () => r.result.createObjectStore('luu'); r.onsuccess = () => z(r.result); r.onerror = () => { db = null; j(r.error); }; });
  const lam = async (kieu, f) => { const d = await mo(); return new Promise((z, j) => { const t = d.transaction('luu', kieu), q = f(t.objectStore('luu')); t.oncomplete = () => z(q?.result); t.onerror = t.onabort = () => j(t.error); }); };
  let cu = '', luc = 0;
  const cat = async (s, ngay) => { if (s === cu || performance.now() - luc < 20000 && cu) return; cu = s; luc = performance.now(); try { await lam('readwrite', o => { o.put({ s, t: Date.now() }, 'moi'); return o.put({ s, t: Date.now() }, 'n' + ngay); }); const K = (await lam('readonly', o => o.getAllKeys())).filter(k => k[0] === 'n').sort(); if (K.length > 7) await lam('readwrite', o => { let r; for (const k of K.slice(0, -7)) r = o.delete(k); return r; }); } catch {} };
  const ds = async () => { try { const K = await lam('readonly', o => o.getAllKeys()), R = []; for (const k of K) { const v = await lam('readonly', o => o.get(k)); if (v?.s) R.push({ k, ...v }); } return R.sort((a, b) => b.t - a.t); } catch { return []; } };
  return { cat, ds, ben: () => navigator.storage?.persist?.().catch(() => false) };
})();
