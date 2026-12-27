// Giả lập kinh tế: một người chơi mất bao nhiêu ngày để đưa đội 6 rồng lên 5 sao, rồi bậc ++. Mọi nguồn và giá lấy từ can-bang.js, data.js
//   node cong-cu/kinh-te.js        in bảng, thêm `ghi` để ghi vào docs/kinh-te.md
const fs = require('fs'), path = require('path'), X = require('./nap.js'), { CB } = X, KT = CB.kinhTe, SKC = CB.suKien;
// Ba kiểu người chơi. ngay: số ngày chơi mỗi tuần, thu: số lần gom vàng mỗi ngày, tran: số trận mỗi ngày, nv: số nhiệm vụ ngày làm xong, thang: tỉ lệ thắng, dan: số rồng trưởng thành lúc ổn định
const NGUOI = [['Ghé qua', { ngay: 3, thu: 1.5, tran: 4, nv: 3, thang: .75, dan: 9 }], ['Chơi đều', { ngay: 5, thu: 3, tran: 10, nv: 5, thang: .8, dan: 14 }], ['Chơi nhiều', { ngay: 7, thu: 6, tran: 22, nv: 5, thang: .85, dan: 20 }]];
const saoTC = CB.sao.gia.reduce((s, g) => s + g[1], 0), saoV = CB.sao.gia.reduce((s, g) => s + g[0], 0), bacTC = CB.bac.gia.reduce((s, g) => s + g[1], 0), bacV = CB.bac.gia.reduce((s, g) => s + g[0], 0), hocV = d => { const G = [0, ...CB.tinhThong.gia].map((x, i, a) => a.slice(0, i + 1).reduce((p, q) => p + q, 0)); return G[Math.ceil(d / 2)] + G[Math.floor(d / 2)]; };
const chay = (o, moi = true) => {
  let tc = 0, v = 0, dao = 0, ta = 0, ac = 0, mua = 0; const kq = { nguon: {}, vang: 0 }, them = (n, x) => { tc += x; kq.nguon[n] = (kq.nguon[n] || 0) + x; }; const C = [['5 sao cả đội', 6 * saoTC, 6 * (saoV + hocV(7))], ['bậc ++ cả đội', 6 * bacTC, 6 * (bacV + hocV(9) - hocV(7))]]; let b = 0, sao = 0;
  for (let d = 1; d <= 400 && b < C.length; d++) {
    const w = (d - 1) % 7, choi = w < o.ngay - 3 || w > 3 && w < 4 + Math.min(3, o.ngay), dan = Math.min(o.dan, 2 + d * o.dan / 14), lv = Math.min(20, 5 + d * 1.3), phut = dan * Math.round((4 + 2 * lv) * 1.45); if (w === 0) kq.p = kq.s = kq.dn = 0; if (!choi) continue;
    const win = o.tran * o.thang; v += phut * 60 * o.thu + win * 250 + 900;
    if (dao < 40 && lv > 6) { const n = Math.min(40 - dao, Math.ceil(win / 3)); for (let i = 0; i < n; i++) if (++dao % 5 === 0) them('Trùm đảo, tinh anh, Ác mộng', 2); }
    if (dao >= 10 && ta < 8 && w % 2) { ta++; them('Trùm đảo, tinh anh, Ác mộng', 1); }
    const muc = b === 0 ? sao : 5; if (dao >= 40 && ac < (muc < 3 ? 0 : muc < 5 ? 8 : b < 1 ? 14 : 24)) { ac++; them('Trùm đảo, tinh anh, Ác mộng', ac <= 8 ? 3 : ac <= 16 ? 5 : 8); }
    if (lv >= 18) them('Thử thách mức Khó', o.thang > .78 ? 1 : .6); if (w > 3) them('Cự Long', (o.ngay > 5 ? 4 : o.ngay > 3 ? 3 : 1.5) / Math.min(3, o.ngay));
    if (moi) { const n = win >= KT.tranDau.so ? KT.tranDau.tc : 0; v += Math.min(win, KT.tranDau.so) * phut * KT.tranDau.phut; if (n) them('Thưởng trận đầu ngày', n);
      for (const g of KT.choSuong) if (v > g * 1.6) { v -= g; them('Chợ Sương', 1); }
      kq.p += o.nv + (o.nv > 4 ? 1 : 0); while (KT.tuan[kq.s] && kq.p >= KT.tuan[kq.s][0]) them('Mục tiêu tuần', KT.tuan[kq.s++][1].tc || 0);
      if (w < 4) { const dn0 = kq.dn; kq.dn += Math.min(SKC.tranNgay, win * SKC.thang * 1.6) + o.nv * SKC.nhiemVu; for (const [p, r] of SKC.mocHe) if (dn0 < p && kq.dn >= p && r.tc) them('Lễ hội hệ', r.tc); them('Lễ hội hệ', (Math.floor(kq.dn / SKC.mo) - Math.floor(dn0 / SKC.mo)) * .22); }
      if (w === 6) them('Giải đấu bạn bè', 2.5); }
    kq.vang = v; sao = Math.min(5, CB.sao.gia.findIndex((_, i) => 6 * CB.sao.gia.slice(0, i + 1).reduce((s, g) => s + g[1], 0) > tc)); if (sao < 0) sao = 5;
    if (tc >= C[b][1] && v >= C[b][2] && lv >= 20) { tc -= C[b][1]; v -= C[b][2]; kq[C[b][0]] = d; b++; }
  }
  kq.du = v; return kq; };
const D = NGUOI.map(([t, o]) => [t, chay(o, false), chay(o)]), so = x => x ? `${x} ngày` : 'hơn 400 ngày'; let o = `# Giả lập kinh tế\n\nTự ghi bởi \`node cong-cu/kinh-te.js ghi\`. Đây là ước lượng theo ba kiểu người chơi, chưa tính rồng trùng giống dùng thay tinh thể, nên thực tế nhanh hơn một chút.\n\nCần ${6 * saoTC} viên cho cả đội 5 sao, thêm ${6 * bacTC} viên để cả đội lên ++.\n\n## Số ngày tới mốc\n\n| Kiểu chơi | 5 sao cả đội, trước | sau | ++ cả đội, trước | sau |\n| --- | ---: | ---: | ---: | ---: |\n` + D.map(([t, a, b]) => `| ${t} | ${so(a['5 sao cả đội'])} | **${so(b['5 sao cả đội'])}** | ${so(a['bậc ++ cả đội'])} | **${so(b['bậc ++ cả đội'])}** |`).join('\n');
const N = [...new Set(D.flatMap(x => Object.keys(x[2].nguon)))]; o += `\n\n## Tinh thể đến từ đâu\n\n| Nguồn | ${D.map(x => x[0]).join(' | ')} |\n| --- | ${D.map(() => '---:').join(' | ')} |\n` + N.map(n => `| ${n} | ${D.map(x => { const T = Object.values(x[2].nguon).reduce((a, b) => a + b, 0); return Math.round((x[2].nguon[n] || 0) / T * 100) + '%'; }).join(' | ')} |`).join('\n') + '\n';
console.log(o); if (process.argv[2] === 'ghi') fs.writeFileSync(path.join(__dirname, '..', 'docs', 'kinh-te.md'), o);
