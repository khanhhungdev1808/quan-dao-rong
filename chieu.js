// Diễn chiêu trong trận: mỗi rồng một bài riêng. Tệp này chỉ lo hình, không đổi kết quả trận.
// Bài của một con: { T: giây tới lúc trúng, than: cử động của chính nó, nang: hất đối thủ lên, m: các lớp hình, h: hình của từng nhát ở chiêu nhiều nhát }
// Một lớp hình: [kiểu, tranh, cỡ so với rồng, { tuỳ chọn }]. Tranh thêm #RRGGBB thì được nhuộm màu đó, sáng tối giữ nguyên
// Kiểu mới nằm ở BAI bên dưới, kiểu cũ (moc roi bay dam luot troi mua dan dom ngoam chem toa cot toi lan) nằm trong dienCh ở game.js
// N: những gì game.js cho mượn (N.G là trận đang chạy)
const taoChieu = N => {
const { Fx, cho, ve_, tr6, em6, gp, R6, an6, dat6, rung6, hT, els } = N;
const _nua = k => Math.sin(Math.min(1, Math.max(0, k)) * Math.PI), _mem = k => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };
const BAI = {
  // nổ ngay chỗ trúng. tre: con sau trúng muộn hơn con trước
  no: (c, n, co, O) => c.L.forEach((t, i) => { const b = cho(t).b; for (let j = 0; j < (O.n || 1); j++) { const g0 = O.thang ? 0 : R6(-.5, .5), x = j ? R6(-1, 1) * t.sz : 0, y = j ? R6(-1, 1) * t.sz : 0; Fx.add(O.d || .5, k => ve_(n, b[0] + x, b[1] + y, t.sz * co * (.35 + .75 * em6(k * 3)), { goc: g0 + k * (O.xoay ?? .3), mo: gp((1 - k) * 2.2) }), c.T + i * (O.tre || 0) + j * .1 + (O.t || 0)); } }),
  // dấu trên mặt sân. giua: một dấu lớn cho cả nhóm
  dat: (c, n, co, O) => { for (const t of O.minh ? [c.u] : O.giua ? [{ x: c.tam[0], y: c.tam[1], sz: c.z }] : c.L) Fx.add(O.d || 1.15, k => ve_(n, t.x, t.y + t.sz * .15, t.sz * co * (.45 + .55 * em6(k * 5)) * (1 + .03 * Math.sin(k * 30)), { mo: gp(k * 8) * gp((1 - k) * 2.6) * (O.mo ?? 1) }), O.t ?? c.T - .16, { lo: 1 }); },
  // linh thú hiện ra sau lưng rồi lao tới
  trieu: (c, n, co, O) => { const N = O.n || 1; for (let i = 0; i < N; i++) { const x0 = c.a.a[0] - c.d * c.z * .8, y0 = c.a.a[1] - c.z * (O.cao ?? 4.4) + (i - (N - 1) / 2) * c.z * 2.4, x1 = c.tam[0] + (N > 1 ? (i - (N - 1) / 2) * c.z * 1.4 : 0), y1 = c.tam[1] - c.z * 2 + (i - (N - 1) / 2) * c.z * .8, w = c.z * co, lat = x1 >= x0 ? -1 : 1, D = c.T + .24; Fx.add(D, k => { const s = k * D, p = .3 + i * .05, q = s < p ? 0 : ((s - p) / (c.T - p)) ** 2, r = Math.min(q, 1.25); ve_(n, x0 + (x1 - x0) * r, y0 + (y1 - y0) * r - _nua(r) * c.z * (O.cung || 0), w * (s < p ? .55 + .45 * em6(s / p) + (O.gam ? .05 * Math.sin(s * 90) : 0) : 1 + .15 * r), { sx: lat, goc: (O.nhun ? Math.sin(s * 22) * .1 : 0) * lat, mo: gp(s * 6) * gp((D - s) * 5) }); }, i * .07); } if (O.gam) for (let j = 0; j < 3; j++) Fx.ring(c.a.a[0], c.a.a[1] - c.z * 4, 10, c.z * 6, O.gam, 8, .42, .12 + j * .1); },
  // vật bay vòng quanh đối thủ rồi siết vào giữa
  xoan: (c, n, co, O) => { for (const t of c.L) { const b = cho(t).b, N = Math.ceil((O.n || 6) * (c.L.length > 3 ? .6 : 1) * c.it); for (let i = 0; i < N; i++) { const p = i / N * 6.283; Fx.add(c.T, k => { const q = _mem(k), r = t.sz * (O.r || 4.4) * (1 - q * .92), g = p + q * (O.v || 7); ve_(n, b[0] + Math.cos(g) * r, b[1] + Math.sin(g) * r * .62, t.sz * co * (1 - q * .4), { goc: O.dung ? 0 : g + 1.57, mo: gp(k * 6) * (1 - q * .15) }); }, .02 + i * .012); } } },
  // vật lượn quanh đồng đội rồi bay lên, dùng cho chiêu trợ giúp
  vay: (c, n, co, O) => c.L.forEach((t, j) => { const N = Math.ceil((O.n || 4) * c.it) || 1; for (let i = 0; i < N; i++) { const p = i / N * 6.283; Fx.add(O.d || 1, k => { const g = p + k * (O.v || 6), r = t.sz * (O.r || 2.4) * (1 - k * .3); ve_(n, t.x + Math.cos(g) * r, t.y - t.sz * .4 - k * t.sz * (O.len ?? 3.6) + Math.sin(g) * r * .34, t.sz * co * (.8 + .2 * Math.sin(g)), { goc: O.xoay ? g * .6 : Math.sin(g) * .2, mo: gp(k * 6) * gp((1 - k) * 3.5) }); }, c.T - .3 + j * .06 + i * .02); } }),
  // mọc nối nhau thành hàng từ chân mình tới đối thủ
  hang: (c, n, co, O) => { const dich = O.moi ? c.L : [{ x: c.tam[0], y: c.tam[1], sz: c.z }], N = O.n || 5; for (const t of dich) for (let i = 0; i < N; i++) { const q = (i + 1) / N, s = .22 + (q - .22) * 1, x = c.u.x + (t.x - c.u.x) * s + (i % 2 ? 1 : -1) * c.z * .35 * (1 - q), y = c.u.y + (t.y - c.u.y) * s, w = t.sz * co * (.55 + .45 * q); Fx.add(O.d || .6, k => { const p = em6(k * 6), r = k > .62 ? (1 - k) / .38 : 1; ve_(n, x, y + t.sz * .5, w * (.8 + .2 * p), { ny: .93, sy: p * (O.rut ? r : 1), mo: r, sx: i % 2 ? -1 : 1 }); }, c.T * q - .1); } },
  // mọc thành vòng quanh chân
  vongmoc: (c, n, co, O) => { for (const t of c.L) { const N = O.n || 6, V = Array.from({ length: N }, (_, i) => i / N * 6.283 + .5).sort((a, b) => Math.sin(a) - Math.sin(b)); V.forEach((g, i) => { const sau = Math.sin(g) < 0, x = t.x + Math.cos(g) * t.sz * (O.r || 2.3), y = t.y + Math.sin(g) * t.sz * (O.r || 2.3) * .42; Fx.add(O.d || .95, k => { const p = em6(k * 7), r = k > .74 ? (1 - k) / .26 : 1; ve_(n, x, y + t.sz * .4, t.sz * co * (sau ? .85 : 1), { ny: .94, sy: p * r * (1 + .04 * Math.sin(k * 26 + i)), sx: Math.cos(g) > 0 ? 1 : -1, goc: -Math.cos(g) * (O.nga ?? .22) * em6(k * 3), mo: Math.min(1, r * 1.4) }); }, c.T - .3 + i * .035, sau ? { lo: 1 } : {}); }); } },
  // vật lớn rơi thẳng xuống, nảy một cái rồi mới tan
  sap: (c, n, co, O) => c.L.forEach((t, i) => { const w = t.sz * co, dl = c.T - .3 + i * (O.tre ?? .07), Y = t.y + t.sz * (O.y ?? .5); Fx.add(.3, k => ve_(n, t.x, Y - (1 - k ** 3) * (N.G ? N.G.H * .55 : 260), w, { ny: .93, mo: gp(k * 5), goc: (1 - k) * (O.xoay || 0) }), dl); Fx.add(O.d || .75, k => { const e = Math.exp(-k * 7) * Math.cos(k * 24) * .24; ve_(n, t.x, Y, w, { ny: .93, sx: 1 + e, sy: 1 - e, mo: gp((1 - k) * 3) }); }, dl + .3); Fx.at(dl + .3, () => N.G && (Fx.dust(t.x, t.y, 5, t.sz * 2.6), rung6(1))); }),
  // ném đi rồi quay về tay
  bum: (c, n, co, O) => { const N = O.n || 1; c.L.forEach((t, v) => { for (let i = 0; i < N; i++) { const b = cho(t).b, a = c.a.m, s = i % 2 ? -1 : 1, g0 = v * 1.3 + i, cg = (O.cung ?? 4) * R6(.6, 1.3); Fx.add(c.T * 2 - .1, k => { const di = k < .5, q = di ? _mem(k * 2) : 1 - _mem(k * 2 - 1); ve_(n, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + (di ? -1 : 1) * s * _nua(q) * c.z * cg, t.sz * co, { goc: g0 + c.d * k * (O.v || 26), mo: gp(k * 10) * gp((1 - k) * 8) }); }, .05 + i * .08 + v * .02); } }); },
  // nhiều lưỡi vây quanh, chĩa vào giữa rồi cùng lao vào
  hoitu: (c, n, co, O) => c.L.forEach((t, j) => { const b = cho(t).b, N = Math.max(3, Math.ceil((O.n || 7) * (c.L.length > 3 ? .7 : 1))); for (let i = 0; i < N; i++) { const p = i / N * 6.283 - 1.57, D = c.T + .1; Fx.add(D, k => { const s = k * D, q = s < c.T * .62 ? 0 : ((s - c.T * .62) / (c.T * .38)) ** 2, r = t.sz * (O.r || 5.4) * (1 + .12 * (1 - em6(s * 5))) * (1 - Math.min(1, q) * .86); ve_(n, b[0] + Math.cos(p) * r, b[1] + Math.sin(p) * r * .8, t.sz * co, { goc: p + (O.goc || 0), mo: gp((s - i * .03) * 9) * gp((D - s) * 12) }); }, j * .03); } }),
  // dải lụa trôi ngang cả đội
  dai: (c, n, co, O) => { for (let i = 0; i < 3; i++) Fx.add(1.3, k => { const w = c.z * co * (1 - i * .16); ve_(n, c.tam[0] + (k - .5) * c.z * 5 * (i % 2 ? -1 : 1), c.tam[1] - c.z * (4.6 - i * 1.9) + Math.sin(k * 7 + i * 2) * c.z * .8, w, { sx: i % 2 ? -1 : 1, sy: .8 + .3 * Math.sin(k * 9 + i), goc: Math.sin(k * 5 + i) * .08, mo: gp(k * 5) * gp((1 - k) * 4) * .85 }); }, .02 + i * .09, i ? {} : { lo: 1 }); },
  // hoa nở xoè dưới chân
  hoa: (c, n, co, O) => c.L.forEach((t, i) => Fx.add(O.d || 1.15, k => { const p = em6(k * 3.4), y = t.y + t.sz * (O.y ?? .7); ve_(n, t.x, y - (O.len || 0) * k * t.sz, t.sz * co * (.2 + .8 * p + .07 * Math.sin(k * 14) * (1 - k)), { ny: O.ny ?? .72, sy: .55 + .45 * p, goc: (1 - p) * (O.xoay ?? .8), mo: gp(k * 7) * gp((1 - k) * 3.4) }); }, c.T - .34 + i * (O.tre ?? .07), O.tren ? {} : { lo: 1 })),
  // hút từ đối thủ về mình sau khi trúng
  ve: (c, n, co, O) => { for (const t of c.L) { const b = cho(t).b, N = Math.ceil((O.n || 5) * c.it / Math.max(1, c.L.length / 2)); for (let i = 0; i < N; i++) { const s = R6(-1, 1); Fx.add(.6, k => { const q = _mem(k); ve_(n, b[0] + (c.a.b[0] - b[0]) * q, b[1] + (c.a.b[1] - b[1]) * q + s * _nua(q) * c.z * 3.4, t.sz * co * (1 - q * .45), { goc: O.dung ? 0 : k * 5, mo: gp(k * 7) * gp((1 - k) * 6) }); }, c.T + .06 + i * .06); } } },
  // xoè như nan quạt sau lưng rồi từng cái lao đi
  chin: (c, n, co, O) => { const N = O.n || 9; for (let i = 0; i < N; i++) { const t = c.L[i % c.L.length], b = cho(t).b, p = -2.9 + i / (N - 1) * 2.66, x0 = c.a.a[0] + Math.cos(p) * c.z * 4.2, y0 = c.a.a[1] - c.z * 2 + Math.sin(p) * c.z * 3.6, x = R6(-.8, .8) * t.sz, y = R6(-.9, .9) * t.sz, no = c.T + (i - N / 2) * .035, D = no + .02; Fx.add(D, k => { const s = k * D, p2 = no * .55, q = s < p2 ? 0 : _mem((s - p2) / (no - p2)); ve_(n, x0 + (b[0] + x - x0) * q, y0 + (b[1] + y - y0) * q - _nua(q) * c.z * 1.6, c.z * co * (s < p2 ? em6((s - i * .02) * 5) : 1), { sx: O.lat && c.d > 0 ? -1 : 1, goc: O.xoay ? s * 9 + i : Math.sin(s * 9 + i) * .18, mo: gp((s - i * .02) * 8) }); }, 0); } },
  // trống lơ lửng bên mình, mỗi nhịp toả một vòng
  trong: (c, n, co, O) => { const x = c.a.a[0] + c.d * c.z * (O.x ?? 0), y = c.a.a[1] - c.z * (O.cao ?? 6.2), N = O.nhip || 4, D = c.T + (O.them ?? .7); Fx.add(D, k => { const s = k * D, b = s / D * N % 1; ve_(n, x, y, c.z * co * (.92 + .16 * (1 - em6(b * 2.2))), { goc: Math.sin(s * 30) * .05 * (1 - b), mo: gp(s * 6) * gp((D - s) * 5) }); }, 0); for (let i = 0; i < N; i++) Fx.ring(x, y, c.z * 1.4, c.z * (O.vong || 7), O.c || '#FFD84A', 8, .45, i * D / N); },
  // hai bên cùng khép vào
  kep: (c, n, co, O) => { for (const t of c.L) { const b = cho(t).b; for (const h of [-1, 1]) Fx.add(c.T + .22, k => { const s = k * (c.T + .22) / c.T, q = s < .5 ? 0 : ((s - .5) * 2) ** 3, r = t.sz * (5.4 - 4.2 * Math.min(1, q)) + (s < .5 ? Math.sin(s * 40) * 2 : 0); ve_(n, b[0] + h * r, b[1], t.sz * co, { sx: h, goc: h * (O.goc ?? 0) * (1 - Math.min(1, q)), mo: gp(k * 6) * gp((1 - k) * 6) }); }); } },
  // luồng dài phóng từ miệng tới đích, tranh gốc chĩa sang trái
  tia: (c, n, co, O) => { const N = O.n || 1; for (let i = 0; i < N; i++) { const a = c.a.m, y0 = a[1] - c.z * (O.cao || 0) + (i - (N - 1) / 2) * c.z * 1.3, x1 = c.tam[0], y1 = c.tam[1] - c.z * 2.1, g = Math.atan2(y1 - y0, x1 - a[0]), l = Math.hypot(x1 - a[0], y1 - y0) * 1.32, m0 = c.T - .16 + i * .12; Fx.add(m0, k => Fx.glow(a[0], y0, c.z * (2.6 - 1.4 * k) * (.9 + .1 * Math.sin(k * 60)), O.c || '#BFFFE8', k), 0); Fx.add(O.d || .6, k => { const m = tr6(n); if (!m) return; const s = em6(k * 3.6), w = l * (.3 + .7 * s), h = c.z * co * (k > .7 ? (1 - k) / .3 : 1) * (1 + .05 * Math.sin(k * 70)), x = Fx.g; x.save(); x.translate(a[0], y0); x.rotate(g + Math.PI); x.globalAlpha = gp(k * 12) * gp((1 - k) * 4); x.drawImage(m, -w, -h / 2, w, h); x.restore(); }, m0); } },
  // chớp cả sân một nhịp
  chop: (c, n, co) => Fx.flash(n, co, .2, c.T),
};
// Cử động của rồng khi tung chiêu. Trả về khung hình cho animate, [thời gian so với T]
const THAN = {
  bay: (c, z) => [[{ transform: 'none' }, { transform: `translateY(${-z * 3.2}px) scale(1.06)`, offset: .3 }, { transform: `translateY(${-z * 3.5}px) scale(1.08)`, offset: .62 }, { transform: `translate(${c.d * z * .6}px,${-z * 2.6}px)`, offset: .72 }, { transform: 'none' }], 1.6],
  nhay: (c, z) => [[{ transform: 'none' }, { transform: 'scale(1.14,.82)', offset: .12 }, { transform: `translate(${c.d * z * 1.2}px,${-z * 7}px) scale(.94,1.08)`, offset: .42 }, { transform: `translate(${c.d * z * 1.8}px,0) scale(1.22,.76)`, offset: .62 }, { transform: `translate(${c.d * z * 1.8}px,0)`, offset: .78 }, { transform: 'none' }], 1.62],
  lao: (c, z) => { const x = c.tam[0] - c.u.x, y = c.tam[1] - c.u.y; return [[{ transform: 'none' }, { transform: `translate(${-c.d * z * 1.4}px,0) scale(1.08,.92)`, offset: .3 }, { transform: `translate(${x * 1.12}px,${y * 1.05}px) skewX(${-c.d * 14}deg)`, offset: .52 }, { transform: `translate(${x * 1.16}px,${y * 1.05}px)`, offset: .7 }, { transform: 'none' }], 1.95]; },
  an: (c, z) => { const x = c.tam[0] - c.u.x + c.d * z * 2.2, y = c.tam[1] - c.u.y; return [[{ transform: 'none', opacity: 1 }, { transform: 'scale(.7,1.2)', opacity: 0, offset: .2 }, { transform: `translate(${x}px,${y}px) scale(-.8,1.1)`, opacity: 0, offset: .4 }, { transform: `translate(${x}px,${y}px) scale(-1,1)`, opacity: 1, offset: .48 }, { transform: `translate(${x - c.d * z}px,${y}px) scale(-1.06,1)`, opacity: 1, offset: .66 }, { transform: `translate(${x}px,${y}px) scale(-.8,1.1)`, opacity: 0, offset: .78 }, { transform: 'scale(.8,1.1)', opacity: 0, offset: .86 }, { transform: 'none', opacity: 1 }], 1.85]; },
  xoay: (c, z) => [[0, 1, 2, 3, 4, 5, 6].map(i => ({ transform: `translateY(${-Math.sin(i / 6 * Math.PI) * z * 1.8}px) scaleX(${i % 2 ? -1 : 1})` })), 1.7],
  gam: (c, z) => [[{ transform: 'none' }, { transform: 'scale(.94,1.04)', offset: .16 }, { transform: `translate(${c.d * z * .5}px,${-z * .4}px) scale(1.18)`, offset: .34 }, { transform: `translate(${c.d * z * .7}px,0) scale(1.16)`, offset: .5 }, { transform: `translate(${c.d * z * .4}px,${-z * .3}px) scale(1.18)`, offset: .66 }, { transform: 'none' }], 1.6],
  dam: (c, z) => [[{ transform: 'none' }, { transform: `translateY(${-z * 1.6}px) rotate(${-c.d * 9}deg)`, offset: .3 }, { transform: `translateY(0) rotate(${c.d * 5}deg) scale(1.1,.88)`, offset: .6 }, { transform: 'none' }], 1.62],
  lui: (c, z) => [[{ transform: 'none' }, { transform: `translate(${c.d * z * .5}px,0) scale(1.05,.95)`, offset: .44 }, { transform: `translate(${-c.d * z * 2}px,${-z * .4}px) rotate(${-c.d * 8}deg)`, offset: .64 }, { transform: 'none' }], 1.8],
  mua: (c, z) => [[{ transform: 'none' }, { transform: `translate(${-c.d * z}px,${-z}px) rotate(${-c.d * 12}deg)`, offset: .25 }, { transform: `translate(${c.d * z}px,${-z * 1.6}px) rotate(${c.d * 12}deg)`, offset: .5 }, { transform: `translate(${-c.d * z * .5}px,${-z * .6}px) rotate(${-c.d * 7}deg)`, offset: .75 }, { transform: 'none' }], 1.7],
};
const cuDong = c => { const F = THAN[c.C.than]; if (!F) return; const [k, f] = F(c, c.u.sz); if (/lao|an/.test(c.C.than)) c.u.el.style.zIndex = 2000; an6(c.u.mv, k, { duration: c.T * f * 1000, easing: 'ease-in-out' }).then(() => N.G && c.u.hp > 0 && dat6(c.u)); };
const hatLen = c => { for (const t of c.L) if (t !== c.u) an6(t.mv, [{ transform: 'none' }, { transform: `translateY(${-t.sz * c.C.nang}px) rotate(${c.d * 14}deg)`, offset: .45 }, { transform: `translateY(${-t.sz * c.C.nang * .9}px) rotate(${-c.d * 8}deg)`, offset: .6 }, { transform: 'translateY(0) scale(1.1,.86)', offset: .9 }, { transform: 'none' }], { duration: 760, delay: (c.T - .3) * 1000 / (N.G?.sp || 1) }); };

const CH6 = {
  // ---------- 8 rồng cơ bản: hào quang nền dùng tranh của hệ (c)
  lua: { c: 'lua-no', than: 'gam', m: [['luot', 'lua-duoi', 7], ['hang', 'lua-danh', 4.4, { n: 5 }], ['dat', 'x/d-nut', 7], ['moc', 'lua-danh', 5.2], ['no', 'lua-no', 5, { tre: .05 }]] },
  bang: { c: 'bang-ngai', than: 'bay', T: .8, m: [['chop', '#DFF6FF', .35], ['mua', 'bang-tuyet', 1.1, 26], ['dat', 'x/d-bang', 7.4, { d: 1.4 }], ['vongmoc', 'bang-danh', 2.6, { n: 5 }], ['no', 'bang-no', 5.4, { tre: .06 }]] },
  cay: { c: 'cay-dao', than: 'gam', T: .76, m: [['hang', 'cay-danh', 4.2, { n: 5 }], ['xoan', 'cay-canh1', 1, { n: 9 }], ['moc', 'cay-danh', 5.4], ['no', 'x/n-hoa', 5.6]] },
  dat: { c: 'dat-no', than: 'dam', m: [['dat', 'x/d-nut', 13, { giua: 1, d: 1.4 }], ['hang', 'dat-danh', 4.6, { n: 4 }], ['moc', 'dat-danh', 5.4], ['roi', 'dat-da5', 1.8]] },
  sam: { c: 'sam-no', than: 'bay', T: .82, m: [['toi', '24,12,60', .4], ['troi', 'sam-nen', 9, { cao: 6 }], ['chop', '#E9DCFF', .5], ['moc', 'sam-danh', 7.4, { tu: 1 }], ['no', 'x/n-dien#B48CFF', 6]] },
  nuoc: { c: 'nuoc-song', than: 'mua', T: .78, m: [['luot', 'nuoc-song', 12], ['dan', 'nuoc-ca1', 2.6, 5], ['no', 'x/n-nuoc', 6, { thang: 1, xoay: 0, tre: .07 }]] },
  quang: { c: 'quang-vanh', than: 'bay', T: .84, m: [['troi', 'quang-dia', 7, { xoay: 1 }], ['dat', 'x/d-vang', 8, { t: .1, d: 1.5 }], ['cot', '255,214,90', 3], ['mua', 'quang-long1', 1.4, 12], ['no', 'x/n-thanh', 6.4]] },
  am: { c: 'am-canh', than: 'an', T: .86, m: [['toi', '18,4,34', .6], ['dan', 'am-doi1', 2.8, 7], ['dat', 'x/d-tim', 7], ['no', 'x/n-hu', 6, { xoay: 2 }], ['ve', 'am-doi2', 1.6, { n: 4, dung: 1 }]] },
  // ---------- 28 rồng lai
  'cay-lua': { than: 'mua', m: [['hoa', 'x/sen', 6.4, { d: 1.3 }], ['vay', 'cay-canh1#FF7A3C', .9, { n: 7, r: 2.8 }], ['mua', 'cay-canh1#FF9A5A', .9, 14]] },
  'lua-bang': { than: 'mua', T: .74, m: [['luot', 'x/khoi', 11], ['no', 'x/khoi', 5.4, { n: 2, d: 1, tre: .05 }], ['toi', '70,30,60', .3], ['dom', '255,170,90', .9, 18]] },
  'dat-lua': { than: 'dam', T: .8, m: [['xoan', 'x/dungnham', 2.2, { n: 7, r: 5.4, v: 5 }], ['dat', 'x/d-nut', 8.4, { d: 1.5 }], ['moc', 'c/dat-lua', 8, { lo: 1 }], ['no', 'lua-no', 4.4]] },
  'lua-sam': { than: 'bay', T: .7, m: [['toi', '60,14,4', .35], ['roi', 'c/lua-sam-1', 5.2, { xien: 1 }], ['dat', 'x/d-nut', 5.4]], h: ['lua-no', 4.2] },
  'nuoc-lua': { than: 'gam', m: [['moc', 'x/suoi', 6], ['dat', 'x/d-bang#5FD8D0', 5, { mo: .6 }], ['dom', '235,255,250', 1.5, 16], ['vay', 'x/n-nuoc', 1.1, { n: 3, len: 4.4 }]] },
  'quang-lua': { than: 'bay', T: .86, m: [['troi', 'x/matroi', 10, { xoay: .8, cao: 5 }], ['cot', '255,170,40', 3.6], ['dat', 'x/d-nut', 6.4], ['no', 'x/n-thanh#FF9A2A', 6.4]] },
  'lua-am': { than: 'gam', T: .8, m: [['toi', '26,4,36', .4], ['chin', 'x/luaden', 2.4, { n: 7 }], ['xoan', 'x/luaden', 1.6, { n: 5, dung: 1 }], ['no', 'x/n-hu', 5.2], ['ve', 'x/luaden', 1.3, { n: 4, dung: 1 }]] },
  'bang-cay': { than: 'mua', m: [['dat', 'x/d-bang', 6.6, { d: 1.4, mo: .8 }], ['hoa', 'c/bang-cay-1', 5, { ny: .6 }], ['vay', 'c/bang-cay-1', 1.1, { n: 5, xoay: 1 }]] },
  'bang-dat': { than: 'gam', m: [['moc', 'x/laudai', 5.4], ['dat', 'x/d-bang#E3A8F0', 5.2], ['vay', 'x/kinh', .9, { n: 3, xoay: 1 }]] },
  'sam-bang': { than: 'xoay', T: .8, nang: 2.2, m: [['kep', 'c/sam-bang-1', 5.6], ['luot', 'c/sam-bang-1', 8, { lac: 1 }], ['mua', 'bang-tuyet2', 1, 28], ['no', 'bang-no', 4.6]] },
  'nuoc-bang': { than: 'mua', T: .8, m: [['luot', 'nuoc-song#9FE4FF', 11], ['chop', '#E4F8FF', .3], ['moc', 'x/songbang', 6], ['dat', 'x/d-bang', 7, { d: 1.4 }]] },
  'bang-quang': { than: 'bay', m: [['dai', 'x/cucquang', 11], ['dom', '150,255,210', 1, 20], ['vay', 'quang-long1#7CF0C0', 1, { n: 3 }]] },
  'am-bang': { than: 'gam', T: .82, m: [['toi', '10,30,54', .4], ['trieu', 'x/hon', 6.4, { nhun: 1, gam: '#A8F0FF' }], ['dan', 'c/am-bang-1', 2, 3], ['no', 'bang-no', 5], ['dat', 'x/d-bang', 5]] },
  'dat-cay': { than: 'dam', m: [['vongmoc', 'x/re', 3.4, { n: 7, r: 2.7 }], ['moc', 'c/dat-cay', 8, { lo: 1 }], ['vay', 'cay-canh1#8FD84A', .8, { n: 6 }]] },
  'cay-sam': { than: 'mua', m: [['chin', 'x/domdom', 1.9, { n: 9 }], ['vay', 'x/domdom', 1.4, { n: 4, v: 9 }], ['dom', '205,255,90', 1.1, 24]] },
  'cay-nuoc': { than: 'mua', T: .78, m: [['bay', 'x/luc', 4.2, { cung: .5 }], ['hoa', 'x/luc', 5.2, { ny: .6 }], ['no', 'x/n-nuoc#B490FF', 4, { thang: 1, xoay: 0 }], ['vay', 'cay-hoa#A070F0', .9, { n: 5 }]] },
  'quang-cay': { than: 'bay', T: .74, m: [['cot', '255,226,120', 2.4], ['hoa', 'x/kimngan', 6, { ny: .62 }], ['dom', '255,220,90', 1.1, 30], ['vay', 'x/kimngan', 1.3, { n: 4, xoay: 1 }]] },
  'am-cay': { than: 'gam', T: .74, m: [['ngoam', 'c/am-cay-1', 5, { hai: 'c/am-cay-2' }], ['hang', 'cay-danh#8A3AC0', 3.6, { n: 4 }], ['no', 'x/n-doc', 5.2, { thang: 1, xoay: 0, tre: .05 }], ['dat', 'x/d-tim#5FBF2A', 5.6]] },
  'dat-sam': { than: 'nhay', T: .8, nang: 1.6, m: [['dat', 'x/d-nut', 16, { giua: 1, d: 1.5 }], ['no', 'x/n-dien#FFB84A', 4.6, { tre: .06 }], ['roi', 'dat-da5', 1.9], ['toa', 'x/d-nut', 12, { nhip: 2 }]] },
  'dat-nuoc': { than: 'dam', m: [['vongmoc', 'x/sanho', 3.2, { n: 8, r: 2.6, nga: .34 }], ['moc', 'c/dat-nuoc', 8, { lo: 1 }], ['no', 'x/n-nuoc', 5, { thang: 1, xoay: 0 }]] },
  'dat-quang': { than: 'dam', m: [['sap', 'x/khienvang', 5], ['no', 'x/n-thanh', 5.4], ['mua', 'quang-long2', 1.1, 8], ['dat', 'x/d-vang', 6]] },
  'dat-am': { than: 'an', T: .84, m: [['toi', '30,2,6', .42], ['hoitu', 'x/dao', 2.8, { n: 8, goc: .54 }], ['no', 'x/n-chem#E02A2A', 6, { xoay: 0 }], ['dat', 'x/d-nut', 5]] },
  'sam-nuoc': { than: 'xoay', T: .78, nang: 3.4, m: [['luot', 'c/sam-nuoc-1', 9, { lac: 1 }], ['xoan', 'nuoc-ca2', 1.7, { n: 4 }], ['no', 'x/n-nuoc#6AA0E8', 5.6, { thang: 1, xoay: 0 }], ['no', 'x/n-dien', 3.6, { t: .1 }]] },
  'sam-quang': { than: 'dam', T: .62, m: [['trong', 'x/trong', 5.2, { nhip: 7, them: 1.1, vong: 8 }], ['toi', '40,20,4', .25], ['moc', 'sam-danh', 4.6, { tu: 1 }]], h: ['x/n-dien#FFD84A', 4] },
  'am-sam': { than: 'an', T: .86, m: [['toi', '14,2,34', .55], ['moc', 'c/sam-danh-t', 7.6, { tu: 1 }], ['xoan', 'c/sam-no-t', 1.8, { n: 5 }], ['no', 'x/n-dien#B040FF', 6.2], ['no', 'x/n-hu', 4, { t: .1 }]] },
  'nuoc-quang': { than: 'mua', m: [['hoa', 'x/trai', 5.6, { ny: .82, xoay: 0, tren: 1 }], ['dom', '240,225,255', 1.6, 12], ['no', 'x/n-thanh#E6C8FF', 4.6, { t: -.1 }]] },
  'am-nuoc': { than: 'gam', T: .8, m: [['toi', '4,14,44', .5], ['vongmoc', 'x/xuctu', 4, { n: 4, r: 2.4, nga: .4 }], ['no', 'x/n-nuoc#5A50C0', 5, { thang: 1, xoay: 0 }], ['ve', 'x/n-hu', 1.2, { n: 4 }]] },
  'am-quang': { than: 'bay', T: .9, m: [['toi', '8,2,24', .68], ['troi', 'x/nhatthuc', 11, { cao: 4 }], ['cot', '255,190,90', 2.2], ['dat', 'x/d-tim', 5.6], ['no', 'x/n-hu#FFB04A', 4.8, { tre: .04 }]] },
  // ---------- Rồng đặc biệt
  truclam: { T: .7, m: [['lan', null, 4.6], ['vongmoc', 'x/tre', 3, { n: 5, nga: .3 }], ['no', 'cay-no', 4.6], ['mua', 'cay-canh1#7CC83A', .8, 12]] },
  keobong: { than: 'mua', T: .74, m: [['roi', 'c/keobong-1', 2.4, { xoay: 1 }], ['no', 'x/n-hoa#FF9AD6', 4.4, { tre: .06 }], ['vay', 'c/keobong-2', 1, { n: 4, xoay: 1 }], ['dom', '255,190,230', 1.2, 16]] },
  dieugiay: { than: 'bay', T: .6, m: [['bum', 'c/dieugiay-2', 3.4, { v: 9, cung: 5 }], ['bum', 'c/dieugiay-4', 2.8, { v: -9, cung: -5 }], ['no', 'x/n-chem#FFC45A', 4.4, { xoay: 0 }]], h: ['x/n-chem#FFC45A', 4] },
  vuanh: { than: 'xoay', T: .62, m: [['bum', 'x/quat', 3.4, { n: 2 }], ['mua', 'cay-canh1', .9, 40], ['dat', 'x/d-vang#FF9AC0', 5]], h: ['x/n-hoa', 3.8] },
  hainguyet: { than: 'mua', T: .82, m: [['toi', '8,18,60', .42], ['troi', 'x/trang', 8.4, { cao: 4 }], ['luot', 'nuoc-song#8AA4FF', 9], ['no', 'x/n-nuoc#A0B4FF', 5.2, { thang: 1, xoay: 0 }], ['dom', '205,220,255', 1.2, 14, 'roi']] },
  xuyenson: { T: .72, nang: 1.4, m: [['lan', null, 4.6], ['tia', 'x/khoan', 4.6, { c: '#E8C08A' }], ['dat', 'x/d-nut', 5.6], ['no', 'dat-no', 4.4]] },
  cuuvi: { than: 'gam', T: .86, m: [['toi', '6,14,54', .4], ['chin', 'x/hotinh', 2.3, { n: 9, lat: 1 }], ['no', 'x/n-dien#4AA0FF', 5.4], ['ve', 'x/hotinh', 1.2, { n: 2, dung: 1 }]] },
  sonquan: { than: 'gam', T: .82, m: [['trieu', 'x/ho', 7.4, { gam: '#7CFFC0' }], ['no', 'x/n-chem#3AE08E', 5.8, { xoay: 0 }], ['dat', 'x/d-nut#3AB070', 5]] },
  kiemhao: { than: 'lao', T: .72, m: [['toi', '30,6,2', .35], ['no', 'x/chemlua', 7, { xoay: 1.4, d: .42 }], ['no', 'x/n-chem', 6.6, { xoay: 0, t: .1 }], ['no', 'lua-no', 4, { t: .16 }]] },
  luuly: { than: 'xoay', m: [['troi', 'x/kinh', 9, { xoay: .8, cao: 2.6, mo: .9 }], ['vay', 'x/kinh', 1.3, { n: 4, xoay: 1 }], ['dom', '255,190,250', 1, 18]] },
  vamong: { than: 'mua', T: .72, m: [['toi', '30,16,70', .3], ['sap', 'x/goi', 4, { y: .4 }], ['dom', '255,236,150', 1.1, 18, 'roi'], ['ve', 'am-doi2', 1.3, { n: 3, dung: 1 }]] },
  hoaphung: { than: 'bay', T: .86, m: [['trieu', 'x/phung', 8, { nhun: 1, cung: 3, cao: 5.4 }], ['dat', 'x/d-nut', 5.4], ['no', 'lua-no', 5, { tre: .05 }], ['mua', 'quang-long3#FF8A3A', 1.3, 12]] },
  lachong: { than: 'dam', T: .72, m: [['toa', 'c/lachong-1', 12, { nhip: 3 }], ['chin', 'x/lac', 2.6, { n: 7, lat: 1 }], ['dat', 'x/d-vang', 5.4], ['vay', 'quang-long1', 1, { n: 3 }]] },
  tinhha: { than: 'bay', T: .92, m: [['toi', '14,6,44', .55], ['troi', 'c/tinhha-1', 15, { xoay: .4, cao: 3 }], ['xoan', 'x/n-thanh#C8B0FF', 1.3, { n: 7, r: 6 }], ['no', 'x/n-hu#7A5CFF', 5, { xoay: 2.4, d: .7, tre: .05 }]] },
  matvuong: { than: 'dam', m: [['sap', 'x/mat', 5.4, { y: 0 }], ['no', 'x/n-doc#FFB41E', 4.8, { thang: 1, xoay: 0 }], ['vay', 'x/mat', 1.3, { n: 5 }], ['dat', 'x/d-vang#FFB020', 5.4]] },
  ngocdao: { than: 'lao', T: .7, m: [['chem', 'c/ngocdao-1', 6, { n: 2 }], ['no', 'x/chemlua#3AE0A0', 6.4, { xoay: 1.6, d: .4 }], ['no', 'x/n-chem#5AF0B0', 5.6, { xoay: 0, t: .12 }], ['mua', 'cay-canh1#4AD890', .8, 12]] },
  mongdiep: { than: 'mua', T: .78, m: [['dan', 'x/buom', 2, 10], ['xoan', 'x/buom', 1.3, { n: 5, dung: 1 }], ['dat', 'x/d-tim', 5.6], ['dom', '205,170,255', 1.1, 20, 'roi']], h: ['x/n-hoa#B88CFF', 4.6] },
  thientuc: { than: 'lao', T: .74, m: [['toi', '40,4,30', .4], ['dam', 'c/thientuc-danh', 6.4, { n: 3 }], ['dat', 'x/d-tim#D02860', 6.4], ['no', 'x/n-chem#E8306A', 5.8, { xoay: 0 }], ['no', 'x/n-hu#D03A9A', 4, { t: .12, xoay: 2 }]] },
  thangvan: { than: 'mua', T: .74, m: [['luot', 'c/thangvan-danh', 9], ['vay', 'cay-canh1#F0C84A', .8, { n: 6 }], ['no', 'x/n-nuoc#8FD8C0', 3.8, { thang: 1, xoay: 0 }], ['dom', '150,215,245', 1.2, 16]] },
  macvu: { than: 'mua', T: .74, m: [['luot', 'c/macvu-danh', 10], ['no', 'x/n-muc', 5.6, { d: .9, tre: .08 }], ['dam', 'c/macvu-danh', 5, { n: 1 }]] },
  lucduc: { than: 'bay', T: .78, m: [['hoitu', 'c/lucduc-long', 2.4, { n: 6, goc: .5 }], ['no', 'c/lucduc-danh', 5.6], ['dat', 'x/d-vang#B8D4FF', 6]], h: ['x/n-thanh', 4.2] },
  lanvu: { than: 'lao', T: .8, m: [['toi', '18,28,52', .3], ['trieu', 'x/ngua', 5.6, { n: 2, nhun: 1, cao: 2.6 }], ['luot', 'c/lanvu-danh', 9], ['no', 'x/n-dien#FFE27A', 4.8, { tre: .05 }], ['dat', 'x/d-nut', 5]] },
  luongnghi: { than: 'xoay', T: .78, m: [['tia', 'c/luongnghi-danh', 5.6, { c: '#FFE0C0' }], ['xoan', 'lua-duoi', 1.5, { n: 3 }], ['no', 'lua-no', 4.4, { tre: .05 }], ['no', 'bang-no', 4.4, { t: .14, tre: .05 }]] },
  cosuong: { than: 'nhay', T: .8, m: [['dat', 'x/d-bang', 13, { giua: 1, d: 1.5 }], ['hang', 'c/cosuong-danh', 4.4, { n: 3 }], ['moc', 'x/nga', 4.8], ['roi', 'dat-da5#A8D0F0', 1.8]] },
  luusa: { than: 'dam', T: .72, m: [['xoan', 'dat-da2#F0C070', .8, { n: 9, r: 4 }], ['dam', 'c/luusa-danh', 7, {}], ['dat', 'x/d-nut#F0B050', 5.6], ['no', 'lua-no', 4.2]] },
  nguyetgiai: { than: 'dam', T: .8, m: [['luot', 'nuoc-song#9AB4FF', 9], ['kep', 'c/nguyetgiai-danh', 5, { goc: .3 }], ['no', 'x/n-nuoc#A8B8FF', 5, { thang: 1, xoay: 0, tre: .05 }], ['dom', '205,215,255', 1.1, 14]] },
  thienco: { than: 'lui', T: .78, m: [['toi', '6,30,34', .3], ['toa', 'c/thienco-vong', 8, { nhip: 3 }], ['tia', 'c/thienco-danh', 7.4, {}], ['no', 'x/n-dien#5AFFD0', 5.4, { tre: .06 }], ['dat', 'x/d-vang#5AE8C0', 6]] },
  // ---------- Rồng thức tỉnh
  'tinhha-a': { than: 'gam', T: .92, m: [['toi', '20,2,30', .62], ['troi', 'c/tinhha-a', 14, { xoay: .5, cao: 3 }], ['roi', 'dat-da5#FF7A5A', 2.2], ['no', 'x/n-hu#FF4A6A', 5, { xoay: 2.6, d: .7, tre: .06 }]] },
  'tinhha-b': { than: 'bay', T: .9, m: [['troi', 'c/tinhha-b', 10, { cao: 3 }], ['xoan', 'x/n-thanh', 1.2, { n: 6, r: 5 }], ['ve', 'x/n-thanh#A8C8FF', 1.3, { n: 6 }], ['dat', 'x/d-vang#8AB4FF', 6]] },
  'kiemhao-a': { than: 'an', T: .8, m: [['toi', '50,0,8', .5], ['no', 'x/chemlua#FF2A3A', 6, { n: 3, xoay: 1.6, d: .36 }], ['no', 'x/n-chem', 7, { xoay: 0, t: .26 }], ['no', 'c/kiemhao-a', 5.4, { t: .3 }]] },
  'kiemhao-b': { than: 'lao', T: .78, m: [['dat', 'x/d-vang', 6, { minh: 1, t: .05, d: 1.3 }], ['no', 'x/chemlua#FFC83A', 7.6, { xoay: 1.1, d: .5 }], ['no', 'x/n-chem#FFD86A', 5.6, { xoay: 0, t: .12 }], ['dat', 'x/d-nut', 5]] },
  'dat-cay-a': { than: 'dam', m: [['vongmoc', 'x/re#4A8A2A', 3.6, { n: 9, r: 3 }], ['moc', 'c/dat-cay-a', 8, { lo: 1 }], ['xoan', 'cay-canh1#6AC83A', .9, { n: 6 }]] },
  'dat-cay-b': { than: 'gam', m: [['moc', 'c/dat-cay-b', 8, { lo: 1 }], ['troi', 'cay-dao#8AD85A', 9, { cao: 2.4, mo: .75 }], ['vay', 'cay-canh1#A0E05A', .9, { n: 8 }], ['dom', '215,255,130', 1.2, 18]] },
  'lachong-a': { than: 'dam', T: .72, m: [['trong', 'x/trong', 5.4, { nhip: 5, c: '#FF6A3A' }], ['toa', 'c/lachong-1#FF6A3A', 11, { nhip: 4 }], ['chin', 'x/lac#FF8A4A', 2.6, { n: 9, lat: 1 }], ['vay', 'quang-long1#FF6A3A', 1.1, { n: 4 }], ['dat', 'x/d-vang#FF7A3A', 5.4]] },
  'lachong-b': { than: 'bay', T: .78, m: [['toa', 'c/lachong-1', 13, { nhip: 2 }], ['sap', 'x/khienvang#D8A860', 4.2], ['dat', 'x/d-vang', 6], ['chin', 'x/lac', 2, { n: 6, lat: 1 }]] },
  'hoaphung-a': { than: 'bay', T: .9, m: [['toi', '60,10,0', .4], ['trieu', 'x/phung', 6, { n: 3, nhun: 1, cung: 2.4, cao: 5 }], ['hang', 'lua-danh', 4, { n: 4 }], ['no', 'lua-no', 5.2, { tre: .05 }]] },
  'hoaphung-b': { than: 'bay', T: .9, m: [['cot', '255,205,140', 3], ['trieu', 'x/phung#FFD27A', 7.4, { nhun: 1, cung: 4, cao: 5.4 }], ['mua', 'cay-canh1', 1, 20], ['no', 'x/n-thanh#FFB06A', 5.4], ['ve', 'quang-long1', 1.2, { n: 5 }]] },
  'cuuvi-a': { than: 'an', T: .9, m: [['toi', '40,0,60', .55], ['chin', 'x/hotinh#C24AFF', 2.4, { n: 9, lat: 1 }], ['dat', 'x/d-tim', 6.4], ['no', 'x/n-hu', 5.6, { xoay: 2 }], ['dan', 'x/buom#D070FF', 1.4, 4]] },
  'cuuvi-b': { than: 'mua', T: .86, m: [['chin', 'x/hotinh#FFE8B0', 2.4, { n: 9, lat: 1 }], ['dat', 'x/d-vang', 5.6], ['no', 'x/n-thanh', 5.6], ['mua', 'cay-canh1', .9, 18], ['ve', 'x/hotinh#FFE8B0', 1.4, { n: 5, dung: 1 }]] },
  'thangvan-a': { than: 'dam', T: .74, m: [['moc', 'c/thangvan-a', 7.4, { lo: 1 }], ['luot', 'c/thangvan-danh#F0B83A', 9], ['vay', 'quang-long2', 1.1, { n: 5 }], ['dom', '255,205,80', 1.2, 24]] },
  'thangvan-b': { than: 'mua', T: .78, m: [['moc', 'c/thangvan-b', 7.4, { lo: 1 }], ['luot', 'c/thangvan-danh#5AB8E8', 10], ['no', 'x/n-nuoc', 4.6, { thang: 1, xoay: 0, tre: .06 }]] },
  'macvu-a': { than: 'xoay', T: .8, m: [['toi', '24,12,18', .42], ['dam', 'c/macvu-danh', 6.4, { n: 3 }], ['no', 'x/n-muc', 6, { n: 2, d: .9, tre: .06 }], ['no', 'x/n-chem#8A1A1A', 5, { xoay: 0, t: .14 }]] },
  'macvu-b': { than: 'mua', T: .8, m: [['moc', 'c/macvu-b', 7.4, { lo: 1 }], ['luot', 'c/macvu-danh', 9], ['no', 'x/n-muc', 4.6, { d: 1 }], ['dan', 'x/lac#3A3A44', 1.5, 6]] },
  'lucduc-a': { than: 'bay', T: .84, m: [['toi', '70,46,0', .28], ['cot', '255,220,120', 2.2], ['hoitu', 'c/lucduc-long#FFD86A', 2.6, { n: 8, r: 6.4, goc: .5 }], ['no', 'c/lucduc-danh', 7]], h: ['x/n-thanh#FFC84A', 4.6] },
  'lucduc-b': { than: 'bay', T: .8, m: [['moc', 'c/lucduc-b', 7.4, { lo: 1 }], ['troi', 'x/d-vang#C8DCFF', 12, { cao: 2.6 }], ['no', 'x/n-thanh#CFE4FF', 5.2, { tre: .05 }], ['mua', 'c/lucduc-long', 1.3, 14]] },
  'lanvu-a': { than: 'lao', T: .84, m: [['toi', '22,14,52', .45], ['trieu', 'x/ngua', 5.4, { n: 4, nhun: 1, cao: 3 }], ['moc', 'sam-danh', 6, { tu: 1 }], ['no', 'x/n-dien#C8A0FF', 5.4, { tre: .06 }], ['dat', 'x/d-nut', 5.6]] },
  'lanvu-b': { than: 'mua', T: .84, m: [['trieu', 'x/ngua#8FE0D0', 6, { nhun: 1, cao: 3 }], ['luot', 'c/lanvu-suong', 9], ['no', 'x/n-nuoc#A0F0DC', 4.8, { thang: 1, xoay: 0 }], ['dom', '190,250,225', 1.2, 24, 'roi']] },
  'luongnghi-a': { than: 'gam', T: .84, m: [['toi', '60,14,6', .42], ['tia', 'c/luongnghi-danh#FF6A1A', 7.4, { c: '#FFC070' }], ['hang', 'lua-danh', 4.4, { n: 4 }], ['no', 'lua-no', 5.8, { tre: .05 }], ['dat', 'x/d-nut', 6]] },
  'luongnghi-b': { than: 'gam', T: .86, m: [['toi', '6,26,60', .4], ['tia', 'c/luongnghi-danh#6AC8FF', 7, { c: '#D8F4FF' }], ['dat', 'x/d-bang', 7, { d: 1.4 }], ['vongmoc', 'bang-danh', 2.8, { n: 4 }], ['no', 'bang-no', 5, { tre: .05 }]] },
  'cosuong-a': { than: 'nhay', T: .86, m: [['toi', '20,40,66', .32], ['roi', 'dat-da4#B8DCF8', 3], ['luot', 'x/songbang', 9], ['no', 'bang-no', 5.4, { tre: .05 }], ['dat', 'x/d-bang', 14, { giua: 1, d: 1.5 }]] },
  'cosuong-b': { than: 'dam', T: .8, m: [['moc', 'c/cosuong-b', 7.4, { lo: 1 }], ['vongmoc', 'x/nga', 2.8, { n: 5 }], ['mua', 'bang-tuyet', 1, 18], ['dat', 'x/d-bang', 6.4], ['dom', '255,225,140', 1.1, 14]] },
  'luusa-a': { than: 'an', T: .84, m: [['toi', '50,18,0', .4], ['dam', 'c/luusa-danh', 5.4, { n: 3 }], ['dat', 'x/d-nut', 5.6], ['no', 'x/n-chem#FF7A1A', 5, { xoay: 0 }]], h: ['lua-no', 4] },
  'luusa-b': { than: 'nhay', T: .84, m: [['moc', 'c/luusa-b', 7.2, { lo: 1 }], ['dam', 'c/luusa-danh', 8, {}], ['dat', 'x/d-vang#4AD8C0', 6.4], ['no', 'x/n-thanh#FFD070', 5.4], ['xoan', 'dat-da2#F0D090', .8, { n: 8 }]] },
  'nguyetgiai-a': { than: 'lao', T: .82, m: [['toi', '50,6,16', .46], ['troi', 'x/trang#FF3A4A', 8.4, { cao: 4 }], ['kep', 'c/nguyetgiai-danh-do', 6, { goc: .4 }], ['no', 'x/n-chem#FF3A4A', 6, { xoay: 0, tre: .05 }], ['ve', 'x/n-doc#E0203A', 1.2, { n: 6 }]] },
  'nguyetgiai-b': { than: 'bay', T: .84, m: [['troi', 'x/trang#FFF0C8', 8.4, { cao: 4 }], ['moc', 'c/nguyetgiai-b', 7.2, { lo: 1 }], ['no', 'x/n-nuoc#D8DCFF', 4.4, { thang: 1, xoay: 0 }], ['ve', 'x/n-thanh', 1.2, { n: 5 }], ['dom', '255,232,170', 1.2, 18]] },
  'thienco-a': { than: 'lui', T: .86, m: [['toi', '40,14,4', .5], ['toa', 'c/thienco-vong#FF8A2A', 9, { nhip: 3 }], ['tia', 'c/thienco-danh-do', 6.4, { n: 2, c: '#FFC070' }], ['no', 'lua-no', 6, { n: 2 }], ['dat', 'x/d-nut', 7.4]] },
  'thienco-b': { than: 'bay', T: .82, m: [['toa', 'c/thienco-vong', 10, { nhip: 2 }], ['troi', 'c/thienco-vong#FFE08A', 8, { xoay: 1, cao: 2.6 }], ['tia', 'c/thienco-danh', 5.4, {}], ['no', 'x/n-thanh#A0FFE0', 5, { tre: .05 }], ['ve', 'x/n-thanh#FFE08A', 1.2, { n: 5 }]] },
  'thientuc-a': { than: 'an', T: .86, m: [['toi', '50,0,14', .56], ['hoitu', 'c/thientuc-danh', 3, { n: 6, r: 5, goc: .5 }], ['dam', 'c/thientuc-danh', 7, { n: 2 }], ['no', 'x/n-chem#FF2040', 7, { xoay: 0 }], ['no', 'x/n-hu#FF2A5A', 5, { t: .12, xoay: 2.6 }], ['dat', 'x/d-tim#C01030', 7]] },
  'thientuc-b': { than: 'bay', T: .84, m: [['dat', 'x/d-tim', 7, { minh: 1, t: .05, d: 1.5 }], ['xoan', 'x/n-thanh#C8A8FF', 1.3, { n: 8, r: 5 }], ['dam', 'c/thientuc-danh#A88AFF', 5.6, { n: 2 }], ['no', 'x/n-hu#A080FF', 5.2, { xoay: 2 }], ['ve', 'x/n-thanh#FFD88A', 1.3, { n: 6 }]] },
};

// ---------- Đánh thường riêng từng con: [kiểu, tranh, cỡ, tranh lúc trúng, cỡ]. Con không có ở đây dùng đòn của hệ
// Tầm xa: thang cong lon chum vong moc roi tia | Cận chiến: cao chem huc dap dam kep moc. cao và tia: tranh là màu
const DT6 = {
  am: ['cao', '#A83AF0', 0, 'x/n-hu', 3], sam: ['cao', '#8A6CFF', 0, 'x/n-dien#B48CFF', 3.2], dat: ['dap', 'x/d-nut', 5, 'dat-no', 3],
  'cay-lua': ['cong', 'x/sen', 1.9, 'x/n-hoa#FF8A4A', 3.4], 'lua-bang': ['lon', 'x/khoi', 3, 'x/khoi', 4], 'dat-lua': ['huc', 'x/dungnham', 2.8, 'lua-no', 3.2], 'lua-sam': ['roi', 'c/lua-sam-1', 3.4, 'lua-no', 3.2], 'nuoc-lua': ['moc', 'x/suoi', 3.8, 'x/n-nuoc', 2.6], 'quang-lua': ['cao', '#FFA61E', 0, 'x/n-thanh#FFB03A', 3.2], 'lua-am': ['lon', 'x/luaden', 2.3, 'x/n-hu', 3.4],
  'bang-cay': ['cong', 'c/bang-cay-1', 1.7, 'x/n-hoa#9FD8FF', 3.2], 'bang-dat': ['moc', 'x/laudai', 3, 'x/n-chem#D9A0FF', 3], 'sam-bang': ['lon', 'c/sam-bang-1', 3.4, 'bang-no', 3], 'nuoc-bang': ['thang', 'x/songbang', 3, 'x/n-nuoc#A8E0FF', 3.2], 'bang-quang': ['tia', '#6AF0BC', 1, 'x/n-thanh#7CF0C0', 3.2], 'am-bang': ['lon', 'x/hon', 2.8, 'bang-no#B8A0FF', 3],
  'dat-cay': ['moc', 'x/re', 3.6, 'cay-no', 3], 'cay-sam': ['chum', 'x/domdom', 1.6, 'x/n-dien#C8FF50', 3], 'cay-nuoc': ['vong', 'x/luc', 2.1, 'x/n-nuoc#B490FF', 3], 'quang-cay': ['cong', 'x/kimngan', 2, 'x/n-hoa#FFD24A', 3], 'am-cay': ['chum', 'cay-canh1#7CE03A', 1.3, 'x/n-doc', 3.2],
  'dat-sam': ['dap', 'x/d-nut', 5.6, 'x/n-dien#FFB84A', 3], 'dat-nuoc': ['kep', 'x/sanho', 2.6, 'x/n-nuoc', 3], 'dat-quang': ['huc', 'x/khienvang', 2.4, 'x/n-thanh', 3], 'dat-am': ['dam', 'x/dao', 3, 'x/n-chem#E03030', 3], 'sam-nuoc': ['thang', 'c/sam-nuoc-1', 3, 'x/n-nuoc#6A9AE0', 3], 'sam-quang': ['roi', 'x/trong', 2.6, 'x/n-dien#FFE060', 3.2], 'am-sam': ['cao', '#C050FF', 0, 'c/sam-no-t', 3.2],
  'nuoc-quang': ['cong', 'x/trai', 1.8, 'x/n-nuoc#E0D0FF', 3], 'am-nuoc': ['moc', 'x/xuctu', 3.8, 'x/n-nuoc#5A4AB0', 3], 'am-quang': ['thang', 'x/nhatthuc', 1.9, 'x/n-hu#FFB040', 3.2],
  truclam: ['dam', 'x/tre', 2.8, 'cay-no', 3], keobong: ['cong', 'c/keobong-1', 1.6, 'x/n-hoa#FF8AC8', 3], dieugiay: ['chem', 'c/dieugiay-1', 2.8, 'x/n-chem#FFC060', 3], vuanh: ['chem', 'x/quat', 3, 'x/n-hoa', 3], hainguyet: ['vong', 'x/trang', 2.2, 'x/n-nuoc#90B0FF', 3], xuyenson: ['huc', 'x/khoan', 3.2, 'dat-no', 3], cuuvi: ['chum', 'x/hotinh', 1.6, 'x/n-dien#50A8FF', 3], sonquan: ['cao', '#2FD08A', 0, 'x/n-chem#40D890', 3.2], kiemhao: ['chem', 'x/chemlua', 3.6, 'x/n-chem', 3],
  luuly: ['chum', 'x/kinh', 1.3, 'x/n-thanh#E0A0FF', 3], vamong: ['cong', 'x/goi', 2, 'x/n-hoa#A890FF', 3], hoaphung: ['thang', 'x/phung', 2.8, 'lua-no', 3], lachong: ['dam', 'x/lac', 2.8, 'x/n-thanh#D8A040', 3.2], tinhha: ['lon', 'c/tinhha-1', 2.6, 'x/n-hu#7A60FF', 3], matvuong: ['huc', 'x/mat', 2.4, 'x/n-doc#FFB820', 3], ngocdao: ['chem', 'c/ngocdao-1', 1.7, 'x/n-chem#40E0A0', 3], mongdiep: ['lon', 'x/buom', 2, 'x/n-hoa#C090FF', 3], thientuc: ['dam', 'c/thientuc-danh', 3.4, 'x/n-chem#E02060', 3], thangvan: ['thang', 'c/thangvan-danh', 3, 'x/n-nuoc#A0D8A0', 3],
  macvu: ['thang', 'c/macvu-danh', 3.8, 'x/n-muc', 3.4], lucduc: ['chum', 'c/lucduc-long', 1.9, 'x/n-thanh', 3], lanvu: ['huc', 'c/lanvu-danh', 3.4, 'x/n-dien', 3.2], luongnghi: ['thang', 'c/luongnghi-danh', 3.8, 'lua-no', 3], cosuong: ['huc', 'x/nga', 3, 'bang-no', 3.2], luusa: ['dam', 'c/luusa-danh', 3.4, 'lua-no', 2.8], nguyetgiai: ['kep', 'c/nguyetgiai-danh', 3, 'x/n-nuoc#9AA8FF', 3], thienco: ['cao', '#2FE0B0', 0, 'x/n-dien#50FFC8', 3.2],
  'cuuvi-a': ['chum', 'x/hotinh#C24AFF', 1.6, 'x/n-hu', 3], 'cuuvi-b': ['chum', 'x/hotinh#FFE8B0', 1.6, 'x/n-thanh', 3], 'kiemhao-a': ['chem', 'x/chemlua#FF2A3A', 3.8, 'x/n-chem', 3.2], 'kiemhao-b': ['chem', 'x/chemlua#FFC83A', 3.6, 'x/n-chem#FFD86A', 3], 'nguyetgiai-a': ['kep', 'c/nguyetgiai-danh-do', 3.2, 'x/n-chem#FF3A4A', 3], 'thienco-a': ['cao', '#FF7A1E', 0, 'lua-no', 3.2], 'luongnghi-a': ['thang', 'c/luongnghi-danh#FF6A1A', 4, 'lua-no', 3.2], 'luongnghi-b': ['thang', 'c/luongnghi-danh#6AC8FF', 4, 'bang-no', 3.2], 'thientuc-b': ['dam', 'c/thientuc-danh#A88AFF', 3.4, 'x/n-hu#A080FF', 3], 'hoaphung-b': ['thang', 'x/phung#FFD27A', 2.8, 'x/n-thanh#FFB06A', 3], 'tinhha-a': ['lon', 'c/tinhha-1#FF5A6A', 2.6, 'x/n-hu#FF4A6A', 3], 'lucduc-a': ['chum', 'c/lucduc-long#FFD86A', 2, 'x/n-thanh#FFC84A', 3],
};
const dt6 = u => DT6[hT(u)] || DT6[u.k];
const noT = (u, t, tre = 0) => { const [, , , n, w] = dt6(u), b = cho(t).b; Fx.add(.42, k => ve_(n, b[0], b[1], t.sz * w * 1.25 * (.4 + .7 * em6(k * 3)), { goc: k * .25, mo: gp((1 - k) * 2.4) }), tre); };
// Ra đòn tầm xa, trả về số giây tới lúc trúng
const phongT = (u, t) => {
  const [kieu, n, w0] = dt6(u), a = cho(u).m, b = cho(t).b, w = t.sz * w0, dx = b[0] - a[0], dy = b[1] - a[1], z = t.sz, g = Math.atan2(dy, dx), lat = dx >= 0 ? -1 : 1, e = els(u.k)[0];
  if (kieu !== 'moc' && kieu !== 'roi') Fx.charge(e, a, .2, .5);
  if (kieu === 'tia') { Fx.add(.36, k => { const c = Fx.g, m = Math.min(1, k * 5), h = z * .7 * (1 - k * k); for (const [q, cc] of [[1.8, n + '55'], [1.1, n], [.45, '#ffffff']]) { c.strokeStyle = cc; c.lineWidth = h * q; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 16; i++) { const s = i / 16 * m; c.lineTo(a[0] + dx * s - Math.sin(g) * Math.sin(s * 14 - k * 30) * z * .5, a[1] + dy * s + Math.cos(g) * Math.sin(s * 14 - k * 30) * z * .5); } c.stroke(); } }, .16); return .28; }
  if (kieu === 'moc') { Fx.add(.75, k => { const q = em6(k * 6), r = k > .66 ? (1 - k) / .34 : 1; ve_(n, t.x, t.y + z * .5, w, { ny: .93, sy: q, mo: r }); }, .22); Fx.dust(t.x, t.y, 4, z * 2, '#D8C8B0', .1); return .3; }
  if (kieu === 'roi') { Fx.add(.3, k => ve_(n, t.x + z * 5 * (1 - k * k) * -lat * -1, b[1] - (N.G ? N.G.H * .5 : 240) * (1 - k * k), w, { mo: gp(k * 6) }), .12); return .42; }
  const soVien = kieu === 'chum' ? 3 : 1, D = kieu === 'vong' ? .74 : .36, T = kieu === 'vong' ? .16 + D / 2 : .16 + D;
  for (let i = 0; i < soVien; i++) Fx.add(D, k => {
    let q = k, s = 0, goc = 0, sx = lat;
    if (kieu === 'vong') { q = k < .5 ? _mem(k * 2) : 1 - _mem(k * 2 - 1); s = (k < .5 ? -1 : 1) * _nua(q) * z * 2.6; goc = k * 20; }
    if (kieu === 'cong') { s = -_nua(k) * z * 4; goc = k * 10 * -lat; }
    if (kieu === 'lon') { s = Math.sin(k * 11) * z * 1.1; goc = Math.sin(k * 11) * .2; }
    if (kieu === 'chum') { s = (i - 1) * _nua(k) * z * 2.6; goc = Math.sin(k * 8 + i) * .3; }
    if (kieu === 'thang') { goc = lat < 0 ? g : g - Math.PI; if (goc < -Math.PI) goc += 6.283; }
    ve_(n, a[0] + dx * q, a[1] + dy * q + s, w * (.7 + .3 * em6(k * 5)), { sx, goc, mo: gp(k * 9) * (kieu === 'vong' ? gp((1 - k) * 9) : 1) });
  }, .16 + i * .05);
  return T; };
// Một nhát cận chiến. i: nhát thứ mấy, d: hướng
const canT = (u, t, i, d) => {
  const [kieu, n, w0] = dt6(u), b = cho(t).b, z = t.sz, w = z * w0, s = i % 2 ? -1 : 1;
  if (kieu === 'cao') { Fx.slash(b[0] + (i ? s * z * .4 : 0), b[1], z * 1.8, d * s, ['#1a0a20', n, '#ffffff']); return noT(u, t, .05); }
  if (kieu === 'chem') Fx.add(.3, k => { const q = em6(k * 1.6), g = -1.5 + q * 2.8; ve_(n, b[0] - d * z * (1.2 - q * 1.4), b[1] - z + q * z * 1.2, w * (.8 + .3 * q), { sx: d * s, goc: d * s * g * .8, mo: gp(k * 10) * gp((1 - k) * 4) }); });
  if (kieu === 'huc') Fx.add(.3, k => ve_(n, b[0] - d * z * (3.4 - 3.4 * em6(k * 2)), b[1], w, { sx: d > 0 ? -1 : 1, mo: gp(k * 10) * gp((1 - k) * 4) }));
  if (kieu === 'dap') { Fx.add(.8, k => ve_(n, t.x, t.y + z * .2, w * (.5 + .5 * em6(k * 5)), { mo: gp((1 - k) * 2.6) }), 0, { lo: 1 }); Fx.dust(t.x, t.y, 6, z * 3); }
  if (kieu === 'dam') Fx.add(.28, k => ve_(n, b[0] - d * z * (3.2 - 3.6 * em6(k * 2.2)), b[1] + s * z * .5 * (i ? 1 : 0), w, { sx: d > 0 ? -1 : 1, goc: d * s * .14, mo: gp(k * 12) * gp((1 - k) * 4) }));
  if (kieu === 'kep') for (const h of [-1, 1]) Fx.add(.32, k => ve_(n, b[0] + h * z * (3 - 2.4 * em6(k * 2)), b[1], w, { sx: h, mo: gp(k * 10) * gp((1 - k) * 4) }));
  if (kieu === 'moc') { Fx.add(.6, k => ve_(n, t.x, t.y + z * .5, w, { ny: .93, sy: em6(k * 7), mo: gp((1 - k) * 3) })); }
  noT(u, t, .07); Fx.at(.09, () => Fx.ice(45)); };
return { CH6, DT6, BAI, dt6, noT, phongT, canT, cuDong, hatLen };
};
