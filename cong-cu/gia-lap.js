// Giả lập hàng chục nghìn trận để đo và chỉnh cân bằng. Hai bên đều do máy điều khiển, chọn nước đi tốt nhất.
//   node cong-cu/gia-lap.js              đo tất cả rồi ghi docs/ket-qua-can-bang.md (khoảng 6 phút)
//   node cong-cu/gia-lap.js rong         tỉ lệ thắng của từng rồng, chưa nâng gì
//   node cong-cu/gia-lap.js can [vòng]   tự chỉnh CB.rieng tới khi mỗi con nằm đúng đường độ hiếm của nó, ghi thẳng vào can-bang.js
//   node cong-cu/gia-lap.js canvai       tự chỉnh hệ số của sáu vai, ghi vào can-bang.js. Chạy trước `can`
//   node cong-cu/gia-lap.js tt           lợi ích của Tinh thông với từng rồng
//   node cong-cu/gia-lap.js kho          độ khó của ải, trùm, tháp với các mức đội
const { Worker, isMainThread, parentPort } = require('worker_threads'), fs = require('fs'), path = require('path'), os = require('os');
const X = require('./nap.js'), { CB, B, BK, KN, VAI, T6, THUC, NEN6, bac6, he6 } = X;
const HIEM = { '-1': 'Cơ bản', 0: 'Thường', 1: 'Hiếm', 2: 'Sử thi', 3: 'Huyền thoại', 4: 'Thần thoại' }, RL = [-1, 0, 1, 2, 3, 4];
// Đội mẫu luôn đủ vai: 1 đỡ đòn, 2 đấu sĩ hoặc sát thủ, 1 pháp sư, 1 khống chế, 1 hỗ trợ
const CHO = [['dodon'], ['dausi', 'satthu'], ['dausi', 'satthu'], ['phapsu'], ['khongche'], ['hotro']], KHO = loc => CHO.map(v => BK.filter(k => v.includes(KN[k].vai) && (!loc || loc(k))));
const TAT = KHO(), R = n => Math.floor(Math.random() * n), hat = () => Math.random() * 2 ** 32;
const boc = (P = TAT, cam = []) => { const s = []; for (const L of P) { let k, n = 0; do k = L[R(L.length)]; while ((s.includes(k) || cam.includes(k)) && ++n < 30); s.push(k); } return s; };
const NAC = n => n > 5 ? { sa: 5, bc: n - 5 } : n ? { sa: n } : {}, TENNAC = ['0★', '1★', '2★', '3★', '4★', '5★', '+', '++'];
const danh = (a, b, o = {}) => T6.danhHet(T6.tao({ a, b, hat: hat(), ...o }), o.may), xep = (L, f = () => ({})) => T6.xepDoi(L.map((k, i) => ({ k, lv: 20, ...f(k, i) })));
const viTri = k => CHO.findIndex(v => v.includes(KN[k].vai));

// ---------- Việc cho từng luồng. Mỗi việc trả về { khóa: [thắng, trận] }
const VIEC = {
  // mỗi con trong hai đội ngẫu nhiên; o: thứ mỗi con được cộng thêm
  rong: ({ n, o }) => { const K = {}; for (let i = 0; i < n; i++) { const a = boc(), b = boc(), w = danh(xep(a, () => o), xep(b, () => o)); [[a, 0], [b, 1]].forEach(([L, s]) => L.forEach(k => { const c = K[k] ??= [0, 0]; c[0] += w === s; c[1]++; })); } return K; },
  // một con độ hiếm r ở nấc c, chín con kia và đối thủ là đội thường 0 sao
  nac: ({ n, r, c }) => { const L = BK.filter(k => bac6(k) === r); let w = 0; for (let i = 0; i < n; i++) { const k = L[i % L.length], a = boc(TAT, [k]); a[viTri(k)] = k; const b = boc(); w += danh(xep(a, x => x === k ? NAC(c) : {}), xep(b)) === 0; } return { x: [w, n] }; },
  // cả đội cùng độ hiếm và cùng nấc gặp nhau
  doi: ({ n, a, b }) => { const P = [a, b].map(([r]) => { const L = BK.filter(k => bac6(k) === r); return KHO(k => bac6(k) === r).map(Q => Q.length ? Q : L); }); /* độ hiếm nào thiếu vai thì lấy con bất kỳ cùng độ hiếm */ let w = 0; for (let i = 0; i < n; i++) w += danh(xep(boc(P[0]), () => NAC(a[1])), xep(boc(P[1]), () => NAC(b[1]))) === 0; return { x: [w, n] }; },
  // đội xếp tùy ý không cần đủ vai: vai nào có mặt thì thắng nhiều hơn. so: số con cùng vai trong đội
  vai: ({ n }) => { const K = {}; for (let i = 0; i < n; i++) { const a = boc(Array(6).fill(BK)), b = boc(Array(6).fill(BK)), w = danh(xep(a), xep(b)); [[a, 0], [b, 1]].forEach(([L, s]) => { const D = {}; for (const k of L) D[KN[k].vai] = (D[KN[k].vai] || 0) + 1; for (const v in VAI) { const c = K[v + ':' + Math.min(3, D[v] || 0)] ??= [0, 0]; c[0] += w === s; c[1]++; } }); } return K; },
  // Tinh thông: cùng đội, cùng đối thủ, cùng hạt; chỉ khác điểm học của một con
  tt: ({ n, k, L, nen = {} }) => { const K = {}, j = viTri(k); L.forEach((_, i) => { K[i] = [0, n]; }); for (let i = 0; i < n; i++) { const a = boc(TAT, [k]); a[j] = k; const b = boc(TAT, [k]), h = hat(); L.forEach((o, q) => { K[q][0] += T6.danhHet(T6.tao({ a: xep(a, x => x === k ? { ...nen, ...o } : nen), b: xep(b, () => nen), hat: h })) === 0; }); } return K; },
  // hai mức đầu tư gặp nhau, đội ngẫu nhiên
  muc: ({ n, a, b }) => { let w = 0; for (let i = 0; i < n; i++) w += danh(xep(boc(), () => a), xep(boc(), () => b)) === 0; return { x: [w, n] }; },
  may: ({ n, loai, x, o, lv = 20 }) => { let w = 0, s = 0; for (let i = 0; i < n; i++) { const a = xep(boc(), () => ({ ...o, lv })); if (loai === 'ai' || loai === 'ac') { const f = loai === 'ai' ? X.stageFoe(...x) : X.acMong(...x); w += danh(a, f.u, { phang: 'dich', cong: true, vung: f.vung, may: [{}, { khon: loai === 'ac' ? .95 : .5 + x[0] * .06 }] }) === 0; } if (loai === 'trum') { const tr = T6.tao({ a, b: [X.trumTuan(...x)], phang: 'dich', cong: true, hat: hat(), so: { vongMax: X.RAID_R, kietVong: 99 } }); T6.danhHet(tr, [{}, { khon: .9 }]); const u = tr.u.find(u => u.s); s += (u.max - u.hp) / u.max; } if (loai === 'thap') { let d = a.map(y => ({ ...y, ti: 1 })), f = 1; for (; f < 200; f++) { const F = X.thapFoe(f), tr = T6.tao({ a: d, b: F.u, hat: hat(), phang: 'dich', cong: true, vung: F.vung }); if (T6.danhHet(tr, [{}, { khon: .85 }]) !== 0) break; d = d.map((y, q) => ({ ...y, ti: tr.u[q].hp / tr.u[q].max })).filter(y => y.ti > 0); } s += f - 1; } } return { x: [w || s, n] }; },
};
if (!isMainThread) { parentPort.on('message', ({ id, v, o, rieng }) => { if (rieng) for (const k in rieng) KN[k].cs = rieng[k]; parentPort.postMessage({ id, r: VIEC[v](o) }); }); } else {

const SL = Math.max(1, Math.min(8, os.cpus().length)), TH = Array.from({ length: SL }, () => new Worker(__filename)), cho = new Map(); let sid = 0, tay = TH.map(() => 0);
TH.forEach((t, i) => t.on('message', m => { tay[i]--; cho.get(m.id)(m.r); cho.delete(m.id); })); TH.forEach(t => t.on('error', e => { console.error(e); process.exit(1); }));
const gui = (v, o, rieng) => new Promise(z => { const id = sid++, i = tay.indexOf(Math.min(...tay)); tay[i]++; cho.set(id, z); TH[i].postMessage({ id, v, o, rieng }); });
const chia = async (v, o, rieng) => { const m = Math.ceil(o.n / SL), D = await Promise.all(TH.map(() => gui(v, { ...o, n: m }, rieng))), K = {}; for (const d of D) for (const k in d) { const c = K[k] ??= [0, 0]; c[0] += d[k][0]; c[1] += d[k][1]; } return K; };
const pt = c => c[0] / c[1] * 100, pc = (x, n = 1) => x.toFixed(n).replace('.', ','), bang = (dau, hang) => `| ${dau.join(' | ')} |\n|${dau.map((_, i) => i ? ' ---: ' : ' --- ').join('|')}|\n${hang.map(h => `| ${h.join(' | ')} |`).join('\n')}\n`;
const noiSuy = L => { const n = L.length, mx = L.reduce((s, p) => s + p[0], 0) / n, my = L.reduce((s, p) => s + p[1], 0) / n, b = L.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / L.reduce((s, p) => s + (p[0] - mx) ** 2, 0), a = my - b * mx, tot = L.reduce((s, p) => s + (p[1] - my) ** 2, 0), du = L.reduce((s, p) => s + (p[1] - a - b * p[0]) ** 2, 0); return { a, b, r2: 1 - du / tot }; };

// Mỗi đội luôn có đúng một pháp sư, một hỗ trợ..., nên trung bình của mỗi nhóm vai luôn là 50% dù cả nhóm mạnh hay yếu.
// Vì vậy phải so mỗi con với đường độ hiếm của chính nhóm vai nó. w: tỉ lệ thắng đã đưa các nhóm về cùng một mốc; tho: số đo thô
const DOC = 3.5; // số điểm % thắng mong muốn cho mỗi bậc hiếm, ứng với CB.doHiem.buoc = 0,05
const doRong = async (n, o = {}, rieng, doc) => { const K = await chia('rong', { n, o }, rieng), L = BK.map(k => ({ k, r: bac6(k), tho: pt(K[k]), g: KN[k].vai })), tb = (M, f) => M.reduce((s, x) => s + x[f], 0) / M.length, NH = [...new Set(L.map(x => x.g))].map(g => L.filter(x => x.g === g));
  const b = doc ?? NH.reduce((s, M) => s + M.reduce((t, x) => t + (x.r - tb(M, 'r')) * (x.tho - tb(M, 'tho')), 0), 0) / NH.reduce((s, M) => s + M.reduce((t, x) => t + (x.r - tb(M, 'r')) ** 2, 0), 0), a0 = 50 - b * tb(L, 'r');
  for (const M of NH) { const a = tb(M, 'tho') - b * tb(M, 'r'); for (const x of M) { x.w = x.tho - a + a0; x.dich = a0 + b * x.r; x.lech = x.w - x.dich; } } const TB = Object.fromEntries(RL.map(r => [r, tb(L.filter(x => x.r === r), 'w')])); return { L, NH, TB, b, d6: noiSuy(RL.map(r => [r, TB[r]])) }; };
const lechChuan = L => Math.sqrt(L.reduce((s, x) => s + x.lech ** 2, 0) / L.length);
const inRong = ({ L, TB, b, d6 }) => { for (const r of RL) { const M = L.filter(x => x.r === r).sort((a, b) => b.w - a.w); console.log(HIEM[r].padEnd(12), `TB ${pc(TB[r])}`, `từ ${pc(M.at(-1).w)} (${B[M.at(-1).k][0]}) tới ${pc(M[0].w)} (${B[M[0].k][0]})`); } const x = [...L].sort((a, b) => Math.abs(b.lech) - Math.abs(a.lech)).slice(0, 8); console.log(`mỗi bậc hiếm +${pc(b, 2)} điểm %, R² ${d6.r2.toFixed(4)}, lệch chuẩn ${pc(lechChuan(L), 2)}. Lệch nhất: ${x.map(y => `${B[y.k][0]} ${pc(y.lech)}`).join(', ')}`); };

const ghiRieng = rieng => { const f = path.join(__dirname, '..', 'can-bang.js'); let s = fs.readFileSync(f, 'utf8'); const L = Object.entries(rieng).map(([k, x]) => `${k.includes('-') ? `'${k}'` : k}: ${x}`), h = []; for (let i = 0; i < L.length; i += 6) h.push('    ' + L.slice(i, i + 6).join(', ') + ','); s = s.replace(/  rieng: \{\n[\s\S]*?\n  \},/, `  rieng: {\n${h.join('\n')}\n  },`); fs.writeFileSync(f, s); };
// Trung bình hệ số của mỗi nhóm vai được giữ nguyên, để chỉnh từng con mà không làm cả một vai trôi lên hay xuống
const can = async vong => { let R_ = { ...CB.rieng }; const tb = (M, r) => M.reduce((s, x) => s + r[x.k], 0) / M.length; for (let v = 0; v < vong; v++) { const n = v < vong - 2 ? 50000 : 100000, q = await doRong(n, {}, R_, DOC); console.log(`— vòng ${v + 1}, ${n} trận`); inRong(q); const g = v < vong - 2 ? .009 : .006; for (const M of q.NH) { const cu = tb(M, CB.rieng); for (const x of M) R_[x.k] *= 1 - g * x.lech; const m = tb(M, R_); for (const x of M) R_[x.k] = Math.round(R_[x.k] * cu / m * 1000) / 1000; } } ghiRieng(R_); const q = await doRong(120000, {}, R_); console.log('— sau khi ghi'); inRong(q); };

// Chỉnh hệ số vai: thêm một con vai nào vào đội xếp tùy ý cũng không nên làm đội mạnh hẳn hay yếu hẳn đi
const canVai = async vong => { const VL = Object.keys(VAI), F = Object.fromEntries(VL.map(v => [v, 1])), DEM = [0, 1, 2, 3]; for (let i = 0; i <= vong; i++) { const rieng = Object.fromEntries(BK.map(k => [k, CB.rieng[k] * F[KN[k].vai]])), K = await chia('vai', { n: i === vong ? 60000 : 30000 }, rieng), D = {}; for (const v of VL) { const P = DEM.map(c => K[v + ':' + c]), n = P.reduce((s, c) => s + c[1], 0), mx = DEM.reduce((s, c) => s + c * P[c][1], 0) / n; D[v] = DEM.reduce((s, c) => s + P[c][1] * (c - mx) * (pt(P[c]) - 50), 0) / DEM.reduce((s, c) => s + P[c][1] * (c - mx) ** 2, 0); } console.log(`— vòng ${i + 1}: ` + VL.map(v => `${v} ×${F[v].toFixed(3)} [${DEM.map(c => pc(pt(K[v + ':' + c]), 0)).join(' ')}] dốc ${pc(D[v])}`).join(' | ')); if (i < vong) { for (const v of VL) F[v] *= 1 - .0085 * D[v]; const m = VL.reduce((s, v) => s + F[v] * BK.filter(k => KN[k].vai === v).length, 0) / BK.length; for (const v of VL) F[v] /= m; } }
  const f = path.join(__dirname, '..', 'can-bang.js'); let t = fs.readFileSync(f, 'utf8'); for (const v of VL) t = t.replace(new RegExp(`(    ${v}: \\{ mau: )[\\d.]+(, danh: )[\\d.]+`), (_, a, b) => a + (CB.vai[v].mau * F[v]).toFixed(3) + b + (CB.vai[v].danh * F[v]).toFixed(3)); fs.writeFileSync(f, t); };

const MUC = [['0★', {}], ['5★', { sa: 5 }], ['5★, 7 điểm', { sa: 5, kc: 4, kn: 3 }], ['+, 8 điểm', { sa: 5, bc: 1, kc: 5, kn: 3 }], ['++, 9 điểm', { sa: 5, bc: 2, kc: 5, kn: 4 }]];
const doTT = async (n, L = [{}, { kc: 5, kn: 2 }, { kc: 2, kn: 5 }], nen = {}) => { const D = await Promise.all(BK.map(k => gui('tt', { n, k, L, nen }))); return BK.map((k, i) => { const w = L.map((_, q) => pt(D[i][q])); return { k, nen: w[0], c: w[1] - w[0], p: w[2] - w[0] }; }); };
const inTT = L => { const tb = f => L.reduce((s, x) => s + x[f], 0) / L.length, lc = f => Math.sqrt(L.reduce((s, x) => s + (x[f] - tb(f)) ** 2, 0) / L.length); console.log(`Chiêu 5, nội tại 2: +${pc(tb('c'))} (lệch chuẩn ${pc(lc('c'))}); Chiêu 2, nội tại 5: +${pc(tb('p'))} (${pc(lc('p'))})`); for (const f of ['c', 'p']) { const M = [...L].sort((a, b) => a[f] - b[f]); console.log(f === 'c' ? 'Chiêu' : 'Nội tại', 'thấp:', M.slice(0, 8).map(x => `${x.k} ${pc(x[f])}`).join(', '), '| cao:', M.slice(-8).reverse().map(x => `${x.k} ${pc(x[f])}`).join(', ')); } };
const doKho = async n => { const K = {}; const J = (t, loai, x, lv) => Promise.all(MUC.map(([, o]) => gui('may', { n, loai, x, o, lv }).then(r => r.x[0] / r.x[1]))).then(r => { K[t] = r; }); await Promise.all([...[0, 2, 4, 6, 7].map(i => J(`Trùm đảo ${i + 1}, đội cùng cấp`, 'ai', [i, 4], X.stageFoe(i, 4).lv)), ...[0, 1, 2].flatMap(c => [0, 3, 6].map(i => J(`Ác mộng ${'I'.repeat(c + 1)}, đảo ${i + 1}`, 'ac', [i, c]))), J('Cự Long, phần máu bào mỗi lượt', 'trum', ['lua', 20]), J('Cự Long nổi cuồng', 'trum', ['lua', 20, undefined, 1]), J('Tháp, tầng leo tới trong một lượt', 'thap', null)]); return K; };

const chinh = async () => {
  const [lenh = 'tatca', a1] = process.argv.slice(2), t0 = Date.now();
  if (lenh === 'rong') inRong(await doRong(+a1 || 60000));
  else if (lenh === 'can') await can(+a1 || 7);
  else if (lenh === 'canvai') await canVai(+a1 || 5);
  else if (lenh === 'tt') inTT(await doTT(+a1 || 2500));
  else if (lenh === 'kho') { const K = await doKho(+a1 || 300); console.log(MUC.map(m => m[0]).join(' | ')); for (const t in K) console.log(t, K[t].map(x => t.startsWith('Tháp') ? pc(x) : pc(x * 100, 0) + '%').join(' | ')); }
  else {
    const q = await doRong(120000); inRong(q); let o = `# Kết quả cân bằng\n\nTệp này do \`node cong-cu/gia-lap.js\` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).\n\n`;
    const s = lechChuan(q.L), xa = [...q.L].sort((a, b) => Math.abs(b.lech) - Math.abs(a.lech))[0];
    o += `## 1. Đường sức mạnh theo độ hiếm\n\n120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.\n\n` + bang(['Độ hiếm', 'Nền', 'Số rồng', 'Trung bình', 'Thấp nhất', 'Cao nhất'], RL.map(r => { const M = q.L.filter(x => x.r === r).sort((a, b) => a.w - b.w); return [HIEM[r], '×' + pc(NEN6[r], 2), M.length, pc(q.TB[r]) + '%', `${pc(M[0].w)}% (${B[M[0].k][0]})`, `${pc(M.at(-1).w)}% (${B[M.at(-1).k][0]})`]; }))
      + `\nMỗi bậc hiếm hơn thêm trung bình **${pc(q.b, 2)} điểm phần trăm** thắng. Độ thẳng của đường: R² = ${q.d6.r2.toFixed(4).replace('.', ',')} (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình ${pc(s, 2)} điểm; lệch nhất là ${B[xa.k][0]}, ${xa.lech > 0 ? '+' : ''}${pc(xa.lech)} điểm. Sai số của phép đo khoảng ±0,7 điểm.\n\n`;
    const N = 6000, C = await Promise.all(RL.flatMap(r => TENNAC.map((_, c) => gui('nac', { n: N, r, c }).then(x => [r, c, pt(x.x)])))), G = (r, c) => C.find(x => x[0] === r && x[1] === c)[2];
    o += `## 2. Độ hiếm × sao × bậc\n\nMột con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. ${N} trận mỗi ô.\n\n` + bang(['Độ hiếm', ...TENNAC], RL.map(r => [HIEM[r], ...TENNAC.map((_, c) => pc(G(r, c), 0) + '%')])) + '\n';
    console.log(RL.map(r => HIEM[r].padEnd(12) + TENNAC.map((_, c) => pc(G(r, c), 0).padStart(4)).join('')).join('\n'));
    const V = await chia('vai', { n: 60000 }); o += `## 3. Vai trò\n\n60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.\n\n` + bang(['Vai', 'Không có', '1 con', '2 con', 'Từ 3 con'], Object.keys(VAI).map(v => [VAI[v].t, ...[0, 1, 2, 3].map(i => pc(pt(V[v + ':' + i])) + '%')])) + '\n'; console.log(Object.keys(VAI).map(v => v.padEnd(9) + [0, 1, 2, 3].map(i => pc(pt(V[v + ':' + i])).padStart(6)).join('')).join('\n'));
    const DOI = [[-1, 0], [-1, 5], [-1, 7], [1, 0], [1, 5], [2, 0], [2, 5], [2, 7], [3, 0], [3, 5], [3, 7]], M = 3000, ten = ([r, c]) => `${HIEM[r]} ${TENNAC[c]}`, D = {}; await Promise.all(DOI.flatMap((a, i) => DOI.map((b, j) => i < j ? gui('doi', { n: M, a, b }).then(x => { D[i + ':' + j] = pt(x.x); }) : 0)));
    o += `## 4. Cả đội gặp cả đội\n\nHàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. ${M} trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.\n\n` + bang(['', ...DOI.map(ten)], DOI.map((a, i) => [`**${ten(a)}**`, ...DOI.map((b, j) => i === j ? '–' : pc(i < j ? D[i + ':' + j] : 100 - D[j + ':' + i], 0))])) + '\n';
    const L = await doTT(2500); inTT(L); const tb = f => L.reduce((s, x) => s + x[f], 0) / L.length, P = [...L].sort((a, b) => Math.max(a.c, a.p) - Math.max(b.c, b.p));
    o += `## 5. Tinh thông\n\nMột con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.\n\nTrung bình: dồn Chiêu (5/2) **+${pc(tb('c'))}**, dồn nội tại (2/5) **+${pc(tb('p'))}**.\n\n` + bang(['Rồng', 'Độ hiếm', 'Dồn Chiêu', 'Dồn nội tại', 'Hướng nên học'], [...L].sort((a, b) => bac6(b.k) - bac6(a.k) || b.c + b.p - a.c - a.p).map(x => [B[x.k][0], HIEM[bac6(x.k)], '+' + pc(x.c), '+' + pc(x.p), Math.abs(x.c - x.p) < 3 ? 'Cả hai' : x.c > x.p ? 'Chiêu' : 'Nội tại'])) + `\nÍt lợi nhất: ${P.slice(0, 3).map(x => B[x.k][0]).join(', ')}. Nhiều lợi nhất: ${P.slice(-3).map(x => B[x.k][0]).join(', ')}.\n\n`;
    const Q = await doRong(80000, { sa: 5, bc: 2, kc: 5, kn: 4 }); console.log('— tối đa'); inRong(Q);
    o += `## 6. Khi mọi rồng đều tối đa\n\n5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.\n\n` + bang(['Độ hiếm', 'Trung bình', 'Thấp nhất', 'Cao nhất'], RL.map(r => { const M = Q.L.filter(x => x.r === r).sort((a, b) => a.w - b.w); return [HIEM[r], pc(Q.TB[r]) + '%', `${pc(M[0].w)}% (${B[M[0].k][0]})`, `${pc(M.at(-1).w)}% (${B[M.at(-1).k][0]})`]; })) + `\nR² = ${Q.d6.r2.toFixed(4).replace('.', ',')}.\n\n`;
    const E = []; for (let i = 0; i < MUC.length; i++) for (let j = 0; j < i; j++) E.push([i, j]); const F = {}; await Promise.all(E.map(([i, j]) => gui('muc', { n: 3000, a: MUC[i][1], b: MUC[j][1] }).then(x => { F[i + ':' + j] = pt(x.x); })));
    o += `## 7. Đầu tư gặp đầu tư\n\nHai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.\n\n` + bang(['', ...MUC.map(m => m[0])], MUC.map((m, i) => [`**${m[0]}**`, ...MUC.map((_, j) => i === j ? '–' : pc(i > j ? F[i + ':' + j] : 100 - F[j + ':' + i], 0))])) + '\n';
    const K = await doKho(300); o += `## 8. Độ khó đấu máy\n\n300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.\n\n` + bang(['', ...MUC.map(m => m[0])], Object.keys(K).sort((a, b) => a.localeCompare(b, 'vi')).map(t => [t, ...K[t].map(x => t.startsWith('Tháp') ? pc(x, 0) : pc(x * 100, 0) + '%')])) + '\n';
    const T = await Promise.all(Object.keys(THUC).map(k => gui('tt', { n: 2500, k, L: [{}, { th: 'a' }, { th: 'b' }] }).then(d => [k, pt(d[0]), pt(d[1]), pt(d[2])]))); o += `## 9. Thức tỉnh\n\nSố điểm phần trăm thắng tăng thêm của mỗi nhánh.\n\n` + bang(['Rồng', 'Nhánh một', '', 'Nhánh hai', ''], T.map(([k, a, b, c]) => [B[k][0], THUC[k].a.t, '+' + pc(b - a), THUC[k].b.t, '+' + pc(c - a)]));
    fs.writeFileSync(path.join(__dirname, '..', 'docs', 'ket-qua-can-bang.md'), o.replace(/\+-/g, '−')); console.log('Đã ghi docs/ket-qua-can-bang.md');
  }
  console.log(`${Math.round((Date.now() - t0) / 1000)} giây`); process.exit(0);
};
chinh();
}
