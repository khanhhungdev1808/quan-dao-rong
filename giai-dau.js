// Giải đấu bạn bè theo tuần, không cần máy chủ. Cả nhóm giữ cùng một danh sách mã đội, máy nào cũng tự đánh vòng tròn với cùng hạt ngẫu nhiên nên ra cùng một bảng xếp hạng.
const GD = (() => {
  const bam = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  // Đội khách mời cho nhóm ít người, giống nhau trên mọi máy trong cùng tuần
  const KHACH = ['Làng Chài', 'Hội Kiếm Khách', 'Đảo Sương Mù', 'Phiên Chợ Đêm', 'Trại Săn Mây', 'Xóm Lò Rèn'];
  const VT = [['dodon'], ['dausi', 'satthu'], ['dausi', 'satthu'], ['phapsu'], ['khongche'], ['hotro']];
  const khach = (tuan, i) => { let h = bam(`khach${tuan}.${i}`); const r = n => { h = Math.imul(h ^ h >>> 13, 1274126177) >>> 0; h = (h + 0x6D2B79F5) >>> 0; return h % n; }, t = []; for (const v of VT) { const L = BK.slice(0, 54).filter(k => v.includes(KN[k].vai) && !t.includes(k)); t.push(L[r(L.length)]); } return { n: KHACH[(tuan * 3 + i) % KHACH.length], khach: 1, c: `khach${i}`, t: T6.xepDoi(t.map(k => ({ k, lv: 20, sa: 2, kc: 3, kn: 2 }))) }; };
  const san = (t, bang) => bang ? t.map(({ k, o }) => ({ k, o, lv: 10 })) : t.map(({ k, lv, o, th, sa, bc, kc, kn }) => ({ k, lv, o, th, sa, bc, kc, kn }));
  // khon: 1 để máy luôn chọn nước tốt nhất, thấp hơn thì mayChon dùng Math.random và mỗi máy ra một kết quả
  // Một cặp đấu CB.giaiDau.van ván, đổi bên mỗi ván. Trả về số ván thắng của a
  const hatVan = (tuan, a, b, v) => bam(`${tuan}|${a.c}|${b.c}|${v}`);
  const van = (tuan, a, b, v, bang) => { const dao = v % 2, x = dao ? b : a, y = dao ? a : b, w = T6.danhHet(T6.tao({ a: san(x.t, bang), b: san(y.t, bang), cong: true, nguoi: true, phang: bang, hat: hatVan(tuan, a, b, v) }), [{ khon: 1 }, { khon: 1 }]); return w === (dao ? 1 : 0) ? 1 : 0; };
  const cap = L => { const R = []; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) R.push([i, j]); return R; };
  // Bảng xếp hạng. D: danh sách đội đã xếp theo mã để thứ tự không ảnh hưởng kết quả. nghi(): nhường máy giữa các cặp đấu cho khỏi giật
  const xep = async (D, tuan, bang, nghi) => {
    const L = [...D].sort((a, b) => a.c < b.c ? -1 : 1), H = L.map(d => ({ ...d, diem: 0, thang: 0, van: 0, tran: [] })), n = CB.giaiDau.van;
    for (const [i, j] of cap(L)) { let s = 0; for (let v = 0; v < n; v++) s += van(tuan, L[i], L[j], v, bang); H[i].van += s; H[j].van += n - s; const w = s * 2 > n ? i : j; H[w].diem += 3; H[w].thang++; H[i].tran.push({ voi: j, s, n }); H[j].tran.push({ voi: i, s: n - s, n }); if (nghi) await nghi(); }
    H.forEach((h, i) => { h.i = i; }); const T = [...H].sort((a, b) => b.diem - a.diem || b.van - a.van || (a.c < b.c ? -1 : 1)); return { L: H, hang: T };
  };
  return { bam, khach, xep, san, hatVan };
})();
