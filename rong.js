// Tấm hình cử động của từng con rồng: "d" cho đảo (đi 10, bay 10, thở 16, vui 12), "t" cho cảnh lớn (thở 16, ra đòn 14)
const Rg = (() => {
  let all = null; const C = {}, KIND = { d: [8, 6], t: [6, 5], n: [6, 5] }, IDLE = { d: 20, t: 0, n: 0 }, ACT = { d: 36, t: 16, n: 16 }, NACT = { d: 12, t: 14, n: 14 };
  const get = (k, m) => { const id = k + '-' + m; return C[id] ??= (async () => { const j = (all ??= fetch('rong/meta.json').then(r => { if (!r.ok) throw 0; return r.json(); })).then(x => x[k]); const u = `rong/${id}.webp`, im = new Image(); im.src = u; const [meta] = await Promise.all([j, im.decode()]); return (C[id].v = { url: `url("${u}")`, meta, m, c: KIND[m][0], r: KIND[m][1], im }); })().catch(e => { delete C[id]; all = null; throw e; }); };
  const now = (k, m) => C[k + '-' + m]?.v;
  const pos = (e, s, f) => { if (e._f === f) return; e._f = f; e.style.backgroundPosition = `${(f % s.c) * 100 / (s.c - 1)}% ${Math.floor(f / s.c) * 100 / (s.r - 1)}%`; };
  const wear = (e, s) => { e.style.backgroundImage = s.url; e.style.backgroundSize = `${s.c * 100}% ${s.r * 100}%`; e._f = -1; };
  // Hình động đặt trong trang: <i class="an" data-k>
  setInterval(() => { if (document.hidden) return; const t = performance.now(); document.querySelectorAll('.an[data-k]').forEach(e => { const m = e.dataset.k.endsWith('-nhi') ? 'd' : 't', s = now(e.dataset.k, m); if (!s) { if (!e._w) { e._w = 1; get(e.dataset.k, m).catch(() => {}); } return; } if (e._u !== s) { e._u = s; e.className = 'an on'; e.style.setProperty('--dx', (50 - s.meta.I.ox * 100) * .55 + '%'); wear(e, s); e._t = t; e._n = 2600 + Math.random() * 3500; } if (e._a == null && t - e._t > e._n) { e._a = 0; } if (e._a != null) { pos(e, s, ACT[m] + Math.floor(e._a)); if ((e._a += .72) >= NACT[m]) { e._a = null; e._t = t; e._n = 5000 + Math.random() * 6000; } } else pos(e, s, IDLE[m] + Math.floor(t / 118 + (e._o ??= Math.random() * 16)) % 16); }); }, 50);
  const roar = e => { if (e && e._a == null) e._a = 0; };
  return { get, now, pos, wear, IDLE, ACT, NACT, roar };
})();
