// Bộ máy trận 6v6. Không đụng tới màn hình: nhận một hành động, tính xong, trả về nhật ký sự kiện để giao diện diễn lại.
// Đánh tay, tự động, đối thủ máy và bài mô phỏng đều đi qua cùng ba hàm: tiep -> hopLe -> lam.
const T6 = (() => {
  // ---------- Khởi tạo
  // Mỗi rồng trong đội có thể kèm: mau, danh (nhân máu, sức đánh), khang (tỉ lệ kháng trạng thái), lan (số lượt mỗi vòng), trum (dữ liệu giai đoạn), th (nhánh thức tỉnh a hoặc b), ti (phần máu còn lại), hp, no (máu và Nộ lúc vào trận)
  // a, b: đội dạng [{ k, lv, o }], o: ô 0-2 hàng trước, 3-5 hàng sau, cột = o % 3. hat: hạt ngẫu nhiên, cùng hạt và cùng lệnh thì ra cùng kết quả
  const tao = ({ a, b, hat = Date.now(), nguoi = false, so = {}, cong = false, vung = null, phang = false }) => { // phang: true bỏ độ hiếm và sao cho cả hai bên, 'dich' chỉ bỏ cho bên địch (ải, tháp, trùm có hệ số riêng)
    const S = { ...SO.chung, ...(nguoi ? SO.nguoi : {}), ...so }, tr = { S, phang, hat: hat >>> 0 || 1, v: 0, hang: [], den: null, luot: 0, nk: [], het: null, u: [], vung };
    tr.cg = cong ? [congHuong(a), congHuong(b)].map(L => Object.assign({}, ...L.map(x => x.c))) : [{}, {}];
    [a, b].forEach((d, s) => d.filter(Boolean).forEach(x => taoCon(tr, s, x)));
    if (![0, 1].every(s => tr.u.some(u => u.s === s))) throw Error('Mỗi bên cần ít nhất một rồng');
    for (const u of tr.u) { const g = tr.cg[u.s]; if (vung === 'bang') khien(tr, u, .08); if (g.khien) khien(tr, u, g.khien); if (g.nhanh) { u.st.nhanh = { n: g.nhanh, moi: 0 }; gi(tr, 'tt', { u: u.id, tt: 'nhanh', n: g.nhanh }); } }
    for (const u of tr.u) { if (u.p.khi === 'motran') chay(tr, u, u.p.lam, {}); moc(tr, u, 'motran'); }
    return tr;
  };
  const taoCon = (tr, s, x) => { const S = tr.S, st = stats(x.k, x.lv), fl = tr.phang === true || tr.phang && s && !x.ac, kc = fl ? 0 : x.kc || 0, kn = fl ? 0 : x.kn || 0, n = kn6(x.k, x.th, kc, kn), w = VAI[n.vai], g = tr.cg[s], cs = (n.cs || 1) * (1 + theThuc(x.k, x.th)) * (tr.phang === true || tr.phang && s ? 1 : he6(x)) * heTT(x.k, kc, kn), max = Math.round(st.hp * cs * w.mau * S.mau * (x.mau || 1) * (1 + (g.mau || 0))); const u = { id: tr.u.length, s, o: x.o, k: x.k, lv: x.lv, th: x.th, bc: x.bc, max, hp: x.hp ? Math.min(max, x.hp) : x.ti ? Math.max(1, Math.round(max * x.ti)) : max, dg: st.atk * cs * w.danh * (x.danh || 1) * (1 + (g.danh || 0)), thu: st.def * w.thu * (1 + (g.thu || 0)), spd: st.spd * (1 + (g.toc || 0)), el: els(x.k)[0], n, p: n.noitai, hk: mocCua(x.k, kc, kn), mk: {}, kieu: n.thuong[1], khang: x.khang || 0, no: x.no ?? S.noMo, sh: 0, st: {}, dem: {}, vg: { tang: 0 }, lan: x.lan || 1, to: Math.max(1, x.mau || 1), trum: x.trum || null, ac: x.ac || 0, kc, kn, pha: 0, don: x.trum?.don ? { ...x.trum.don } : null }; tr.u.push(u); return u; };
  // Cộng hưởng đội: tối đa một theo hệ, một chủ đề, một phối hợp vai. Trả về [{ t, g, c }]
  const CHUDE = [['Vương quốc côn trùng', ['ngocdao', 'mongdiep', 'thientuc', 'matvuong'], 2, 'Vào trận được Nhanh 1 vòng', { nhanh: 1 }], ['Đại dương', ['dat-nuoc', 'nuoc-quang', 'hainguyet', 'am-nuoc', 'nuoc'], 3, 'Vào trận có khiên 5%', { khien: .05 }], ['Lễ hội', ['keobong', 'dieugiay', 'vuanh', 'lachong', 'truclam'], 3, 'Cuối vòng cả đội hồi 2% máu', { hoi: .02 }]];
  const HEMANH = { lua: ['danh', 'sức đánh'], am: ['danh', 'sức đánh'], sam: ['toc', 'tốc độ'], cay: ['mau', 'máu'], nuoc: ['mau', 'máu'], dat: ['thu', 'phòng thủ'], bang: ['thu', 'phòng thủ'], quang: ['cuu', 'hồi máu và khiên'] };
  const VAIHOP = [[['dodon', 'hotro'], 'Khiên và hồi máu mạnh thêm 5%', { cuu: .05 }], [['khongche', 'phapsu'], 'Dễ gây trạng thái hơn 5%', { tt: .05 }], [['dausi', 'satthu'], 'Chí mạng thêm 3%', { cm: .03 }]];
  const congHuong = d => { const K = d.filter(Boolean).map(x => x.k), R = [], dem = {}; K.forEach(k => { const e = els(k)[0]; dem[e] = (dem[e] || 0) + 1; }); const [e, n] = Object.entries(dem).sort((a, b) => b[1] - a[1])[0] || [];
    if (n >= 2) { const f = n >= 4 ? .06 : .03; R.push({ loai: 'he', e, t: `${n} rồng hệ ${E[e].t}`, g: `Cả đội thêm ${f * 100}% ${HEMANH[e][1]}`, c: { [HEMANH[e][0]]: f } }); } else if (n === 1 && Object.keys(dem).length >= 6) R.push({ loai: 'he', t: 'Đủ 6 hệ khác nhau', g: 'Đòn khắc hệ lên đội nhẹ đi 5%', c: { khac: .05 } });
    const c = CHUDE.find(([, L, m]) => new Set(K.filter(k => L.includes(k))).size >= m); if (c) R.push({ loai: 'chude', t: c[0], g: c[3], c: c[4] }); const v = VAIHOP.find(([L]) => L.every(x => K.some(k => KN[k].vai === x))); if (v) R.push({ loai: 'vai', t: v[0].map(x => VAI[x].t).join(' và '), g: v[1], c: v[2] }); return R; };
  const rnd = tr => { tr.hat = tr.hat + 0x6D2B79F5 >>> 0; let t = tr.hat; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const trung = (tr, p) => p >= 1 || rnd(tr) < p;
  const gi = (tr, e, x) => { tr.nk.push({ e, ...x }); };
  const hang = o => o < 3 ? 0 : 1, cot = o => o % 3;
  const dong = (tr, s) => tr.u.filter(u => u.s === s && u.hp > 0), dich = (tr, u) => dong(tr, 1 - u.s), ban = (tr, u) => dong(tr, u.s);
  const tiMau = u => u.hp / u.max, yeuNhat = L => [...L].sort((x, y) => tiMau(x) - tiMau(y) || x.id - y.id);

  // ---------- Nộ: cửa duy nhất được đổi Nộ. loai: thuong (đánh thường), tang (đồng đội cho), rieng (tự nội tại), rut (địch lấy)
  const doiNo = (tr, u, d, loai, tu) => {
    if (u.hp <= 0 || !d) return 0; let n;
    if (d > 0) { if (loai === 'thuong' && u.st.phong) return 0; n = Math.min(d, tr.S.noMax - u.no); if (loai === 'tang') { n = Math.min(n, tr.S.tangMax - u.vg.tang); u.vg.tang += Math.max(0, n); } }
    else { if (u.st.vungtam) return 0; n = -Math.min(-d, 1, u.no); if (n) u.st.vungtam = { n: u.khang ? 3 : 2 }; }
    if (!n || n < 0 && d > 0) return 0; u.no += n; gi(tr, 'no', { u: u.id, d: n, no: u.no, tu: tu?.id, loai }); return n;
  };
  // Nhờn thuốc: trong một vòng, lần hồi hoặc khiên thứ hai trở đi lên cùng một con chỉ được một phần. Về cuối trận cũng yếu dần
  const nhon = (tr, u) => { const S = tr.S, x = (u.vg.cuu ? S.nhon : 1) * (tr.v >= S.kietVong ? S.nhonKiet : 1); u.vg.cuu = 1; return x; };
  const hoi = (tr, u, x, tu) => { if (u.hp <= 0 || u.hp >= u.max) return 0; if (tu && tr.v) x *= nhon(tr, u); if (tu) x *= mocX(tr, tu, 'cuu'); x *= 1 + (tr.cg[u.s].cuu || 0); if (tr.vung === 'am') x *= .5; const d = Math.min(u.max - u.hp, Math.round(x / u.to)); if (d > 0) { u.hp += d; gi(tr, 'hoi', { u: u.id, d, hp: u.hp, tu: tu?.id }); } return d; };
  const khien = (tr, u, f, tu) => { if (u.hp <= 0) return; if (tu) f *= mocX(tr, tu, 'cuu'); f = f / u.to * (1 + (tr.cg[u.s].cuu || 0)); if (tr.v) f *= nhon(tr, u); const s = Math.min(Math.round(u.max * tr.S.khienMax), u.sh + Math.round(u.max * f)), d = s - u.sh; if (d > 0) { u.sh = s; gi(tr, 'khien', { u: u.id, d, sh: s, tu: tu?.id }); } };
  // Đặt trạng thái. doi: đang là lần dội lại nên không dội nữa
  const datTT = (tr, tu, u, e, lop = 1, doi = false) => {
    if (u.hp <= 0) return false; const d = TT[e];
    if (d.khoa && (u.st.tinh || u.st.bang || u.st.choang || u.st.mong)) return false; if (d.xau && (u.p.mien === e || u.hk.some(h => h.khi === 'mien' && h.tt.includes(e)))) { gi(tr, 'mien', { u: u.id, tt: e }); return false; }
    if (d.xau && tu && tu.s !== u.s) { if (u.khang && trung(tr, u.khang)) { gi(tr, 'mien', { u: u.id, tt: e }); return false; } if (!doi && u.p.khi === 'doitt' && tu.hp > 0 && trung(tr, u.p.tile)) { gi(tr, 'noitai', { u: u.id }); datTT(tr, u, tu, e, lop, true); return false; } }
    if (e === 'nhanh' && u.st.cham) { delete u.st.cham; gi(tr, 'xoatt', { u: u.id, tt: 'cham' }); return true; } if (e === 'cham' && u.st.nhanh) { delete u.st.nhanh; gi(tr, 'xoatt', { u: u.id, tt: 'nhanh' }); return true; }
    const c = u.st[e], m = { n: d.n, moi: tr.luot }; if (d.lop) m.lop = Math.min(d.lop, (c?.lop || 0) + lop); if (e === 'chay') m.x = Math.max(c?.x || 1, tu?.p.khi === 'gaytt' && tu.p.tt === e ? tu.p.lam[0][1] : 1);
    u.st[e] = m; gi(tr, 'tt', { u: u.id, tt: e, n: m.n, lop: m.lop, tu: tu?.id }); return true;
  };
  const thanhTay = (tr, u, n) => { Object.keys(u.st).filter(e => TT[e].xau).sort((x, y) => TT[y].xau - TT[x].xau).slice(0, n).forEach(e => { delete u.st[e]; gi(tr, 'xoatt', { u: u.id, tt: e }); }); };
  const tangDanh = (tr, u, f, n, tu) => { if (u.hp <= 0) return; const c = u.st.tang; u.st.tang = { n: Math.max(n, c?.n || 0), f: Math.max(f, c?.f || 0), moi: tr.luot }; gi(tr, 'tt', { u: u.id, tt: 'tang', n: u.st.tang.n, tu: tu?.id }); };

  // ---------- Mốc Tinh thông. t: đối thủ liên quan, m: loại đòn
  const dkMoc = (tr, u, t, h, m) => !h.neu || h.neu.every(e => e === 'chieu' || e === 'thuong' ? m?.[e] : e === 'can' ? m?.canchien : e === 'muon' ? tr.v >= 4 : e === 'nuamau' ? nuaMau(u) : e === 'cokhien' ? u.sh > 0 : !t ? false : e === 'yeu' ? tiMau(t) < .4 : e === 'khoe' ? tiMau(t) > .7 : e === 'khien' ? t.sh > 0 : e === 'hetno' ? !t.no : e === 'nhieuno' ? t.no >= 3 : e === 'truoc' ? !hang(t.o) : e === 'sau' ? !!hang(t.o) : !!t.st[e]);
  const moc = (tr, u, khi, x = {}, m) => { for (const h of u.hk) { if (h.khi !== khi || u.hp <= 0 && khi !== 'guc' || !dkMoc(tr, u, x.t, h, m) || h.moivong && u.mk[h.i] === tr.v || h.moi && tr.v % h.moi || h.moc && (u.mk[h.i] || tiMau(u) >= h.moc) || !trung(tr, h.tile ?? 1)) continue; u.mk[h.i] = tr.v || 1; gi(tr, 'noitai', { u: u.id, ten: h.ten }); chay(tr, u, h.lam, x); } };
  const mocX = (tr, u, khi, t, m, f = 'x') => { let x = 1; for (const h of u.hk) if (h.khi === khi && dkMoc(tr, u, t, h, m)) x *= h[f]; return x; };
  const mocC = (u, khi, f) => { let x = 0; for (const h of u.hk) if (h.khi === khi) x += h[f] || 0; return x; };
  // ---------- Sát thương
  const nuaMau = u => u.hp < u.max / 2;
  // Sức đánh hiện tại, gồm mọi thứ cộng thêm không phụ thuộc mục tiêu
  const sucDanh = (tr, u) => { let a = u.dg * (1 + (u.st.tang?.f || 0)) * (1 + (u.nong || 0)); const p = u.p; if (p.khi === 'danh') { const [v, x, m] = p.lam[0]; if (v === 'tich') a *= 1 + Math.min(m, x * Math.max(0, tr.v - 1)); if (v === 'chuoi') a *= 1 + Math.min(m, x * (u.dem.chuoi || 0)); } if (p.khi === 'cauvong' && u.mau === 0) a *= p.danh; for (const w of ban(tr, u)) if (w !== u && w.p.khi === 'cungcot' && cot(w.o) === cot(u.o)) a *= w.p.x; return a; };
  // Hệ số chỉ phụ thuộc người đánh và mục tiêu. m: { thuong, chieu, canchien, don }
  const heSo = (tr, u, t, m) => {
    let x = mult(u.el, t.k) ** tr.S.khac; if (x > 1) x *= 1 - (tr.cg[t.s].khac || 0); if (tr.vung === 'dat') x *= hang(u.o) ? hang(t.o) ? 1.05 : .945 : hang(t.o) ? 1 : .9; const p = u.p, q = t.p, dk = !p.neu || p.neu === 'thuong' && m.thuong || p.neu === 'dondau' && !u.dem.danh || p.neu === 'donthu3' && (u.dem.danh || 0) % 3 === 2;
    if (p.khi === 'danh' && dk && (!p.can || t.st[p.can]) && p.lam[0][0] === 'nhan') x *= p.lam[0][1];
    if (m.don && hang(t.o) && !m.boche && tr.u.some(w => w.s === t.s && w.hp > 0 && w.o === t.o - 3)) x *= tr.S.che;
    if (q.khi === 'chiu' && q.lam[0][0] === 'nhan' && (!q.neu || q.neu === 'nuamau' && nuaMau(t) || q.neu === 'thuong' && m.thuong)) x *= q.lam[0][1]; if (q.khi === 'cauvong' && t.mau === 1) x *= q.chiu; if (q.khi === 'ren') x *= 1 - q.giam * (t.dem.giap || 0); if (p.khi === 'ren' && m.chieu) x *= 1 + p.no * (u.dem.giap || 0); if (t.st.dauan) x *= 1.15; if (u.hk.length) x *= mocX(tr, u, 'gay', t, m); if (t.hk.length) x *= mocX(tr, t, 'nhan', u, m); return x;
  };
  const uoc = (tr, u, t, p, m) => sucDanh(tr, u) * p * heSo(tr, u, t, m) / (1 + t.thu * (t.st.vogiap ? .6 : 1) / 100);
  // Một đòn. Trả về sát thương trước khi trừ khiên, 0 nếu trượt. phu: sát thương do nội tại gây ra, không kích hoạt nội tại khác
  const danh = (tr, u, t, p, m = {}) => {
    if (u.hp <= 0 || t.hp <= 0) return 0; const q = t.p, S = tr.S; if (!m.phu && u.hk.some(h => h.khi === 'xuyen' && dkMoc(tr, u, t, h, m))) m = { ...m, xuyen: 1 };
    if (!m.phu) {
      const truot = u.st.loa && trung(tr, .35), ne = !truot && (t.ne ? (t.ne--, true) : tr.v <= 2 && ban(tr, t).some(w => w.p.khi === 'nedoi' && tr.v <= w.p.vong && trung(tr, w.p.tile)));
      if (truot || ne) { gi(tr, truot ? 'truot' : 'ne', { u: u.id, t: t.id }); u.dem.chuoi = 0; return 0; }
    }
    let d = uoc(tr, u, t, p, m) * (m.moino ? 1 + m.moino * t.no : 1) * (.94 + rnd(tr) * .12), cm = false;
    if (!m.phu) { const c = u.p.khi === 'chimang' && (!u.p.neu || !u.dem.danh) ? u.p : null; cm = u.p.khi === 'ngoilua' && t.st.chay ? true : trung(tr, (c ? c.tile : S.chimang) + (tr.cg[u.s].cm || 0) + mocC(u, 'cm', 'them')); if (cm) d *= (c?.x || S.chimangX) + mocC(u, 'cm', 'x'); }
    if (q.khi === 'chiu' && q.lam[0][0] === 'tran') d = Math.min(d, t.max * q.lam[0][1]); if (q.khi === 'longday' && !m.phu) { t.vg.dd = (t.vg.dd || 0) + 1; if (t.vg.dd > q.sau) d *= q.x; }
    d = Math.max(1, Math.round(d)); const che = !m.phu && ban(tr, t).find(w => w !== t && w.th === 'b' && w.k === 'dat-cay'); let chia = 0; if (che && che.hp > d * CB.thucTinh.tanChe + 1) { chia = Math.round(d * CB.thucTinh.tanChe); d -= chia; }
    let con = d, chan = 0; const coKhien = t.sh > 0; if (t.sh && !m.xuyen) { chan = Math.min(t.sh, con); t.sh -= chan; con -= chan; } t.hp = Math.max(0, t.hp - con);
    gi(tr, 'danh', { u: u.id, t: t.id, d, chan, hp: t.hp, sh: t.sh, cm, khac: mult(u.el, t.k), kieu: m.phu ? 'phu' : m.chieu ? 'chieu' : 'thuong' });
    if (!m.phu && t.st.to && con > 0) for (const w of ban(tr, t)) if (w !== t && w.hp > 0 && w.st.to) { gi(tr, 'to', { u: t.id, t: w.id }); truMau(tr, w, con * TT.to.lan, 'to'); }
    if (chia) truMau(tr, che, chia, 'che'); if (tr.vung === 'bang' && coKhien && !t.sh && !m.phu && u.hp > 1 && !t.dem.vo) { t.dem.vo = 1; const p = Math.min(u.hp - 1, Math.round(d * .15)); if (p > 0) { u.hp -= p; gi(tr, 'phan', { u: t.id, t: u.id, d: p, hp: u.hp }); } }
    if (!m.phu) { u.dem.chuoi = (u.dem.chuoi || 0) + 1; t.dem.chuoi = 0; }
    if (t.hp > 0 && q.khi === 'mauxuong' && tiMau(t) < q.moc && (t.dem.moc || 0) < q.toida) { t.dem.moc = (t.dem.moc || 0) + 1; gi(tr, 'noitai', { u: t.id }); chay(tr, t, q.lam, {}); }
    if (!m.phu && q.khi === 'bitrung' && u.hp > 0 && (t.hp > 0 || q.lam[0][0] === 'phan') && (!q.neu || q.neu === 'canchien' && m.canchien || q.neu === 'chieu' && m.chieu) && !(q.moivong && t.vg.trung) && !(q.toida && (t.dem.trung || 0) >= q.toida) && trung(tr, q.tile ?? 1)) { t.vg.trung = 1; t.dem.trung = (t.dem.trung || 0) + 1; gi(tr, 'noitai', { u: t.id }); chay(tr, t, q.lam, { t: u, d }); }
    if (!m.phu && t.hp > 0 && q.khi === 'ren' && (t.dem.giap || 0) < q.toi) { t.dem.giap = (t.dem.giap || 0) + 1; if (t.dem.giap === q.toi) gi(tr, 'noitai', { u: t.id }); }
    if (!m.phu && t.hp > 0 && u.hp > 0 && u.p.khi === 'dausam') { t.dem.sam = (t.dem.sam || 0) + 1; if (t.dem.sam >= u.p.du) { t.dem.sam = 0; gi(tr, 'noitai', { u: u.id }); danh(tr, u, t, u.p.lam[0][1], { phu: 1 }); if (tr.het != null) return d; } }
    if (t.hp > 0) moc(tr, t, 'mauxuong', { t: u }); if (!m.phu && t.hp > 0 && u.hp > 0) moc(tr, t, 'bitrung', { t: u, d }, m); if (!m.phu) for (const h of u.hk) if (h.khi === 'hut' && dkMoc(tr, u, t, h, m)) hoi(tr, u, d * h.x, u);
    if (!m.phu && u.hp > 0) { const w = ban(tr, t).find(w => w.th === 'b' && w.k === 'kiemhao' && w !== t && cot(w.o) === cot(t.o) && !w.vg.thu); if (w) { w.vg.thu = 1; gi(tr, 'noitai', { u: w.id }); danh(tr, w, u, .2, { phu: 1 }); } }
    if (t.hp <= 0) guc(tr, t, u); else if (t.hp > 0) doiPha(tr, t); return d;
  };
  const truMau = (tr, u, d, tt) => { if (u.hp <= 0) return; d = Math.min(u.hp, Math.max(1, Math.round(d))); u.hp -= d; gi(tr, 'mat', { u: u.id, d, hp: u.hp, tt }); if (u.hp <= 0) guc(tr, u, null); else doiPha(tr, u); };
  // Trùm qua giai đoạn mới: xóa trạng thái xấu, làm các việc của giai đoạn đó. trum: { pha: [{ moc, ten, loi, lam, goi, danh, don }] }
  const doiPha = (tr, u) => { const P = u.trum?.pha; if (!P || u.hp <= 0 || u.pha >= P.length || u.hp >= u.max * P[u.pha].moc) return; const q = P[u.pha++]; gi(tr, 'pha', { u: u.id, n: u.pha + 1, ten: q.ten, loi: q.loi }); thanhTay(tr, u, 9); if (q.danh) u.dg *= 1 + q.danh; if (q.lam) chay(tr, u, q.lam, { t: dich(tr, u)[0] }); if (q.goi) goiQuan(tr, u, q.goi); if (q.don) u.don = { ...q.don, v: tr.v + 1 }; if (u.don) baoDon(tr, u); };
  const baoDon = (tr, u) => gi(tr, 'bao', { u: u.id, v: u.don.v, ten: u.don.ten });
  const goiQuan = (tr, u, L) => { const o = [0, 2, 1, 3, 5, 4].filter(x => !tr.u.some(w => w.s === u.s && w.hp > 0 && w.o === x)); L.slice(0, o.length).forEach((x, i) => { const w = taoCon(tr, u.s, { ...x, mau: (x.mau || 1) * (u.ac || 1), danh: (x.danh || 1) * (u.ac || 1), lv: Math.max(1, u.lv - 1), o: o[i] }); w.quan = 1; w.vg.tham = rnd(tr); gi(tr, 'goi', { u: w.id, k: w.k, lv: w.lv, o: w.o, s: w.s, max: w.max, hp: w.hp, no: w.no }); }); };
  // Tuyệt kỹ báo trước một vòng. Còn khiên thì đỡ được, hạ hết quân được gọi ra thì đòn yếu đi
  const tuyetKy = (tr, u) => { const D = u.don, E_ = dich(tr, u), q = ban(tr, u).filter(w => w.quan).length, p = D.p * (D.quan ? .65 + .175 * Math.min(2, q) : 1); gi(tr, 'ra', { u: u.id, loai: 'chieu', ten: D.ten, nham: 'tat', muc: E_.map(v => v.id), tuyetky: 1 }); for (const v of E_) { const d = danh(tr, u, v, p, { chieu: 1, boche: 1 }); if (d && v.hp > 0 && D.kem) chay(tr, u, D.kem, { t: v, d }); if (u.hp <= 0) break; } u.don.v = tr.v + (D.lai || 3); if (tr.het == null && u.hp > 0) baoDon(tr, u); };
  // Gục: sống lại của chính nó trước, rồi nội tại lúc gục, cuối cùng là đồng đội
  const guc = (tr, t, u) => {
    if (t.p.khi === 'khep' && !t.dem.sl) { t.dem.sl = 1; t.hp = 1; gi(tr, 'songlai', { u: t.id, hp: 1, khep: 1 }); khien(tr, t, t.p.x, t); return; }
    if (t.p.khi === 'songlai' && !t.dem.sl) { t.dem.sl = 1; t.hp = Math.max(1, Math.round(t.max * t.p.x)); t.st = {}; gi(tr, 'songlai', { u: t.id, hp: t.hp }); return; }
    t.hp = 0; t.st = {}; t.sh = 0; t.no = 0; t.ne = 0; gi(tr, 'guc', { u: t.id, tu: u?.id }); if (u && u.hp > 0 && u.p.khi === 'xungtran' && !u.vg.them && tr.hang.includes(u.id) && dong(tr, t.s).length) { u.vg.them = 1; gi(tr, 'noitai', { u: u.id }); } if (u && u.hp > 0 && u.th === 'a' && u.k === 'kiemhao') { gi(tr, 'noitai', { u: u.id }); doiNo(tr, u, 1, 'rieng'); }
    if (u && u.hp > 0 && u.s !== t.s) { moc(tr, u, 'giet', { t }); if (tr.dangC === u.id) moc(tr, u, 'chieugiet', { t }); } moc(tr, t, 'guc', { t: u }); for (const w of ban(tr, t)) moc(tr, w, 'dongdoiguc');
    if (t.p.khi === 'guc') { gi(tr, 'noitai', { u: t.id }); chay(tr, t, t.p.lam, { t: u }); } for (const w of ban(tr, t)) if (w.p.khi === 'dongdoiguc') { gi(tr, 'noitai', { u: w.id }); chay(tr, w, w.p.lam, {}); }
    xetHet(tr);
  };
  const xetHet = tr => { if (tr.het == null) for (const s of [0, 1]) if (!dong(tr, s).length) { tr.het = 1 - s; gi(tr, 'het', { thang: 1 - s }); break; } };

  // ---------- Các việc trong dữ liệu. x: { t: mục tiêu hoặc kẻ đánh, d: sát thương vừa gây, muc: danh sách nhận }
  const ai = (tr, u, w, x) => w === 'minh' ? [u] : w === 'doi' ? ban(tr, u) : w === 'truoc' ? ban(tr, u).filter(v => !hang(v.o)) : w === 'yeu1' ? yeuNhat(ban(tr, u)).slice(0, 1) : w === 'yeu2' ? yeuNhat(ban(tr, u)).slice(0, 2) : x.muc || (x.t ? [x.t] : [u]);
  const VIEC = {
    hoi: (tr, u, [, f, w], x) => ai(tr, u, w, x).forEach(v => hoi(tr, v, v.max * f, u)),
    khien: (tr, u, [, f, w], x) => ai(tr, u, w, x).forEach(v => khien(tr, v, f, u)),
    tay: (tr, u, [, n, w], x) => ai(tr, u, w, x).forEach(v => thanhTay(tr, v, n)),
    khieu: (tr, u, [, n]) => { for (const v of ban(tr, u)) if (v !== u) delete v.st.khieu; u.st.khieu = { n, moi: tr.luot }; gi(tr, 'tt', { u: u.id, tt: 'khieu', n, tu: u.id }); },
    tang: (tr, u, [, f, n, w], x) => ai(tr, u, w, x).forEach(v => tangDanh(tr, v, f, n, u)),
    no: (tr, u, [, n, w], x) => ai(tr, u, w, x).forEach(v => { if (doiNo(tr, v, n, v === u ? 'rieng' : 'tang', u) && v !== u && u.p.khi === 'tangno') tangDanh(tr, v, u.p.lam[0][1], u.p.lam[0][2], u); }),
    noit: (tr, u, [, n, m]) => ban(tr, u).filter(v => v !== u).sort((p, q) => p.no - q.no || p.id - q.id).slice(0, m).forEach(v => doiNo(tr, v, n, 'tang', u)),
    rut: (tr, u, [, n], x) => { if (x.t.hp > 0 && doiNo(tr, x.t, -n, 'rut', u) && u.p.khi === 'rutno') chay(tr, u, u.p.lam, {}); },
    cuop: (tr, u, [, n], x) => { if (x.t.hp > 0 && doiNo(tr, x.t, -n, 'rut', u)) doiNo(tr, u, n, 'rieng', x.t); },
    rutnhieu: (tr, u, [, n, m]) => dich(tr, u).filter(v => v.no).sort((p, q) => q.no - p.no || p.id - q.id).slice(0, m).forEach(v => doiNo(tr, v, -n, 'rut', u)),
    rutkhien: (tr, u, [, n, m, f]) => { let c = 0; dich(tr, u).filter(v => v.no).sort((p, q) => q.no - p.no || p.id - q.id).slice(0, m).forEach(v => { if (doiNo(tr, v, -n, 'rut', u)) c++; }); if (c) ban(tr, u).forEach(v => khien(tr, v, f * c, u)); },
    tt: (tr, u, [, e, tl = 1, lop], x) => { const g = u.p.khi === 'gaytt' && u.p.tt === e && u.p.lam[0][0] === 'tile' ? u.p.lam[0][1] : 1; if (x.t.hp > 0 && trung(tr, tl * g + (tl < 1 ? tr.cg[u.s].tt || 0 : 0))) datTT(tr, u, x.t, e, lop); },
    ttke: (tr, u, [, e], x) => { if (x.t && x.t.hp > 0) datTT(tr, u, x.t, e); },
    ttdich: (tr, u, [, e, , w]) => dich(tr, u).filter(v => w !== 'truoc' || !hang(v.o)).forEach(v => datTT(tr, u, v, e)),
    dao: (tr, u, a, x) => { for (const c of new Set((x.dich || []).map(v => cot(v.o)))) { const L = dich(tr, u).filter(v => cot(v.o) === c); if (L.length !== 2 || L.some(v => v.trum)) continue; const o = L[0].o; L[0].o = L[1].o; L[1].o = o; gi(tr, 'dao', { u: L[0].id, t: L[1].id }); } },
    day: (tr, u, a, x) => { const i = tr.hang.indexOf(x.t.id); if (x.t.hp > 0 && i >= 0 && !x.t.vg.day) { x.t.vg.day = 1; gi(tr, 'day', { u: x.t.id }); } },
    hut: (tr, u, [, f], x) => hoi(tr, u, x.d * f, u),
    phan: (tr, u, [, f], x) => { const d = Math.min(x.t.hp - 1, Math.round(x.d * f)); if (d > 0) { x.t.hp -= d; gi(tr, 'phan', { u: u.id, t: x.t.id, d, hp: x.t.hp }); } },
    lan: (tr, u, [, f], x) => { const v = tr.u.find(w => w.s === x.t.s && w.o === x.t.o + 3 && w.hp > 0); if (v) danh(tr, u, v, tr.S.can * f, { phu: 1 }); },
    ban: (tr, u, [, p, n]) => { for (let i = 0; i < (n || 1); i++) { const L = dich(tr, u); if (!L.length || u.hp <= 0) return; if (n == null && u.p.lam?.[0]?.[0] === 'ban') gi(tr, 'noitai', { u: u.id }); danh(tr, u, L[Math.floor(rnd(tr) * L.length)], p, { phu: 1 }); } },
    nuot: (tr, u, [, f]) => { const c = Object.keys(u.st).some(e => TT[e].xau); if (c) { thanhTay(tr, u, 1); hoi(tr, u, u.max * f, u); } },
    ne: (tr, u, [, n, w], x) => ai(tr, u, w || 'minh', x).forEach(v => { v.ne = w || v.mk.ne ? 1 : (v.ne || 0) + n; }), nong: (tr, u, [, f]) => { u.nong = f; },
    keo: (tr, u, [, e, n], x) => { const c = x.t?.st[e]; if (c) c.n = Math.min(4, c.n + n); },
    dam: (tr, u, [, p], x) => { if (x.t && x.t.hp > 0) danh(tr, u, x.t, p, { phu: 1 }); },
    ttngau: (tr, u, [, e, n]) => { const L = dich(tr, u).filter(v => !v.st[e]); for (let i = 0; i < n && L.length; i++) datTT(tr, u, L.splice(Math.floor(rnd(tr) * L.length), 1)[0], e); },
    tro: (tr, u, [, e, w], x) => ai(tr, u, w, x).forEach(v => v.hp > 0 && datTT(tr, u, v, e)),
    hoitheo: (tr, u, [, e, f]) => { const n = dich(tr, u).filter(v => v.st[e]).length; if (n) hoi(tr, u, u.max * f * n, u); },
  };
  const chay = (tr, u, L, x) => { for (const v of L) VIEC[v[0]](tr, u, v, x); };

  // ---------- Lượt đánh
  const tocDo = (tr, u) => u.spd * (u.st.cham ? .7 : u.st.nhanh ? 1.3 : 1);
  const thuTu = tr => tr.hang.map(i => tr.u[i]).filter(u => u.hp > 0).sort((a, b) => (a.vg.lai || 0) - (b.vg.lai || 0) || (a.vg.day || 0) - (b.vg.day || 0) || (b.p.khi === 'toc' && tr.v <= b.p.vong) - (a.p.khi === 'toc' && tr.v <= a.p.vong) || (tr.vung === 'quang' && tr.v % 2 === 0 ? tocDo(tr, a) - tocDo(tr, b) : tocDo(tr, b) - tocDo(tr, a)) || a.vg.tham - b.vg.tham).map(u => u.id);
  const moVong = tr => { tr.v++; gi(tr, 'vong', { v: tr.v }); for (const u of tr.u) { u.vg = { tang: 0, tham: rnd(tr) }; if (u.hp > 0 && u.p.khi === 'cauvong') { u.mau = Math.floor(rnd(tr) * 3); gi(tr, 'cauvong', { u: u.id, mau: u.mau }); } } tr.hang = tr.u.filter(u => u.hp > 0).map(u => u.id);
    if (tr.vung === 'lua' && tr.v % 3 === 2) { tr.cotLua = Math.floor(rnd(tr) * 3); gi(tr, 'vung', { loai: 'baolua', cot: tr.cotLua }); } if (tr.vung === 'quang' && tr.v % 2 === 0) gi(tr, 'vung', { loai: 'dao' });
    if (tr.vung === 'nuoc' && tr.v % 3 === 0) for (const s of [0, 1]) { const w = dong(tr, s).filter(u => u.no && !u.st.vungtam).sort((a, b) => b.no - a.no || a.id - b.id)[0]; if (w) { gi(tr, 'vung', { loai: 'nuoc', muc: [w.id] }); doiNo(tr, w, -1, 'rut'); } } };
  const dongVong = tr => {
    if (tr.vung === 'cay') for (const s of [0, 1]) { const w = yeuNhat(dong(tr, s))[0]; if (w && w.hp < w.max) { gi(tr, 'vung', { loai: 'cay', muc: [w.id] }); hoi(tr, w, w.max * .05); } }
    if (tr.vung === 'lua' && tr.v % 3 === 0 && tr.cotLua != null) { const L = tr.u.filter(u => u.hp > 0 && cot(u.o) === tr.cotLua); gi(tr, 'vung', { loai: 'lua', cot: tr.cotLua, muc: L.map(u => u.id) }); for (const u of L) datTT(tr, null, u, 'chay'); tr.cotLua = null; }
    if (tr.vung === 'sam' && tr.cuoi != null) { const w = tr.u[tr.cuoi]; if (w.hp > 0) { gi(tr, 'vung', { loai: 'sam', muc: [w.id] }); truMau(tr, w, w.max / w.to * .05, 'set'); } }
    for (const s of [0, 1]) if (tr.cg[s].hoi) for (const u of dong(tr, s)) hoi(tr, u, u.max * tr.cg[s].hoi);
    for (const u of tr.u) { if (tr.het != null) return; if (u.hp <= 0) continue; const c = u.st.chay, d = u.st.doc;
      if (c) { if (u.p.khi === 'chayhoi') hoi(tr, u, u.max * u.p.x, u); else truMau(tr, u, u.max / u.to * TT.chay.mat * c.x, 'chay'); } if (d) truMau(tr, u, u.max / u.to * TT.doc.mat * d.lop, 'doc'); if (u.hp <= 0) continue;
      if (u.p.khi === 'cuoivong' && tr.v % (u.p.moi || 1) === 0) chay(tr, u, u.p.lam, {}); moc(tr, u, 'cuoivong'); if (u.hp <= 0 || tr.het != null) continue; if (u.p.khi === 'cauvong' && u.mau === 2) hoi(tr, u, u.max * u.p.hoi, u);
      for (const e in u.st) if (TT[e].dem === 'vong' && --u.st[e].n <= 0) { delete u.st[e]; if (!TT[e].an) gi(tr, 'xoatt', { u: u.id, tt: e, tu: 'het' }); }
    }
    if (tr.v >= tr.S.kietVong) { gi(tr, 'kiet', {}); for (const u of [...tr.u].sort((a, b) => tiMau(a) - tiMau(b) || a.vg.tham - b.vg.tham)) { if (tr.het != null) return; truMau(tr, u, u.max * tr.S.kiet * (tr.v - tr.S.kietVong + 1), 'kiet'); } }
    if (tr.het == null && tr.v >= tr.S.vongMax) { const m = s => dong(tr, s).reduce((n, u) => n + tiMau(u), 0); tr.het = m(0) >= m(1) ? 0 : 1; gi(tr, 'het', { thang: tr.het }); }
  };
  const layNk = tr => { const n = tr.nk; tr.nk = []; return n; };
  const xongLuot = (tr, u) => { u.vg.lai = (u.vg.lai || 0) + 1; if (u.vg.lai >= u.lan + (u.vg.them || 0)) tr.hang = tr.hang.filter(i => i !== u.id); for (const e in u.st) { const c = u.st[e]; if (TT[e].dem === 'luot' && c.moi !== tr.luot && --c.n <= 0) { delete u.st[e]; gi(tr, 'xoatt', { u: u.id, tt: e, tu: 'het' }); } } tr.den = null; };
  // Chạy tới lượt của con kế tiếp cần ra lệnh. Trả về { luot: id | null, nk, het }
  const tiep = tr => {
    if (tr.den != null) return { luot: tr.den, nk: layNk(tr), het: tr.het };
    while (tr.het == null) {
      const L = tr.v ? thuTu(tr) : []; if (!L.length) { if (tr.v) dongVong(tr); if (tr.het == null) moVong(tr); continue; }
      const u = tr.u[L[0]]; tr.cuoi = u.id; tr.luot++; gi(tr, 'luot', { u: u.id });
      const khoa = ['bang', 'choang', 'mong'].find(e => u.st[e]);
      if (khoa) { delete u.st[khoa]; u.st.tinh = { n: u.khang ? 3 : 2 }; gi(tr, 'matluot', { u: u.id, tt: khoa }); if (khoa === 'mong') { const d = Math.min(u.hp - 1, Math.round(sucDanh(tr, u) * tr.S.can * .5 / (1 + u.thu / 100))); if (d > 0) { u.hp -= d; gi(tr, 'mat', { u: u.id, d, hp: u.hp, tt: 'mong' }); } doiNo(tr, u, 1, 'thuong'); } xongLuot(tr, u); continue; }
      if (u.sauchieu) { u.sauchieu = 0; chay(tr, u, u.p.lam, {}); if (tr.het != null) break; }
      if (u.p.khi === 'daycot') { u.dem.cot = (u.dem.cot || 0) + 1; if (u.dem.cot % u.p.moi === 0) { chay(tr, u, u.p.lam, {}); if (tr.het != null) break; } }
      if (u.don && tr.v >= u.don.v) { tuyetKy(tr, u); if (u.hp > 0) xongLuot(tr, u); else tr.hang = tr.hang.filter(i => i !== u.id); continue; }
      tr.den = u.id; return { luot: u.id, nk: layNk(tr), het: null };
    }
    return { luot: null, nk: layNk(tr), het: tr.het };
  };

  // ---------- Hành động hợp lệ. Mỗi mục: { loai, can: phải chọn mục tiêu, muc: [id chọn được] }
  const khieuKhich = L => L.filter(t => t.st.khieu);
  const mucThuong = (tr, u) => { const L = dich(tr, u), k = khieuKhich(L); if (k.length) return k; if (u.kieu === 'can') { const T = L.filter(t => !hang(t.o)); if (T.length) return T; } return L; };
  const mucChieu = (tr, u) => { const nh = u.n.chieu[1], L = dich(tr, u); if (nh === 'don') { const k = khieuKhich(L); return k.length ? k : L; } if (nh === 'cot') return L; if (nh === 'dong1') return ban(tr, u); if (nh === 'chuyen') { const B = ban(tr, u).filter(v => v !== u); return B.length ? B : [u]; } return null; };
  const hopLe = (tr, id = tr.den) => { const u = tr.u[id]; if (!u || u.hp <= 0) return []; const R = [{ loai: 'thuong', can: true, muc: mucThuong(tr, u).map(t => t.id) }]; if (u.no >= tr.S.noGia && !u.st.cam) { const m = mucChieu(tr, u); R.push({ loai: 'chieu', can: !!m, muc: m ? m.map(t => t.id) : [] }); } return R; };
  // Những con sẽ trúng Chiêu, dùng chung cho đánh thật, xem trước và máy tự chọn
  const nhan = (tr, u, t) => {
    const nh = u.n.chieu[1], E = dich(tr, u), B = ban(tr, u), h = n => { const L = E.filter(v => hang(v.o) === n); return L.length ? L : E; };
    return nh === 'tat' ? E : nh === 'truoc' ? h(0) : nh === 'sau' ? h(1) : nh === 'cot' ? E.filter(v => cot(v.o) === cot(t.o)) : nh === 'yeu' ? yeuNhat(E).slice(0, 1) : nh === 'sauyeu' ? yeuNhat(h(1)).slice(0, 1) : nh === 'ngau' ? E : nh === 'ngausau' ? h(1)
      : nh === 'minh' ? [u] : nh === 'doi' ? B : nh === 'dong2' ? yeuNhat(B).slice(0, 2) : nh === 'cotta' ? B.filter(v => cot(v.o) === cot(u.o)) : nh === 'no3' ? B.filter(v => v !== u).sort((p, q) => p.no - q.no || p.id - q.id).slice(0, 3) : [t];
  };
  const lam = (tr, hd) => {
    const u = tr.u[tr.den]; if (!u) throw Error('Chưa tới lượt ai'); const c = hopLe(tr).find(x => x.loai === hd.loai); if (!c) throw Error('Hành động không hợp lệ'); if (c.can && !c.muc.includes(hd.muc)) throw Error('Mục tiêu không hợp lệ');
    const t = c.can ? tr.u[hd.muc] : null; if (hd.loai === 'thuong') thuong(tr, u, t); else chieu(tr, u, t);
    if (u.hp > 0) xongLuot(tr, u); else { tr.hang = tr.hang.filter(i => i !== u.id); tr.den = null; } return { nk: layNk(tr), het: tr.het };
  };
  const thuong = (tr, u, t) => {
    const canchien = u.kieu === 'can', p = u.p, xa = canchien && hang(u.o) && ban(tr, u).some(v => !hang(v.o)) ? tr.S.voi : 1, m = { thuong: 1, canchien, don: 1, xuyen: p.khi === 'danh' && p.lam.some(v => v[0] === 'xuyen') };
    gi(tr, 'ra', { u: u.id, loai: 'thuong', ten: u.n.thuong[0], muc: [t.id], kieu: u.kieu, nhat: u.n.thuong[2] || 1 }); const d = danh(tr, u, t, (canchien ? tr.S.can : tr.S.xa) * xa, m); u.dem.danh = (u.dem.danh || 0) + 1;
    if (d && u.hp > 0 && p.khi === 'trung' && (!p.can || t.st[p.can]) && trung(tr, p.tile ?? 1)) chay(tr, u, p.lam, { t, d }); if (d && u.hp > 0 && t.hp > 0 && p.khi === 'luanphien') datTT(tr, u, t, tr.v % 2 ? 'chay' : 'cham'); if (d && u.hp > 0) moc(tr, u, 'trung', { t, d }, m); doiNo(tr, u, 1, 'thuong');
  };
  const chieu = (tr, u, t) => {
    const [ten, nh, lamgi, lan0] = u.n.chieu, lan = lan0 && lan0 + mocC(u, 'them', 'n'), muc = nhan(tr, u, t); tr.dangC = u.id; u.no -= tr.S.noGia; gi(tr, 'ra', { u: u.id, loai: 'chieu', ten, nham: nh, muc: muc.map(v => v.id) }); gi(tr, 'no', { u: u.id, d: -tr.S.noGia, no: u.no, loai: 'chieu' });
    const hs = lamgi.find(v => v[0] === 'hoisinh'); if (hs && !u.dem.hs) { const g = tr.u.filter(v => v.s === u.s && v.hp <= 0).sort((a, b) => b.max - a.max)[0]; if (g) { u.dem.hs = 1; g.hp = Math.round(g.max * hs[1]); g.no = 0; gi(tr, 'hoisinh', { u: g.id, hp: g.hp, tu: u.id }); moc(tr, u, 'chieu'); tr.dangC = null; return; } }
    const st = lamgi.find(v => v[0] === 'st'), kem = lamgi.filter(v => ['tt', 'rut', 'cuop', 'day'].includes(v[0])), khac = lamgi.filter(v => !['st', 'hoisinh'].includes(v[0]) && !kem.includes(v));
    if (st) {
      const [, p, o = {}] = st, m = { chieu: 1, don: nh === 'don', boche: nh !== 'don', xuyen: o.xuyen, moino: o.moino }, tac = v => { const d = danh(tr, u, v, p, m); if (d && u.hp > 0) { if (o.hut) hoi(tr, u, d * o.hut, u); if (v.hp > 0) { chay(tr, u, kem, { t: v, d }); moc(tr, u, 'chieutrung', { t: v, d }, m); } } };
      if (lan) { const da = new Set(); for (let i = 0; i < lan && u.hp > 0; i++) { let L = nhan(tr, u, t); if (!L.length) break; if (kem.length) { const moi = L.filter(v => !da.has(v.id)); if (moi.length) L = moi; } const v = L[Math.floor(rnd(tr) * L.length)]; da.add(v.id); tac(v); } } else for (const v of muc) tac(v);
      u.dem.danh = (u.dem.danh || 0) + 1; if (u.hp > 0) chay(tr, u, khac, { muc: [u], dich: muc });
    } else chay(tr, u, khac, { muc: muc.filter(v => v.hp > 0) });
    moc(tr, u, 'chieu', st ? {} : { muc: muc.filter(v => v.hp > 0) }); tr.dangC = null; if (u.p.khi === 'bethoigian' && u.hp > 0 && tr.het == null && !u.vg.them) { u.vg.them = 1; gi(tr, 'noitai', { u: u.id }); } if (st && u.p.khi === 'ren') u.dem.giap = 0; if (u.p.khi === 'sauchieu') u.sauchieu = 1;
  };

  // ---------- Máy tự chọn: chấm điểm từng hành động theo "một đòn thường đáng 1 điểm", rồi lấy cao nhất
  const KIEU = { canbang: { st: 1, guc: 1, cuu: 1, khoa: 1 }, tancong: { st: 1.2, guc: 1.4, cuu: .7, khoa: .9 }, phongthu: { st: .9, guc: .9, cuu: 1.35, khoa: 1.1 }, hotro: { st: .85, guc: .9, cuu: 1.5, khoa: 1 } };
  const giaTri = (tr, u, v) => (.8 + v.no * .1) * (v.n.vai === 'dodon' ? .8 : v.n.vai === 'hotro' ? 1.1 : 1);
  const cham = (tr, u, hd, K) => {
    const goc = Math.max(1, u.dg * .45 / 1.9), t = hd.muc != null ? tr.u[hd.muc] : null, E = dich(tr, u);
    const dan = (v, p, m, xs = 1) => { const d = uoc(tr, u, v, p, m), con = v.hp + (m.xuyen ? 0 : v.sh); return (Math.min(d, con) / goc * K.st + (d >= con ? 1.6 * giaTri(tr, u, v) * K.guc : .5 * d / con * giaTri(tr, u, v))) * xs * (u.st.loa ? .65 : 1); };
    if (hd.loai === 'thuong') { const canchien = u.kieu === 'can', xa = canchien && hang(u.o) && ban(tr, u).some(v => !hang(v.o)) ? tr.S.voi : 1; return dan(t, (canchien ? tr.S.can : tr.S.xa) * xa, { thuong: 1, canchien, don: 1 }) + (u.no < tr.S.noMax ? .5 : 0); }
    const [, nh, L, lan] = u.n.chieu, muc = nhan(tr, u, t); let s = 0; const st = L.find(v => v[0] === 'st'), m = { chieu: 1, don: nh === 'don', boche: nh !== 'don', xuyen: st?.[2]?.xuyen }, B = ban(tr, u), nhanBan = w => w === 'minh' ? [u] : w === 'doi' ? B : st ? [u] : muc;
    if (L[0][0] === 'hoisinh' && !u.dem.hs && tr.u.some(v => v.s === u.s && v.hp <= 0)) return 6 * K.cuu;
    const sl = lan ? lan / Math.max(1, muc.length) : 1;
    for (const [v, a, b, c] of L) {
      if (v === 'st') for (const w of muc) s += dan(w, a, m, sl); else if (v === 'tt') s += muc.reduce((n, w) => n + (w.st[a] && !TT[a].lop || TT[a].khoa && w.st.tinh ? 0 : ({ chay: .7, doc: .45 * (c || 1), bang: 1.4, mong: 1.6, cam: w.no >= 3 ? 1.1 : .3, phong: .5, cham: .25, vogiap: .6, to: .55, loa: .45, choang: 1.4 }[a] || .4) * (b ?? 1)), 0) * K.khoa * Math.min(1, sl);
      else if (v === 'hoi') s += nhanBan(b).reduce((n, w) => n + Math.min(w.max - w.hp, w.max * a) / goc * (tiMau(w) < .4 ? 1.25 : .9), 0) * K.cuu; else if (v === 'khien') s += nhanBan(b).reduce((n, w) => n + Math.min(w.max * tr.S.khienMax - w.sh, w.max * a) / goc * (.55 + .3 * (1 - tiMau(w))), 0) * K.cuu;
      else if (v === 'tay') s += muc.reduce((n, w) => n + Math.min(a, Object.keys(w.st).filter(e => TT[e].xau).length), 0) * .5 * K.cuu; else if (v === 'khieu') s += u.st.khieu ? .2 : (tiMau(u) > .3 ? 1.4 : .5) * Math.min(1, E.length / 3) * K.cuu;
      else if (v === 'tang') s += (c === 'doi' || !st ? (c === 'doi' ? B : muc) : [u]).filter(w => !w.st.tang).length * a * b * 1.5; else if (v === 'no') s += muc.reduce((n, w) => n + Math.min(a, tr.S.noMax - w.no) * (w.n.vai === 'dodon' ? .5 : .8), 0); else if (v === 'noit') s += a * Math.min(b, B.length - 1) * .75;
      else if (v === 'rut') s += muc.filter(w => w.no && !w.st.vungtam).length * a * .7 * K.khoa; else if (v === 'cuop') s += muc.some(w => w.no && !w.st.vungtam) ? 1.3 : 0; else if (v === 'rutkhien') s += Math.min(b, E.filter(w => w.no && !w.st.vungtam).length) * 1.4; else if (v === 'rutnhieu') s += Math.min(b, E.filter(w => w.no && !w.st.vungtam).length) * .7; else if (v === 'day') s += muc.filter(w => tr.hang.includes(w.id)).length * .2;
    }
    if (L.some(v => v[0] === 'dao')) s += new Set(muc.map(w => cot(w.o))).size * .35 * K.khoa;
    if (st?.[2]?.hut) s += Math.min(u.max - u.hp, uoc(tr, u, muc[0], st[1], m) * st[2].hut) / goc * .8; return s;
  };
  // khon: 1 là luôn chọn tốt nhất, thấp hơn thì thỉnh thoảng chọn bừa. Dùng Math.random để không làm lệch hạt của trận
  // muc: mục tiêu ưu tiên (thongminh, yeu, hotro, khac, trum). no: cách dùng Nộ (thongminh, ngay, giu)
  const uuTien = (tr, u, hd, muc, no) => { let s = 0; const t = hd.muc != null ? tr.u[hd.muc] : null; if (t && t.s !== u.s) s += muc === 'yeu' ? 1.2 * (1 - tiMau(t)) : muc === 'hotro' ? (t.n.vai === 'hotro' ? .45 : 0) : muc === 'khac' ? (mult(u.el, t.k) > 1 ? .6 : 0) : muc === 'trum' ? (t.trum ? 1.6 : 0) : 0; if (hd.loai === 'chieu') { if (no === 'ngay') s += 9; if (no === 'giu') { const E_ = dich(tr, u).length, cuu = u.n.chieu[2].some(v => ['hoi', 'khien'].includes(v[0])), yeu = ban(tr, u).filter(v => tiMau(v) < .75).length; if (cuu ? yeu < 2 : ['tat', 'truoc', 'sau', 'cot'].includes(u.n.chieu[1]) && E_ > 2 && nhan(tr, u, t || dich(tr, u)[0]).length < 2) s -= 3; } } return s; };
  const mayChon = (tr, { kieu = 'canbang', khon = 1, muc = 'thongminh', no = 'thongminh' } = {}) => {
    const u = tr.u[tr.den], L = hopLe(tr).flatMap(x => x.can ? x.muc.map(i => ({ loai: x.loai, muc: i })) : [{ loai: x.loai }]); if (khon < 1 && Math.random() > khon) return L[Math.floor(Math.random() * L.length)];
    let b = L[0], bv = -1e9; for (const hd of L) { const v = cham(tr, u, hd, KIEU[kieu]) + uuTien(tr, u, hd, muc, no); if (v > bv) { bv = v; b = hd; } } return b;
  };
  // Xem trước sát thương để hiện khi giữ ngón tay lên một ô
  const xemTruoc = (tr, hd) => { const u = tr.u[tr.den], t = hd.muc != null ? tr.u[hd.muc] : null; if (hd.loai === 'thuong') { const canchien = u.kieu === 'can', xa = canchien && hang(u.o) && ban(tr, u).some(v => !hang(v.o)) ? tr.S.voi : 1; return [{ u: t.id, d: Math.round(uoc(tr, u, t, (canchien ? tr.S.can : tr.S.xa) * xa, { thuong: 1, canchien, don: 1 })) }]; } const st = u.n.chieu[2].find(v => v[0] === 'st'), nh = u.n.chieu[1]; return nhan(tr, u, t).map(v => ({ u: v.id, d: st && v.s !== u.s ? Math.round(uoc(tr, u, v, st[1], { chieu: 1, don: nh === 'don', boche: nh !== 'don' })) : 0 })); };
  // Tự xếp đội vào 6 ô theo vai. ds: [{ k, lv }]
  const xepDoi = ds => { const uu = { dodon: 0, dausi: 1, satthu: 2, khongche: 3, phapsu: 4, hotro: 5 }, L = [...ds].slice(0, 6).sort((a, b) => uu[KN[a.k].vai] - uu[KN[b.k].vai]), nT = Math.min(3, Math.max(1, L.length > 3 ? 3 : L.filter(d => uu[KN[d.k].vai] < 3).length)), oT = [1, 0, 2], oS = [4, 3, 5]; return L.map((d, i) => ({ ...d, o: i < nT ? oT[i] : oS[i - nT] })); };
  const danhHet = (tr, may = [{}, {}]) => { for (;;) { const r = tiep(tr); if (r.het != null) return r.het; lam(tr, mayChon(tr, may[tr.u[r.luot].s])); } };
  // Chỉ số thật khi vào trận, để hiện ở trang của từng con
  const chiSo = (k, lv, th, sa, bc, kc = 0, kn = 0) => { const s = stats(k, lv), n = kn6(k, th), w = VAI[n.vai], c = (n.cs || 1) * (1 + theThuc(k, th)) * he6({ k, sa, bc }) * heTT(k, kc, kn); return { hp: Math.round(s.hp * c * w.mau * SO.chung.mau), atk: Math.round(s.atk * c * w.danh), def: Math.round(s.def * w.thu), spd: s.spd }; };
  // Lực chiến: một con số gộp cấp, độ hiếm, sao và thức tỉnh. Cùng số thì ngang sức, bất kể vai
  const lucChien = d => Math.round(CB.lucChien.goc * Math.sqrt((1 + CB.cap.mau * (d.lv - 1)) * (1 + CB.cap.danh * (d.lv - 1))) * he6(d) * (d.th ? 1 + CB.thucTinh.them : 1) * (1 + CB.lucChien.moiCapTT * dungTT(d)));
  return { lucChien, CHUDE, VAIHOP, congHuong, chiSo, tao, tiep, hopLe, lam, mayChon, xemTruoc, thuTu, xepDoi, danhHet, KIEU };
})();
