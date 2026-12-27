// Kiểm tra luật sau mỗi lần sửa: node cong-cu/kiem-tra.js [số trận, mặc định 6000]
// Soi: đường độ hiếm tuyến tính, máu/Nộ/khiên hợp lệ, nhật ký dựng lại đúng trạng thái, cùng hạt cùng kết quả, mốc nào cũng kích hoạt, mã đội khứ hồi
const X = require('./nap.js'), fs = require('fs'), path = require('path'), vm = require('vm');
const { CB, T6, BK, THUC, EK, MOC, NEN6, KN, taMoc, taChieu, taNoiTai, diemTT, he6 } = X;
let dat = 0, hong = 0; const ok = (t, c, x = '') => { c ? dat++ : (hong++, console.log('HỎNG:', t, x)); }, R = n => Math.floor(Math.random() * n);

// ---------- Đường sức mạnh
{ const b = [0, 1, 2, 3, 4].map(r => NEN6[r] - NEN6[r - 1]); ok('độ hiếm tăng đều', b.every(x => x > 0 && Math.abs(x - b[0]) < .002), b.join(' ')); }
ok('mọi rồng có hệ số riêng và bốn mốc', BK.every(k => CB.rieng[k] > 0 && MOC[k]?.length === 4));
{ const d = { k: 'lucduc', lv: 20 }, L = [0, 1, 2, 3, 4, 5].map(sa => T6.lucChien({ ...d, sa })).concat([1, 2].map(bc => T6.lucChien({ ...d, sa: 5, bc }))); ok('mỗi nấc sao và bậc đều mạnh lên', L.every((x, i) => !i || x > L[i - 1]), L.join(' ')); }
ok('bản lưu cũ không có sao, bậc, tinh thông vẫn tính được', BK.every(k => Number.isFinite(T6.lucChien({ k, lv: 7 })) && he6({ k }) === NEN6[X.bac6(k)]));
ok('điểm Tinh thông', diemTT({ lv: 7 }) === 0 && diemTT({ lv: 8 }) === 1 && diemTT({ lv: 20 }) === 7 && diemTT({ lv: 20, bc: 2 }) === 9);
{ const xau = BK.flatMap(k => [taChieu(k), taChieu(k, '', 5), taNoiTai(k, '', 5), ...MOC[k].map(taMoc)].filter(t => !t || /undefined|NaN|null/.test(t)).map(t => k + ': ' + t)); ok('lời mô tả', !xau.length, xau.slice(0, 5).join('; ')); }
{ const T = BK.flatMap(k => MOC[k].map(m => m[0])); ok('tên mốc không trùng', new Set(T).size === T.length, T.filter((x, i) => T.indexOf(x) !== i).join(', ')); }

// ---------- Trận: cấp, sao, bậc, tinh thông, nhánh và luật đảo ngẫu nhiên
const doi = () => { const L = []; while (L.length < 6) { const k = BK[R(BK.length)]; if (!L.includes(k)) L.push(k); } return T6.xepDoi(L.map(k => ({ k, lv: 5 + R(16), sa: R(6), bc: R(3), kc: R(6), kn: R(6), ...(THUC[k] && R(2) ? { th: 'ab'[R(2)] } : {}) }))); };
const N = +process.argv[2] || 6000, thay = new Set(); let sai = 0, lech = 0, khac = 0, dai = 0;
for (let q = 0; q < N; q++) {
  const o = { a: doi(), b: doi(), hat: q + 1, cong: true, vung: [null, ...EK][q % 9] }, tr = T6.tao(o), V = {}; let g = 0, s1 = '';
  const an = L => { for (const e of L) { if (e.ten && e.e === 'noitai') thay.add(tr.u[e.u].k + ':' + e.ten); const v = V[e.t ?? e.u] ??= {}; if (e.hp != null) v.hp = e.hp; if (e.sh != null) v.sh = e.sh; if (e.e === 'no') v.no = e.no; if (e.e === 'guc') { v.hp = 0; v.no = 0; v.sh = 0; } } if (q % 40 === 0) s1 += JSON.stringify(L); };
  for (;;) { const r = T6.tiep(tr); an(r.nk); if (r.het != null) break; an(T6.lam(tr, T6.mayChon(tr)).nk); for (const u of tr.u) if (u.hp < 0 || u.hp > u.max || u.no < 0 || u.no > 4 || !Number.isFinite(u.hp) || u.sh > u.max * (CB.tran.khienMax + .01)) sai++; if (++g > 2000) { dai++; break; } }
  for (const u of tr.u) { const v = V[u.id] || {}; if ((v.hp ?? u.max) !== u.hp || (v.sh ?? 0) !== u.sh || (v.no ?? CB.tran.noMo) !== u.no) lech++; }
  if (q % 40 === 0) { const t2 = T6.tao(o); let s2 = ''; for (;;) { const r = T6.tiep(t2); s2 += JSON.stringify(r.nk); if (r.het != null) break; s2 += JSON.stringify(T6.lam(t2, T6.mayChon(t2)).nk); } if (s1 !== s2) khac++; }
}
ok('máu, Nộ, khiên hợp lệ', !sai, sai); ok('nhật ký dựng lại đúng trạng thái', !lech, lech); ok('không trận nào lặp vô hạn', !dai, dai); ok('cùng hạt cùng kết quả', !khac, khac);
{ const TINH = ['gay', 'nhan', 'cm', 'cuu', 'mien', 'xuyen', 'hut', 'them'], im = BK.flatMap(k => MOC[k].filter(m => !TINH.includes(m[1]) && !thay.has(k + ':' + m[0])).map(m => k + ':' + m[0])); ok('mốc nào cũng có lúc kích hoạt', !im.length || N < 5000, im.join(', ')); }
{ const L = [{ k: 'lua', lv: 20, o: 0, sa: 5, bc: 2, kc: 5, kn: 4 }], tr = T6.tao({ a: L, b: L, phang: true }); ok('đấu công bằng bỏ hết sao, bậc, tinh thông', tr.u.every(u => !u.hk.length)); }

// ---------- Mã đội: lấy thẳng hàm trong game.js
{ const s = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8').split('\n').filter(x => /^const (toCode6S|fromCode6S) =/.test(x)).join('\n'), doc = ['can-bang.js', 'data.js', 'ky-nang.js', 'tran6.js'].map(f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8')).join('\n');
  const Z = vm.runInNewContext(doc + s + ';({ toCode6S, fromCode6S, toCode6 })', { console, Math }), g = t => JSON.stringify(t.map(d => [d.k, d.lv, d.o, d.sa || 0, d.bc || 0, d.kc || 0, d.kn || 0])); let x = 0, cu = 0;
  for (let i = 0; i < 2000; i++) { const L = [0, 1, 2, 3, 4, 5].map(o => { const d = { k: BK[R(BK.length)], lv: 20, o }, sa = R(6); if (sa) d.sa = sa; if (sa === 5 && R(2)) d.bc = 1 + R(2); const kc = R(6), kn = Math.min(5, diemTT(d) - kc, R(6)); if (kc) d.kc = kc; if (kn > 0) d.kn = kn; return d; }), r = Z.fromCode6S('Hưng-' + Z.toCode6S(L)); if (!r || g(r.t) !== g(L)) x++; const M = L.map(({ k, o }) => ({ k, lv: 5 + R(16), o })), c = Z.fromCode6S(Z.toCode6(M)); if (!c || g(c.t) !== g(M)) cu++; }
  ok('mã đội 32 ký tự', !x, x); ok('mã đội 18 ký tự cũ vẫn đọc được', !cu, cu); }
// ---------- Sự kiện, giải đấu, thức tỉnh
{ const { SK, GD, coThuc, bac6, B } = X; let x = 0; for (let t = Date.UTC(2026, 11, 27, 5), i = 0; i < 420; i++, t += 864e5) { const s = SK.nay(t); if (s && (!(s.het > t) || !s.moc.length || !s.ten)) x++; for (let j = 0; s?.dau && j < 3; j++) { const u = SK.dich(s, j).u; if (new Set(u.map(y => y.o)).size !== u.length || u.some(y => !B[y.k] || y.o == null)) x++; } } ok('lịch sự kiện hơn một năm hợp lệ', !x, x); ok('mùng 1 Tết 2027 và 2028 nằm trong sự kiện', SK.nay(new Date(2027, 1, 6, 9).getTime())?.id === 'tet27' && SK.nay(new Date(2028, 0, 26, 9).getTime())?.id === 'tet28');
  ok('chỉ rồng Huyền thoại trở lên được thức tỉnh', BK.filter(coThuc).length > 0 && BK.filter(coThuc).every(k => bac6(k) >= 3), BK.filter(coThuc).join(' '));
  (async () => { const D = [0, 1, 2, 3].map(i => GD.khach(77, i)), a = await GD.xep(D, 77, true), b = await GD.xep([...D].reverse(), 77, true), s = r => r.hang.map(h => `${h.n}${h.diem}.${h.van}`).join('|'); ok('giải đấu ra cùng bảng trên mọi máy', s(a) === s(b), s(a) + ' khác ' + s(b)); ket(); })(); }
function ket() { console.log(`${dat} đạt, ${hong} hỏng`); process.exit(hong ? 1 : 0); };
