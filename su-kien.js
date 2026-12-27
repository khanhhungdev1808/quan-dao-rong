// Sự kiện: lịch, vật phẩm, mốc quà, đối thủ. Không đụng tới màn hình, màn hình nằm ở game.js. Mọi con số ở CB.suKien (can-bang.js)
// Hai loại: 'mua' là sự kiện lớn theo lịch, 'he' là lễ hội hệ chạy từ thứ Hai tới hết thứ Năm mỗi tuần (thứ Sáu tới Chủ nhật đã có Cự Long)
// Thêm sự kiện mới: thêm một dòng vào MUA. tu, den: ngày đầu và ngày cuối [năm, tháng, ngày], tính cả ngày cuối
const SK = (() => {
  const MUA = [
    { id: 'nammoi27', nut: 50, ten: 'Đón năm mới', tu: [2026, 12, 27], den: [2027, 1, 4], vat: 'Pháo hoa', bao: 'Hộp quà', nen: 'sam', c: ['#7A5AF0', '#2A1470'], ic: 'phao', gt: 'Gom pháo hoa cho đêm giao thừa trên quần đảo.', dau: ['Đấu cùng Lạc Hồng', 'lachong', ['luuly', 'mongdiep', 'keobong', 'quang-lua', 'sam-quang']], deco: [17], trung: 2 },
    { id: 'tet27', nut: 55, ten: 'Tết Đinh Mùi', tu: [2027, 1, 30], den: [2027, 2, 14], vat: 'Hoa đào', bao: 'Lì xì', nen: 'tet', c: ['#F0503A', '#8A1212'], ic: 'dao', roi: 'dao', gt: 'Gom hoa đào, mở lì xì, bày mâm bánh chưng và múa lân cùng Lân Vũ.', dau: ['Múa lân cùng Lân Vũ', 'lanvu', ['lachong', 'lua', 'cay-lua', 'dat-quang', 'hoaphung']], deco: [23, 24, 25, 26], trung: 'lanvu' },
    { id: 'trungthu27', nut: 51, ten: 'Trung thu', tu: [2027, 9, 8], den: [2027, 9, 16], vat: 'Đèn lồng', bao: 'Hộp bánh', nen: 'am', c: ['#F0A83A', '#7A3A0A'], ic: 'den', gt: 'Rước đèn dưới trăng cùng Nguyệt Giải.', dau: ['Rước đèn cùng Nguyệt Giải', 'nguyetgiai', ['hainguyet', 'keobong', 'cuuvi', 'mongdiep', 'quang']], deco: [5], trung: 'nguyetgiai' },
    { id: 'noel27', nut: 52, ten: 'Giáng sinh', tu: [2027, 12, 18], den: [2027, 12, 26], vat: 'Bông tuyết', bao: 'Hộp quà', nen: 'bang', c: ['#4AA8E8', '#12408A'], ic: 'tuyet', gt: 'Gom bông tuyết, mở quà cùng Cổ Sương.', dau: ['Trượt tuyết cùng Cổ Sương', 'cosuong', ['sam-bang', 'bang-quang', 'bang', 'nuoc-bang', 'keobong']], deco: [2, 3], trung: 2 },
    { id: 'tet28', nut: 55, ten: 'Tết Mậu Thân', tu: [2028, 1, 19], den: [2028, 2, 3], vat: 'Hoa đào', bao: 'Lì xì', nen: 'tet', c: ['#F0503A', '#8A1212'], ic: 'dao', roi: 'dao', gt: 'Gom hoa đào, mở lì xì, bày mâm bánh chưng và múa lân cùng Lân Vũ.', dau: ['Múa lân cùng Lân Vũ', 'lanvu', ['lachong', 'lua', 'cay-lua', 'dat-quang', 'hoaphung']], deco: [23, 24, 25, 26], trung: 3 },
  ];
  const ng = ([y, m, d], them = 0) => new Date(y, m - 1, d + them).getTime();
  // Tuần tính từ thứ Hai, số tuần giống nhau trên mọi máy
  const tuan = t => { const d = new Date(t), w = (d.getDay() + 6) % 7, h = new Date(d.getFullYear(), d.getMonth(), d.getDate() - w); return { so: Math.round((Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) / 864e5 - 4) / 7), thu: w, dau: h.getTime(), het: new Date(h.getFullYear(), h.getMonth(), h.getDate() + 7).getTime() }; };
  const nay = t => {
    const m = MUA.find(x => t >= ng(x.tu) && t < ng(x.den, 1)); if (m) return { ...m, loai: 'mua', het: ng(m.den, 1), moc: CB.suKien.mocMua };
    const w = tuan(t); if (w.thu > 3) return null; const e = EK[(w.so * 3 + 1) % 8], h = new Date(w.dau);
    return { id: 'he' + w.so, nut: 54, loai: 'he', he: e, ten: `Lễ hội ${E[e].t}`, vat: 'Huy hiệu', bao: 'Túi quà', nen: e === 'dat' ? null : e, c: [E[e].c, '#3A1A0A'], ic: 'huy', gt: `Đội có từ ${CB.suKien.soRongHe} rồng hệ ${E[e].t} thắng trận thì được gấp đôi Huy hiệu.`, het: new Date(h.getFullYear(), h.getMonth(), h.getDate() + 4).getTime(), moc: CB.suKien.mocHe };
  };
  const sap = t => { const m = MUA.filter(x => ng(x.tu) > t).sort((a, b) => ng(a.tu) - ng(b.tu))[0]; return m && { ...m, mo: ng(m.tu) }; };
  // Trận mỗi ngày của sự kiện lớn, ba mức. Trưởng nhóm có hai lượt mỗi vòng như trùm đảo nhưng không gọi quân
  const dich = (s, j) => { const [, lv, m] = CB.suKien.tran[j], [, k, L] = s.dau, M = L.slice(0, j + 3), q = T6.xepDoi(M.map(x => ({ k: x, lv, mau: .8 * m, danh: .8 * m }))), giua = q.find(x => x.o === 1); if (giua) giua.o = [0, 2, 4, 3, 5].find(o => !q.some(y => y.o === o)); return { lv, boss: true, t: [k, ...M], u: [{ k, lv, o: 1, mau: 1.8 * m, danh: .85 * m, khang: .4, lan: 2 }, ...q] }; };
  return { MUA, nay, sap, tuan, dich };
})();
