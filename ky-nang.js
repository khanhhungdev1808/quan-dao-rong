// Kỹ năng 6v6. Mỗi rồng một dòng: vai, đánh thường, Chiêu, nội tại. Sửa cân bằng ở đây, không sửa trong tran6.js.
// Đánh thường: can = cận chiến, xa = tầm xa.
// Chiêu.nham: don tat truoc sau cot yeu sauyeu ngau ngausau | minh doi dong1 dong2 cotta no3 chuyen
// cs: chỉ số riêng của con đó so với mức chung của hệ và cấp.
// Chiêu.lam và nội tại.lam: danh sách việc làm lần lượt, giải thích ở bảng VIEC trong tran6.js.
const VAI = {
  dodon: { t: 'Đỡ đòn', hang: 0, ...CB.vai.dodon },
  dausi: { t: 'Đấu sĩ', hang: 0, ...CB.vai.dausi },
  satthu: { t: 'Sát thủ', hang: 0, ...CB.vai.satthu },
  phapsu: { t: 'Pháp sư', hang: 1, ...CB.vai.phapsu },
  khongche: { t: 'Khống chế', hang: 1, ...CB.vai.khongche },
  hotro: { t: 'Hỗ trợ', hang: 1, ...CB.vai.hotro },
};
// Trạng thái. n: thời gian. dem: 'vong' trừ cuối vòng, 'luot' trừ sau lượt của chính nó. xau: thanh tẩy được, số càng lớn càng nặng
const TT = {
  chay:   { t: 'Cháy',        c: '#E8462A', n: 2, dem: 'vong', xau: 3, mat: .05, g: 'Mất 5% máu cuối vòng' },
  doc:    { t: 'Độc',         c: '#5E8C1A', n: 2, dem: 'vong', xau: 4, mat: .025, lop: 3, g: 'Mất 2,5% máu mỗi lớp cuối vòng, tối đa 3 lớp' },
  bang:   { t: 'Đóng băng',   c: '#2F8FD0', n: 1, dem: '', xau: 9, khoa: 1, g: 'Mất lượt kế tiếp' },
  choang: { t: 'Choáng',      c: '#B07A10', n: 1, dem: '', xau: 9, khoa: 1, g: 'Mất lượt kế tiếp' },
  mong:   { t: 'Mộng du',     c: '#7A1FC8', n: 1, dem: '', xau: 8, khoa: 1, g: 'Lượt kế tiếp tự đánh mình với nửa sát thương' },
  cam:    { t: 'Câm lặng',    c: '#5B4B8A', n: 1, dem: 'luot', xau: 7, g: 'Lượt kế tiếp không dùng được Chiêu' },
  phong:  { t: 'Phong nộ',    c: '#5B4B8A', n: 1, dem: 'luot', xau: 5, g: 'Đánh thường lượt kế tiếp không tạo Nộ' },
  cham:   { t: 'Chậm',        c: '#0E8FA6', n: 2, dem: 'vong', xau: 2, g: 'Tốc độ giảm 30%' },
  nhanh:  { t: 'Nhanh',       c: '#3E9B32', n: 2, dem: 'vong', g: 'Tốc độ tăng 30%' },
  vogiap: { t: 'Vỡ giáp',     c: '#A8602E', n: 2, dem: 'vong', xau: 5, g: 'Thủ giảm 40%' },
  dauan:  { t: 'Dấu ấn',      c: '#C2371A', n: 2, dem: 'vong', xau: 5, g: 'Nhận thêm 15% sát thương' },
  // to: đối thủ dính tơ trúng đòn thì những con cùng đội cũng đang dính tơ mất theo `lan` phần sát thương
  to:     { t: 'Dính tơ',     c: '#8A3FD0', n: 2, dem: 'vong', xau: 6, lan: .25, g: 'Đồng đội cũng dính tơ trúng đòn thì mất theo 25% sát thương đó' },
  loa:    { t: 'Lóa',         c: '#C98A10', n: 1, dem: 'luot', xau: 6, g: 'Đòn ở lượt kế tiếp có 35% trượt' },
  khieu:  { t: 'Khiêu khích', c: '#8A4A12', n: 2, dem: 'vong', g: 'Đòn đơn của địch phải nhắm nó' },
  tang:   { t: 'Tăng đánh',   c: '#C2371A', n: 2, dem: 'luot', g: 'Sức đánh tăng' },
  vungtam:{ t: 'Vững tâm',    c: '#0B5A66', n: 2, dem: 'vong', an: 1, g: 'Không bị mất thêm Nộ' },
  tinh:   { t: 'Tỉnh táo',    c: '#0B5A66', n: 2, dem: 'vong', an: 1, g: 'Miễn Đóng băng, Choáng và Mộng du' },
};
// Số cân bằng. nguoi: chỗ khác đi khi đấu đội bạn bè
const SO = { chung: CB.tran, nguoi: CB.tranNguoi };
// Đường sức mạnh: chỉ số nền theo độ hiếm (-1 là Cơ bản), nhân cho cả máu lẫn sức đánh. Mỗi sao thêm SAO6
const NEN6 = Object.fromEntries([-1, 0, 1, 2, 3, 4].map(r => [r, Math.round((CB.doHiem.goc + CB.doHiem.buoc * (r + 1)) * 1000) / 1000])), SAO6 = CB.sao.them, SAOMAX = CB.sao.toiDa, BAC6 = CB.bac.them, BACMAX = CB.bac.toiDa; // số nằm ở can-bang.js
const bac6 = k => CUS[k] ? CUS[k].r : KN[k].r ?? -1, sao6 = d => 1 + SAO6 * Math.max(0, Math.min(SAOMAX, d?.sa || 0)), cong6 = d => 1 + BAC6 * Math.max(0, Math.min(BACMAX, d?.bc || 0)), he6 = d => NEN6[bac6(d.k)] * sao6(d) * cong6(d);
const KN = {
  // ---------- 8 rồng cơ bản: nội tại lấy từ đặc tính hệ
  lua: { vai: 'phapsu', thuong: ['Phun lửa', 'xa'], chieu: ['Biển lửa', 'tat', [['st', .52], ['tt', 'chay', .5]]], noitai: { khi: 'danh', lam: [['nhan', 1.12]] } },
  bang: { vai: 'khongche', thuong: ['Mưa băng', 'xa'], chieu: ['Kỷ băng hà', 'sau', [['st', .82], ['tt', 'bang', .35]]], noitai: { khi: 'gaytt', tt: 'bang', lam: [['tile', 1.6]] } },
  cay: { vai: 'hotro', thuong: ['Bão lá', 'xa'], chieu: ['Rừng nuốt', 'truoc', [['st', .82], ['hoi', .12, 'doi']]], noitai: { khi: 'cuoivong', lam: [['hoi', .05, 'minh']] } },
  dat: { vai: 'dodon', thuong: ['Đá lăn', 'can'], chieu: ['Nứt đất', 'truoc', [['st', .4], ['khieu', 2], ['khien', .1, 'minh']]], noitai: { khi: 'chiu', lam: [['nhan', .9]] } },
  sam: { vai: 'satthu', thuong: ['Sét đánh', 'can'], chieu: ['Lôi phạt', 'yeu', [['st', 2.4]]], noitai: { khi: 'toc', vong: 2 } },
  nuoc: { vai: 'phapsu', thuong: ['Sóng dữ', 'xa'], chieu: ['Đại hồng thủy', 'tat', [['st', .52], ['tt', 'cham', .5]]], noitai: { khi: 'chiu', mien: 'bang', lam: [['nhan', .9]] } },
  quang: { vai: 'hotro', thuong: ['Tia sáng', 'xa'], chieu: ['Phán quyết', 'don', [['st', 1.1], ['hoi', .09, 'doi']]], noitai: { khi: 'guc', lam: [['khien', .18, 'doi']] } },
  am: { vai: 'satthu', thuong: ['Vuốt bóng tối', 'can'], chieu: ['Màn đêm', 'don', [['st', 1.5, { hut: .5 }]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['hut', .15]] } },
  // ---------- 28 rồng lai
  'cay-lua': { r: 0, vai: 'hotro', thuong: ['Cánh sen lửa', 'xa'], chieu: ['Sen nở trong lửa', 'doi', [['hoi', .19], ['tay', 1]]], noitai: { khi: 'chayhoi', x: .05 } },
  'lua-bang': { r: 0, vai: 'khongche', thuong: ['Khói ráng', 'xa'], chieu: ['Màn khói chiều', 'tat', [['st', .34], ['tt', 'loa', .75]]], noitai: { khi: 'nedoi', tile: .12, vong: 2 } },
  'dat-lua': { r: 0, vai: 'dodon', thuong: ['Đá nung', 'can'], chieu: ['Vỏ dung nham', 'minh', [['khieu', 2], ['khien', .24]]], noitai: { khi: 'bitrung', neu: 'canchien', tile: .5, lam: [['tt', 'chay', 1]] } },
  'nuoc-lua': { r: 0, vai: 'hotro', thuong: ['Hơi nước nóng', 'xa'], chieu: ['Suối nóng', 'dong2', [['hoi', .2], ['tay', 1]]], noitai: { khi: 'cuoivong', lam: [['hoi', .025, 'doi']] } },
  'nuoc-bang': { r: 0, vai: 'phapsu', thuong: ['Sóng băng', 'xa'], chieu: ['Thủy triều đông cứng', 'truoc', [['st', 1.25], ['tt', 'bang', .28]]], noitai: { khi: 'trung', neu: 'thuong', can: 'cham', tile: .25, lam: [['tt', 'bang', 1]] } },
  'dat-cay': { r: 0, vai: 'dodon', thuong: ['Rễ quật', 'can'], chieu: ['Rễ nghìn năm', 'minh', [['khieu', 2], ['hoi', .22]]], noitai: { khi: 'chiu', neu: 'nuamau', lam: [['nhan', .75]] } },
  'cay-sam': { r: 0, vai: 'hotro', thuong: ['Đốm sáng', 'xa'], chieu: ['Đom đóm dẫn đường', 'no3', [['no', 1], ['hoi', .17]]], noitai: { khi: 'tangno', lam: [['tang', .3, 1]] } },
  'cay-nuoc': { r: 0, vai: 'hotro', thuong: ['Lá sen', 'xa'], chieu: ['Trôi theo dòng', 'chuyen', [['no', 2], ['hoi', .44]]], noitai: { khi: 'danh', neu: 'dondau', lam: [['nhan', 1.4]] } },
  'quang-cay': { r: 0, vai: 'hotro', thuong: ['Phấn hoa vàng', 'xa'], chieu: ['Kim ngân hoa', 'dong1', [['hoi', .38]]], noitai: { khi: 'dongdoiguc', lam: [['hoi', .1, 'doi']] } },
  'am-cay': { r: 0, vai: 'phapsu', thuong: ['Gai độc', 'xa'], chieu: ['Vườn độc', 'tat', [['st', .32], ['tt', 'doc', 1, 2]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['tt', 'doc', 1]] } },
  'dat-nuoc': { r: 0, vai: 'dodon', thuong: ['Càng san hô', 'can'], chieu: ['Rạn san hô', 'minh', [['khieu', 2], ['khien', .21]]], noitai: { khi: 'bitrung', neu: 'canchien', lam: [['phan', .25]] } },
  'sam-nuoc': { r: 0, vai: 'khongche', thuong: ['Roi mưa', 'xa'], chieu: ['Vòi rồng', 'cot', [['st', .9], ['tt', 'cham', 1], ['day']]], noitai: { khi: 'motran', lam: [['ttdich', 'cham', 1, 'truoc']] } },
  'quang-lua': { r: 1, vai: 'dausi', thuong: ['Vuốt nắng', 'can'], chieu: ['Chính ngọ', 'cot', [['st', 1.2]]], noitai: { khi: 'danh', lam: [['tich', .05, .25]] } },
  'lua-am': { r: 1, vai: 'phapsu', thuong: ['Lửa đen', 'xa'], chieu: ['Lửa nuốt hồn', 'sau', [['st', .64], ['tt', 'chay', 1]]], noitai: { khi: 'gaytt', tt: 'chay', lam: [['manh', 1.6]] } },
  'bang-cay': { r: 1, vai: 'hotro', thuong: ['Cánh hoa băng', 'xa'], chieu: ['Soi bóng nước', 'dong2', [['khien', .4], ['tay', 1]]], noitai: { khi: 'doitt', tile: .4 } },
  'bang-dat': { r: 1, vai: 'dodon', thuong: ['Gai pha lê', 'can'], chieu: ['Lâu đài pha lê', 'doi', [['khien', .16]]], noitai: { khi: 'bitrung', moivong: 1, lam: [['khien', .05, 'minh']] } },
  'sam-bang': { r: 1, vai: 'khongche', thuong: ['Gió tuyết', 'xa'], chieu: ['Mắt bão tuyết', 'truoc', [['st', 1.15], ['tt', 'cham', .8]]], noitai: { khi: 'danh', can: 'cham', lam: [['nhan', 1.25]] } },
  'am-bang': { r: 1, vai: 'khongche', thuong: ['Hơi lạnh hồn', 'xa'], chieu: ['Hơi thở hồn băng', 'don', [['st', 1.5], ['tt', 'phong', 1]]], noitai: { khi: 'guc', lam: [['ttke', 'bang', 1]] } },
  'dat-sam': { r: 1, vai: 'dausi', thuong: ['Dậm đất', 'can'], chieu: ['Động đất', 'tat', [['st', .42], ['tt', 'vogiap', .4]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['lan', .25]] } },
  'dat-am': { r: 1, vai: 'satthu', thuong: ['Dao đá đen', 'can'], chieu: ['Mũi dao núi lửa', 'sauyeu', [['st', 1.4]]], noitai: { khi: 'chimang', tile: .2, x: 2 } },
  'am-sam': { r: 1, vai: 'satthu', thuong: ['Vuốt sét đen', 'can'], chieu: ['Sét đen', 'don', [['st', 1.6], ['cuop', 1]]], noitai: { khi: 'trung', neu: 'thuong', tile: .2, lam: [['cuop', 1]] } },
  'nuoc-quang': { r: 1, vai: 'hotro', thuong: ['Bọt ngọc', 'xa'], chieu: ['Vỏ trai thần', 'dong2', [['khien', .32]]], noitai: { khi: 'cuoivong', moi: 3, lam: [['khien', .18, 'minh']] } },
  'lua-sam': { r: 2, vai: 'phapsu', thuong: ['Cầu lửa sét', 'xa'], chieu: ['Mưa thiên thạch', 'ngau', [['st', .4]], 5], noitai: { khi: 'sauchieu', lam: [['ban', .6]] } },
  'sam-quang': { r: 2, vai: 'phapsu', thuong: ['Dùi trống sét', 'xa'], chieu: ['Bảy hồi trống', 'ngau', [['st', .34]], 7], noitai: { khi: 'cuoivong', moi: 3, lam: [['ban', .6]] } },
  'bang-quang': { r: 2, vai: 'hotro', thuong: ['Tia cực quang', 'xa'], chieu: ['Dải cực quang', 'doi', [['tang', .3, 2], ['hoi', .13]]], noitai: { khi: 'cauvong', danh: 1.15, chiu: .85, hoi: .06 } },
  'dat-quang': { r: 2, vai: 'dodon', thuong: ['Vuốt vàng', 'can'], chieu: ['Khiên vàng ròng', 'cotta', [['khien', .32], ['khieu', 1]]], noitai: { khi: 'chiu', lam: [['tran', .3]] } },
  'am-nuoc': { r: 2, vai: 'khongche', thuong: ['Quất xúc tu', 'xa'], chieu: ['Xúc tu vực thẳm', 'sau', [['st', .62], ['rut', 1]]], noitai: { khi: 'rutno', lam: [['hoi', .06, 'minh']] } },
  'am-quang': { r: 2, vai: 'khongche', thuong: ['Tia nhật thực', 'xa'], chieu: ['Nhật thực toàn phần', 'tat', [['st', .5], ['tt', 'cam', .4]]], noitai: { khi: 'mauxuong', moc: .3, toida: 1, lam: [['ne', 1]] } },
  // ---------- 18 rồng đặc biệt, độ hiếm nằm ở CUS
  truclam: { vai: 'dodon', thuong: ['Húc tre', 'can'], chieu: ['Lăn tre', 'don', [['st', .76], ['khieu', 2], ['hoi', .14, 'minh']]], noitai: { khi: 'chiu', neu: 'thuong', lam: [['nhan', .75]] } },
  keobong: { vai: 'hotro', thuong: ['Ném kẹo', 'xa'], chieu: ['Mưa kẹo', 'doi', [['hoi', .2], ['tay', 1]]], noitai: { khi: 'guc', lam: [['hoi', .12, 'doi']] } },
  dieugiay: { vai: 'satthu', thuong: ['Chao cánh', 'can'], chieu: ['Lượn gió', 'ngausau', [['st', .96]], 2], noitai: { khi: 'motran', lam: [['ne', 1]] } },
  vuanh: { vai: 'dausi', thuong: ['Quạt hoa', 'can'], chieu: ['Vũ điệu hoa đào', 'ngau', [['st', .5]], 4], noitai: { khi: 'danh', lam: [['chuoi', .1, .3]] } },
  hainguyet: { vai: 'khongche', thuong: ['Sóng trăng', 'xa'], chieu: ['Trăng đáy biển', 'truoc', [['st', 1.1], ['tt', 'loa', .8]]], noitai: { khi: 'bitrung', tile: .25, lam: [['tt', 'loa', 1]] } },
  xuyenson: { vai: 'dausi', thuong: ['Vuốt đào', 'can'], chieu: ['Cuộn mình', 'cot', [['st', .92, { xuyen: 1 }]]], noitai: { khi: 'danh', neu: 'donthu3', lam: [['nhan', 1.35]] } },
  cuuvi: { vai: 'khongche', thuong: ['Lửa hồ ly', 'xa'], chieu: ['Chín đuôi mê hoặc', 'don', [['st', 1.5], ['tt', 'cam', 1], ['cuop', 1]]], noitai: { khi: 'bitrung', neu: 'chieu', toida: 1, lam: [['no', 1, 'minh']] } },
  sonquan: { vai: 'dausi', thuong: ['Vuốt hổ', 'can'], chieu: ['Uy chúa sơn lâm', 'don', [['st', 1.05], ['tang', .12, 2, 'doi']]], noitai: { khi: 'cungcot', x: 1.12 } },
  kiemhao: { vai: 'dausi', thuong: ['Chém nhanh', 'can'], chieu: ['Nhất kiếm', 'don', [['st', 1.65]]], noitai: { khi: 'mauxuong', moc: .4, toida: 1, lam: [['no', 2, 'minh'], ['nong', .2]] } },
  luuly: { vai: 'dodon', thuong: ['Mảnh kính', 'xa'], chieu: ['Vạn hoa kính', 'doi', [['khien', .15], ['tay', 1]]], noitai: { khi: 'bitrung', neu: 'chieu', lam: [['phan', .2]] } },
  vamong: { vai: 'hotro', thuong: ['Gối bông', 'xa'], chieu: ['Nuốt ác mộng', 'doi', [['tay', 9], ['hoi', .27]]], noitai: { khi: 'cuoivong', lam: [['nuot', .08]] } },
  hoaphung: { vai: 'phapsu', thuong: ['Lông vũ lửa', 'xa'], chieu: ['Lửa tái sinh', 'sau', [['hoisinh', .3], ['st', 1.05], ['tt', 'chay', 1]]], noitai: { khi: 'songlai', x: .2, toida: 1 } },
  lachong: { vai: 'hotro', thuong: ['Giáo đồng', 'can'], chieu: ['Nhịp trống đồng', 'doi', [['khien', .13], ['noit', 1, 2]]], noitai: { khi: 'motran', lam: [['khien', .09, 'doi']] } },
  tinhha: { vai: 'phapsu', thuong: ['Bụi sao', 'xa'], chieu: ['Thiên hà sụp đổ', 'tat', [['st', .48], ['rutnhieu', 1, 2]]], noitai: { khi: 'motran', lam: [['no', 1, 'minh']] } },
  matvuong: { vai: 'dodon', thuong: ['Đấm mật', 'can'], chieu: ['Bể mật', 'minh', [['khieu', 2], ['khien', .17], ['hoi', .06]]], noitai: { khi: 'bitrung', lam: [['tt', 'cham', 1]] } },
  ngocdao: { vai: 'satthu', thuong: ['Đao ngọc', 'can'], chieu: ['Nguyệt trảm', 'yeu', [['st', 1.45]]], noitai: { khi: 'chimang', neu: 'dondau', tile: 1 } },
  mongdiep: { vai: 'khongche', thuong: ['Phấn cánh', 'xa'], chieu: ['Phấn mộng', 'ngau', [['st', .58], ['tt', 'mong', 1]], 2], noitai: { khi: 'trung', neu: 'thuong', tile: .1, lam: [['tt', 'mong', 1]] } },
  thientuc: { vai: 'dausi', thuong: ['Ba nhát cào', 'can', 3], chieu: ['Nghìn chân xé gió', 'cot', [['st', 1.4, { xuyen: 1 }]]], noitai: { khi: 'danh', neu: 'thuong', lam: [['nhan', 1.12], ['xuyen']] } },
  thangvan: { vai: 'hotro', thuong: ['Dội ruộng', 'xa'], chieu: ['Mùa nước đổ', 'doi', [['hoi', .13], ['khien', .1, 'truoc']]], noitai: { khi: 'cuoivong', lam: [['hoi', .02, 'doi']] } },
  macvu: { vai: 'khongche', thuong: ['Vệt mực', 'xa'], chieu: ['Vạn lý mặc sơn', 'sau', [['st', .8], ['tt', 'loa', .8]]], noitai: { khi: 'trung', neu: 'thuong', can: 'loa', lam: [['hoi', .1, 'minh']] } },
  lucduc: { vai: 'phapsu', thuong: ['Lông kiếm', 'xa'], chieu: ['Sáu cánh phán xét', 'ngau', [['st', .42]], 6], noitai: { khi: 'khep', x: .2, toida: 1 } },
  lanvu: { vai: 'dausi', thuong: ['Vó sấm', 'can'], chieu: ['Cưỡi bão xung trận', 'truoc', [['st', .95], ['tt', 'choang', .25]]], noitai: { khi: 'xungtran' } },
  luongnghi: { vai: 'phapsu', thuong: ['Hai hơi thở', 'xa'], chieu: ['Lửa băng hợp nhất', 'tat', [['st', .44], ['tt', 'chay', .4], ['tt', 'cham', .4]]], noitai: { khi: 'luanphien' } },
  cosuong: { r: 2, vai: 'dodon', thuong: ['Húc ngà', 'can'], chieu: ['Dậm nứt băng nguyên', 'truoc', [['st', .5], ['tt', 'cham', .8], ['khieu', 2]]], noitai: { khi: 'longday', sau: 2, x: .5 } },
  luusa: { r: 2, vai: 'satthu', thuong: ['Ngòi đuôi', 'can'], chieu: ['Ngòi lửa sa mạc', 'sauyeu', [['st', 1.2], ['tt', 'chay', 1]]], noitai: { khi: 'ngoilua' } },
  nguyetgiai: { vai: 'dodon', thuong: ['Kẹp càng', 'can'], chieu: ['Càng trăng dậy sóng', 'truoc', [['st', .6], ['khien', .12, 'minh'], ['khieu', 1]]], noitai: { khi: 'mauxuong', moc: .5, toida: 1, lam: [['tay', 9, 'minh'], ['khien', .22, 'minh']] } },
  thienco: { vai: 'dausi', thuong: ['Vuốt bánh răng', 'can'], chieu: ['Pháo thiên cơ', 'cot', [['st', 1.2, { xuyen: 1 }], ['tt', 'phong', .5]]], noitai: { khi: 'daycot', moi: 3, lam: [['ban', .7]] } },
  // ren: mỗi đòn trúng thêm một mảnh giáp, tối đa `toi`. Mỗi mảnh giảm `giam` sát thương nhận và làm Chiêu đánh đau thêm `no`, tung Chiêu đánh xong thì hết giáp
  thietgiap: { vai: 'dodon', thuong: ['Lưỡi đuôi pha lê', 'can'], chieu: ['Pháo lõi giáp', 'cot', [['st', .7], ['khien', .1, 'minh'], ['khieu', 1]]], noitai: { khi: 'ren', toi: 5, giam: .03, no: .12 } },
  // dausam: mỗi đòn trúng để lại một dấu sét trên đối thủ, đủ `du` dấu thì sét giáng xuống kẻ đó rồi xóa dấu
  loivuong: { vai: 'satthu', thuong: ['Vuốt sét', 'can'], chieu: ['Thiên lôi giáng thế', 'yeu', [['st', 1.4], ['tt', 'choang', .25]]], noitai: { khi: 'dausam', du: 3, lam: [['giang', .6]] } },
  toanh: { vai: 'khongche', thuong: ['Phóng tơ', 'xa'], chieu: ['Lưới tơ trói bóng', 'truoc', [['st', 1.05], ['tt', 'to', 1], ['tt', 'cham', .5]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['tt', 'to', 1]] } },
  // dao: đổi chỗ con hàng trước và con hàng sau cùng cột của đối thủ. bethoigian: dùng Chiêu xong thì được đi thêm một lượt, mỗi vòng một lần
  huyenthuat: { vai: 'khongche', thuong: ['Mảnh thời gian', 'xa'], chieu: ['Đảo chiều không gian', 'cot', [['st', .85], ['dao']]], noitai: { khi: 'bethoigian' } },
};
for (const k in KN) KN[k].cs = CB.rieng[k] ?? 1;
// Thức tỉnh: rồng cấp 20 chọn một trong hai nhánh. chieu, noitai: thay cho bản thường. g: lời giải thích phần đổi
// Con nào được thức tỉnh xem coThuc
const THUC = {
  tinhha: { a: { t: 'Thiên Thể', chieu: ['Thiên hà sụp đổ', 'tat', [['st', .44, { moino: .08 }]]], g: 'Chiêu không rút Nộ nữa. Đối thủ càng nhiều Nộ càng đau: mỗi Nộ thêm 8% sát thương' }, b: { t: 'Hộ Vệ', chieu: ['Thiên hà che chở', 'tat', [['st', .36], ['rutkhien', 1, 2, .03]]], g: 'Mỗi Nộ rút được biến thành khiên 3% cho cả đội' } },
  kiemhao: { a: { t: 'Cuồng Kiếm', g: 'Hạ gục một đối thủ thì nhận ngay 1 Nộ' }, b: { t: 'Thủ Kiếm', g: 'Đồng đội cùng cột bị đánh thì chém trả kẻ đó, mỗi vòng một lần' } },
  'dat-cay': { a: { t: 'Rễ Trói', noitai: { khi: 'bitrung', lam: [['tt', 'cham', 1]] }, g: 'Ai đánh trúng nó đều bị Chậm' }, b: { t: 'Tán Che', g: `Gánh thay đồng đội ${Math.round(CB.thucTinh.tanChe * 100)}% sát thương` } },
  thientuc: { a: { t: 'Huyết Túc', chieu: ['Nghìn chân xé xác', 'cot', [['st', 1.6, { xuyen: 1 }], ['tt', 'chay', .6]]], g: 'Chiêu đánh đau hơn và dễ gây Cháy cho cả cột' }, b: { t: 'Tinh Hộ', chieu: ['Vành sao che chở', 'cot', [['st', 1.15, { xuyen: 1 }], ['khien', .18, 'minh']]], g: 'Chiêu tạo khiên cho chính nó, đổi lại đánh nhẹ hơn' } },
  lachong: { a: { t: 'Trống Trận', chieu: ['Trống giục quân', 'doi', [['tang', .24, 2, 'doi'], ['noit', 1, 2]]], g: 'Chiêu tăng sức đánh cả đội thay cho khiên' }, b: { t: 'Trống Hội', chieu: ['Trống đồng hộ quốc', 'doi', [['khien', .2]]], g: 'Khiên dày hơn hẳn, đổi lại không tặng Nộ' } },
  hoaphung: { a: { t: 'Lửa Thiêng', chieu: ['Lửa thiêng', 'tat', [['st', .38], ['tt', 'chay', .5]]], g: 'Chiêu đốt tất cả đối thủ thay vì chỉ hàng sau, không hồi sinh đồng đội' }, b: { t: 'Niết Bàn', chieu: ['Niết bàn', 'sau', [['hoisinh', .5], ['st', .8], ['tt', 'chay', 1]]], g: 'Đồng đội được hồi sinh với nửa cây máu' } },
  cuuvi: { a: { t: 'Hồ Yêu', chieu: ['Mộng hồ ly', 'don', [['st', 1.3], ['tt', 'mong', 1], ['cuop', 1]]], g: 'Chiêu làm đối thủ Mộng du thay vì Câm lặng' }, b: { t: 'Hồ Tiên', chieu: ['Chín đuôi dẫn hồn', 'don', [['st', 1.3], ['cuop', 1], ['noit', 1, 2]]], g: 'Chiêu tặng thêm 1 Nộ cho 2 đồng đội ít Nộ nhất' } },
  thangvan: { a: { t: 'Mùa Vàng', chieu: ['Mùa gặt', 'doi', [['tang', .2, 2], ['hoi', .07]]], g: 'Chiêu tăng sức đánh cả đội, đổi lại hồi ít máu hơn và không tạo khiên' }, b: { t: 'Mùa Nước', chieu: ['Mùa nước tràn', 'doi', [['khien', .13], ['hoi', .06]]], g: 'Khiên che cả đội và dày hơn, đổi lại hồi ít máu hơn' } },
  macvu: { a: { t: 'Cuồng Thảo', chieu: ['Cuồng thảo', 'tat', [['st', .56], ['tt', 'loa', .5]]], g: 'Chiêu đánh tất cả đối thủ thay vì chỉ hàng sau, đổi lại mỗi con chịu nhẹ hơn' }, b: { t: 'Thủy Mặc', chieu: ['Tranh sơn thủy', 'sau', [['st', .6], ['tt', 'loa', 1], ['khien', .08, 'doi']]], g: 'Chiêu luôn gây Lóa và che khiên cả đội, đổi lại sát thương nhẹ hơn' } },
  lucduc: { a: { t: 'Thiên Phạt', chieu: ['Thiên phạt', 'ngau', [['st', .31]], 8], g: 'Chiêu phóng tám nhát kiếm thay vì sáu' }, b: { t: 'Thiên Hộ', chieu: ['Vòm thánh đường', 'tat', [['st', .4], ['khien', .13, 'doi']]], g: 'Chiêu đánh tất cả đối thủ và che khiên cả đội, đổi lại mỗi con chịu nhẹ hơn' } },
  lanvu: { a: { t: 'Lôi Kỵ', chieu: ['Vạn mã lôi đình', 'truoc', [['st', 1], ['tt', 'choang', .32]]], g: 'Chiêu đánh đau hơn và dễ gây Choáng hơn' }, b: { t: 'Cam Lộ', chieu: ['Mưa lành', 'truoc', [['st', .65], ['hoi', .11, 'doi']]], g: 'Chiêu hồi máu cả đội, đổi lại đánh nhẹ hơn và không gây Choáng' } },
  luongnghi: { a: { t: 'Viêm Chủ', chieu: ['Viêm long phẫn nộ', 'tat', [['st', .46], ['tt', 'chay', .65]]], g: 'Chiêu đánh đau hơn và dễ gây Cháy hơn, không gây Chậm nữa' }, b: { t: 'Hàn Chủ', chieu: ['Hàn long phong ấn', 'tat', [['st', .4], ['tt', 'bang', .24], ['tt', 'cham', .4]]], g: 'Chiêu có thể Đóng băng, đổi lại đánh nhẹ hơn và không gây Cháy' } },
  cosuong: { a: { t: 'Tuyết Lở', chieu: ['Tuyết lở ngàn cân', 'truoc', [['st', .7], ['tt', 'choang', .18], ['khieu', 2]]], g: 'Chiêu đánh đau hơn và có thể gây Choáng, không gây Chậm nữa' }, b: { t: 'Cổ Sơn', chieu: ['Núi thiêng che chở', 'truoc', [['st', .25], ['khieu', 2], ['khien', .07, 'doi']]], g: 'Chiêu che khiên cả đội, đổi lại đánh nhẹ hơn và không gây Chậm' } },
  luusa: { a: { t: 'Hỏa Châm', chieu: ['Ba nhát hỏa châm', 'ngausau', [['st', .57], ['tt', 'chay', .55]], 3], g: 'Chiêu đâm ba nhát vào hàng sau thay vì một, mỗi nhát nhẹ hơn' }, b: { t: 'Sa Vương', chieu: ['Sa vương giáng thế', 'sauyeu', [['st', 1], ['tt', 'chay', 1], ['khien', .17, 'minh']]], g: 'Chiêu tạo khiên cho chính nó, đổi lại đánh nhẹ hơn' } },
  nguyetgiai: { a: { t: 'Huyết Nguyệt', chieu: ['Huyết nguyệt đoạt mệnh', 'truoc', [['st', .85, { hut: .35 }], ['tt', 'vogiap', .5]]], g: 'Chiêu đánh đau hơn, hút máu và có thể làm Vỡ giáp, đổi lại không tạo khiên và không Khiêu khích' }, b: { t: 'Minh Nguyệt', chieu: ['Trăng rằm soi biển', 'truoc', [['st', .3], ['hoi', .085, 'doi'], ['khieu', 2]]], g: 'Chiêu hồi máu cả đội và Khiêu khích lâu hơn, đổi lại đánh nhẹ hơn và không tạo khiên' } },
  thienco: { a: { t: 'Diệt Tinh', chieu: ['Diệt tinh pháo', 'cot', [['st', 1.4, { xuyen: 1 }], ['tt', 'vogiap', .7]]], g: 'Chiêu đánh đau hơn và dễ làm Vỡ giáp, không gây Phong nộ nữa' }, b: { t: 'Thiên Thành', chieu: ['Thành trời vận chuyển', 'cot', [['st', .85, { xuyen: 1 }], ['khien', .11, 'doi']]], g: 'Chiêu che khiên cả đội, đổi lại đánh nhẹ hơn và không gây Phong nộ' } },
  thietgiap: { a: { t: 'Vạn Kiếm', chieu: ['Vạn kiếm xuất lò', 'tat', [['st', .48, { xuyen: 1 }]]], g: 'Chiêu phóng kiếm vào tất cả đối thủ và xuyên khiên, không tạo khiên hay Khiêu khích nữa' }, b: { t: 'Thiên Thuẫn', chieu: ['Thành thuẫn', 'doi', [['khien', .14], ['khieu', 2]]], g: 'Chiêu che khiên cả đội và Khiêu khích 2 vòng. Không đánh nữa nên giáp đã rèn được giữ nguyên' } },
  loivuong: { a: { t: 'Cuồng Lôi', chieu: ['Lôi đình vạn quân', 'tat', [['st', .5]]], g: 'Chiêu giáng sét xuống tất cả đối thủ, nên cả đội địch cùng dính dấu sét. Không gây Choáng nữa' }, b: { t: 'Tĩnh Lôi', chieu: ['Lôi vực tĩnh lặng', 'cot', [['st', .95], ['tt', 'cam', .7]]], g: 'Chiêu đánh cả một cột và dễ làm Câm lặng, không gây Choáng nữa' } },
  toanh: { a: { t: 'Liệp Ảnh', chieu: ['Tứ hái đoạt hồn', 'ngau', [['st', .46], ['tt', 'to', 1]], 4], noitai: { khi: 'danh', can: 'to', lam: [['nhan', 1.25]] }, g: 'Đánh con đang Dính tơ đau thêm 25%. Chiêu chém bốn nhát ngẫu nhiên và buộc tơ, đổi lại đánh thường không buộc tơ nữa' }, b: { t: 'Thiên Tằm', chieu: ['Thiên la địa võng', 'tat', [['st', .32], ['tt', 'to', 1]]], g: 'Chiêu trùm lưới lên tất cả đối thủ, đổi lại đánh nhẹ hơn và không gây Chậm' } },
  huyenthuat: { a: { t: 'Phá Giới', chieu: ['Vạn thạch phá giới', 'ngau', [['st', .4]], 5], g: 'Chiêu phóng năm phiến đá vào đối thủ ngẫu nhiên, đánh đau hơn nhưng không đảo chỗ nữa' }, b: { t: 'Vĩnh Hằng', chieu: ['Nghịch chuyển thời không', 'tat', [['st', .34], ['dao']]], g: 'Chiêu đánh cả đội địch và đảo chỗ cả ba cột, đổi lại đánh nhẹ hơn' } },
};
const coThuc = k => !!THUC[k] && !THUC[k].cho && bac6(k) >= CB.thucTinh.tuBac;
const kn6 = (k, th, kc, kn) => { const x = th && THUC[k]?.[th], g = x ? { ...KN[k], ...(x.chieu ? { chieu: x.chieu } : {}), ...(x.noitai ? { noitai: x.noitai } : {}) } : KN[k]; return kc || kn ? { ...g, chieu: manhC(g.chieu, kc || 0), noitai: manhN(g.noitai, kn || 0) } : g; };
// Mô tả bằng lời, viết từ chính dữ liệu nên luôn khớp với số đang dùng
const so6 = x => String(Math.round(x * 100) / 100).replace('.', ','), pt6 = x => so6(x * 100) + '%';
const NHAM = { don: 'một mục tiêu', tat: 'tất cả', truoc: 'hàng trước', sau: 'hàng sau', cot: 'một cột', yeu: 'con ít máu nhất', sauyeu: 'con yếu nhất ở hàng sau', ngau: 'ngẫu nhiên', ngausau: 'hàng sau', minh: 'mình', doi: 'cả đội', dong1: 'một đồng đội', dong2: '2 đồng đội yếu nhất', cotta: 'nó và con cùng cột', no3: '3 đồng đội ít Nộ nhất', chuyen: 'một đồng đội' };
const DICH6 = new Set(['don', 'tat', 'truoc', 'sau', 'cot', 'yeu', 'sauyeu', 'ngau', 'ngausau']);
const taChieu = (k, th, kc) => {
  const [, nh, lam, n] = kn6(k, th, kc).chieu, d = DICH6.has(nh), ai = w => w ? NHAM[w] : d ? 'mình' : NHAM[nh];
  return lam.map(([v, a, b, c]) => ({
    st: () => n ? `${n} đòn ${pt6(a)} sức đánh vào ${nh === 'ngausau' ? 'hàng sau' : 'địch ngẫu nhiên'}${b?.xuyen ? ', xuyên khiên' : ''}` : `${pt6(a)} sức đánh lên ${NHAM[nh]}${b?.xuyen ? ', xuyên khiên' : ''}${b?.moino ? `, thêm ${pt6(b.moino)} cho mỗi Nộ của đối thủ` : ''}${b?.hut ? `, hồi máu bằng ${pt6(b.hut)} sát thương` : ''}`,
    tt: () => `${b < 1 ? pt6(b) + ' ' : ''}gây ${c > 1 ? c + ' lớp ' : ''}${TT[a].t}`, hoi: () => `hồi ${pt6(a)} máu cho ${ai(b)}`, khien: () => `khiên ${pt6(a)} cho ${ai(b)}`, tay: () => a > 5 ? 'xóa mọi trạng thái xấu' : `thanh tẩy ${a}`,
    khieu: () => `Khiêu khích ${a} vòng`, tang: () => `${ai(c)} tăng ${pt6(a)} sức đánh trong ${b} lượt`, no: () => `tặng ${a} Nộ cho ${ai(b)}`, noit: () => `tặng ${a} Nộ cho ${b} đồng đội ít Nộ nhất`, cuop: () => `cướp ${a} Nộ`, rut: () => `rút ${a} Nộ mỗi con`, rutkhien: () => `rút ${a} Nộ của ${b} con nhiều Nộ nhất, mỗi Nộ thành khiên ${pt6(c)} cho cả đội`, rutnhieu: () => `rút ${a} Nộ của ${b} con nhiều Nộ nhất`,
    day: () => 'đẩy xuống cuối vòng', dao: () => 'đổi chỗ con hàng trước với con hàng sau', hoisinh: () => `hồi sinh 1 đồng đội với ${pt6(a)} máu, một lần mỗi trận. Nếu không có ai để hồi sinh thì`,
  })[v]()).join(', ').replace('thì, ', 'thì ').replace(/^./, x => x.toUpperCase());
};
const taNoiTai = (k, th, kn) => {
  if (th && THUC[k]?.[th].noitai) return THUC[k][th].g;
  const p = kn6(k, th, 0, kn).noitai, L = p.lam || [], x = (i = 0, j = 1) => L[i]?.[j];
  const T = {
    lua: () => `Gây thêm ${pt6(x() - 1)} sát thương`, bang: () => `Tỉ lệ Đóng băng của nó tăng ${so6(x())} lần`, cay: () => `Hồi ${pt6(x())} máu cuối mỗi vòng`, dat: () => `Nhận ít hơn ${pt6(1 - x())} sát thương`, sam: () => `Đi đầu tiên trong ${p.vong} vòng đầu`, nuoc: () => `Miễn Đóng băng, nhận ít hơn ${pt6(1 - x())} sát thương`, quang: () => `Khi gục, tặng cả đội khiên ${pt6(x())}`, am: () => `Đánh thường hồi máu bằng ${pt6(x())} sát thương`,
    'cay-lua': () => `Bị Cháy thì hồi ${pt6(p.x)} máu thay vì mất máu`, 'lua-bang': () => `${p.vong} vòng đầu, cả đội né ${pt6(p.tile)} đòn đánh`, 'dat-lua': () => `Ai đánh cận chiến nó có ${pt6(p.tile)} bị Cháy`, 'nuoc-lua': () => `Cuối vòng hồi ${pt6(x())} máu cả đội`, luusa: () => 'Đánh trúng đối thủ đang Cháy thì chắc chắn chí mạng', cosuong: () => `Lông dày: mỗi vòng, từ đòn thứ ${p.sau + 1} trở đi chỉ chịu ${pt6(p.x)} sát thương`, luongnghi: () => 'Hai anh em thay phiên: vòng lẻ đánh thường gây Cháy, vòng chẵn đánh thường gây Chậm', lanvu: () => 'Hạ gục một đối thủ thì được đi thêm một lượt ở cuối vòng, mỗi vòng một lần', lucduc: () => `Lần đầu sắp gục thì khép cánh: còn 1 máu và được khiên ${pt6(p.x)}`, macvu: () => `Đánh thường trúng con đang Lóa thì hồi ${pt6(x())} máu`, thangvan: () => `Cuối vòng hồi ${pt6(x())} máu cả đội`, 'nuoc-bang': () => `Đánh thường trúng con đang Chậm có ${pt6(p.tile)} Đóng băng`, 'dat-cay': () => `Dưới nửa máu, nhận ít hơn ${pt6(1 - x())} sát thương`, 'cay-sam': () => `Đồng đội được nó tặng Nộ đánh đau thêm ${pt6(x())} ở lượt kế tiếp`, 'cay-nuoc': () => `Đòn đầu tiên của trận mạnh thêm ${pt6(x() - 1)}`, 'quang-cay': () => `Mỗi khi đồng đội gục, cả đội hồi ${pt6(x())} máu`, 'am-cay': () => 'Đánh thường thêm 1 lớp Độc', 'dat-nuoc': () => `Phản ${pt6(x())} sát thương cận chiến`, 'sam-nuoc': () => 'Mở trận, hàng trước của địch bị Chậm',
    'quang-lua': () => `Mỗi vòng mạnh thêm ${pt6(x())}, tối đa ${pt6(x(0, 2))}`, 'lua-am': () => `Vết Cháy nó gây ra đau gấp ${so6(x())}`, 'bang-cay': () => `${pt6(p.tile)} dội trạng thái xấu về kẻ gây ra`, 'bang-dat': () => `Lần đầu bị đánh mỗi vòng, nhận khiên ${pt6(x())}`, 'sam-bang': () => `Đánh con đang Chậm đau thêm ${pt6(x() - 1)}`, 'am-bang': () => 'Khi gục, đóng băng kẻ hạ nó', 'dat-sam': () => `Đánh thường lan ${pt6(x())} sang con đứng phía sau`, 'dat-am': () => `${pt6(p.tile)} chí mạng, chí mạng gây ${so6(p.x)} lần sát thương`, 'am-sam': () => `Đánh thường có ${pt6(p.tile)} cướp 1 Nộ`, 'nuoc-quang': () => `Cứ ${p.moi} vòng nhận khiên ${pt6(x())}`,
    'lua-sam': () => `Lượt sau khi dùng Chiêu, rơi thêm một viên ${so6(x())}`, 'sam-quang': () => `Cứ ${p.moi} vòng, trống tự gõ một tia sét ${so6(x())}`, 'bang-quang': () => `Mỗi vòng đổi màu: tăng ${pt6(p.danh - 1)} sức đánh, giảm ${pt6(1 - p.chiu)} sát thương nhận hoặc hồi ${pt6(p.hoi)} máu`, 'dat-quang': () => `Không đòn nào lấy quá ${pt6(x())} máu của nó`, 'am-nuoc': () => `Mỗi Nộ rút được hồi ${pt6(x())} máu`, 'am-quang': () => `Lần đầu dưới ${pt6(p.moc)} máu, né chắc chắn đòn kế tiếp`,
    huyenthuat: () => 'Tung Chiêu xong thì bẻ cong thời gian: được đi thêm một lượt trong vòng đó, mỗi vòng một lần',
    toanh: () => `Đánh thường buộc tơ vào đối thủ. Một con dính tơ trúng đòn thì những con dính tơ khác mất theo ${pt6(TT.to.lan)} sát thương`,
    loivuong: () => `Mỗi đòn trúng để lại một dấu sét. Đối thủ dính đủ ${p.du} dấu thì bị sét giáng ${pt6(x())} sức đánh, xong thì dấu mất`,
    thietgiap: () => `Mỗi lần trúng đòn rèn thêm một mảnh giáp, tối đa ${p.toi}. Mỗi mảnh giảm ${pt6(p.giam)} sát thương phải nhận và làm Chiêu đánh đau thêm ${pt6(p.no)}. Tung Chiêu đánh xong thì bắn hết giáp`,
    thienco: () => `Mỗi lượt lên một nấc dây cót. Cứ đến lượt thứ ${p.moi} thì bắn thêm một phát pháo ${pt6(x())} sức đánh vào một đối thủ ngẫu nhiên`,
    nguyetgiai: () => `Lần đầu dưới ${pt6(p.moc)} máu thì lột xác: xóa mọi trạng thái xấu và nhận khiên ${pt6(x(1))}`,
    truclam: () => `Nhận ít hơn ${pt6(1 - x())} từ đánh thường`, keobong: () => `Khi gục, hồi ${pt6(x())} máu cả đội`, dieugiay: () => 'Né đòn đầu tiên của trận', vuanh: () => `Đòn trúng liên tiếp mạnh thêm ${pt6(x())}, tối đa ${pt6(x(0, 2))}`, hainguyet: () => `Ai đánh trúng nó có ${pt6(p.tile)} bị Lóa`, xuyenson: () => `Cứ đòn thứ ba mạnh gấp ${so6(x())}`, cuuvi: () => 'Lần đầu trúng Chiêu của địch, nhận 1 Nộ', sonquan: () => `Con cùng cột tăng ${pt6(p.x - 1)} sức đánh`, kiemhao: () => `Lần đầu dưới ${pt6(p.moc)} máu, nhận ${x()} Nộ và đánh đau thêm ${pt6(x(1))}`, luuly: () => `Phản ${pt6(x())} sát thương của Chiêu`, vamong: () => `Cuối vòng nuốt một trạng thái xấu của mình, hồi ${pt6(x())} máu`, hoaphung: () => `Sống lại một lần với ${pt6(p.x)} máu`, lachong: () => `Mở trận, cả đội có khiên ${pt6(x())}`, tinhha: () => `Vào trận với thêm ${x()} Nộ`, matvuong: () => 'Ai đánh trúng nó bị Chậm', ngocdao: () => 'Đòn đầu tiên của trận chắc chắn chí mạng', mongdiep: () => `Đánh thường có ${pt6(p.tile)} gây Mộng du`, thientuc: () => `Đánh thường mạnh thêm ${pt6(x() - 1)} và xuyên khiên`,
  };
  return T[k]();
};
// ---------- Tinh thông kỹ năng: Chiêu và nội tại, mỗi bên 5 cấp. Mỗi cấp mạnh thêm TT8, cấp 3 và cấp 5 mở thêm một mốc riêng của từng con
// Mốc: [tên, khi, phần còn lại]. khi: motran cuoivong trung bitrung mauxuong giet guc dongdoiguc | chieu chieutrung chieugiet | gay nhan cm cuu mien xuyen hut them tile
// neu: chieu thuong can | muon (từ vòng 4) nuamau cokhien (của mình) | yeu khoe khien hetno nhieuno truoc sau hoặc tên trạng thái (của đối thủ)
const TT8 = CB.tinhThong.moiCap, TTMAX = CB.tinhThong.toiDa, MOCCAP = CB.tinhThong.moc;
const MOC = CB.moc;
const mocCua = (k, kc = 0, kn = 0) => MOC[k].filter((_, i) => (i < 2 ? kc : kn) >= MOCCAP[i % 2]).map(([ten, khi, o], i) => ({ ten, khi, ...o, i }));
// Nhân phần sức mạnh theo cấp. Chiêu: sát thương, hồi máu, khiên, tăng đánh. Nội tại: mọi con số của nó
const tron3 = x => Math.round(x * 1000) / 1000;
const manhC = (c, n) => { const f = 1 + TT8 * n; return [c[0], c[1], c[2].map(v => { v = [...v]; if (['st', 'hoi', 'khien', 'tang', 'hoisinh'].includes(v[0])) v[1] = tron3(v[1] * f); if (v[0] === 'rutkhien') v[3] = tron3(v[3] * f); return v; }), ...c.slice(3)]; };
const manhN = (p, n) => { const f = 1 + TT8 * n, q = { ...p }, nh = v => tron3(v > 1 ? 1 + (v - 1) * f : 1 - (1 - v) * f), t = v => tron3(v * f);
  if (q.lam) q.lam = q.lam.map(v => { v = [...v]; if (['nhan', 'manh'].includes(v[0]) || v[0] === 'tile') v[1] = nh(v[1]); else if (['hoi', 'khien', 'hut', 'lan', 'phan', 'ban', 'tang', 'nuot', 'nong', 'giang'].includes(v[0])) v[1] = t(v[1]); else if (['tich', 'chuoi'].includes(v[0])) { v[1] = t(v[1]); v[2] = t(v[2]); } else if (v[0] === 'tran') v[1] = tron3(v[1] / f); return v; });
  if (q.tile && q.tile < 1) q.tile = Math.min(1, t(q.tile)); if (q.khi === 'cauvong') { q.danh = nh(q.danh); q.chiu = nh(q.chiu); q.hoi = t(q.hoi); } if (q.khi === 'ren') { q.giam = t(q.giam); q.no = t(q.no); } if (['cungcot', 'longday'].includes(q.khi)) q.x = nh(q.x); if (['songlai', 'khep', 'chayhoi'].includes(q.khi)) q.x = t(q.x); return q; };
// Máu và sức đánh cộng thêm nhờ học kỹ năng, tính riêng từng con (CB.tinhThong.rieng), và nhờ thức tỉnh
const theTT = (k, v) => CB.tinhThong.rieng[k]?.[v === 'kc' ? 0 : 1] || 0, heTT = (k, kc = 0, kn = 0) => 1 + theTT(k, 'kc') * kc + theTT(k, 'kn') * kn, theThuc = (k, th) => th ? CB.thucTinh.rieng[k]?.[th === 'a' ? 0 : 1] ?? CB.thucTinh.them : 0;
// Điểm Tinh thông: từ cấp 8, cứ 2 cấp được 1 điểm, cấp 20 là 7 điểm. Mỗi bậc thêm 1 điểm
const diemTT = d => Math.max(0, Math.min(CB.tinhThong.diemToiDa, Math.floor((d.lv - CB.tinhThong.tuCap) / CB.tinhThong.capMoiDiem) + 1)) + CB.tinhThong.diemMoiBac * (d.bc || 0), dungTT = d => (d.kc || 0) + (d.kn || 0);
// Lời mô tả mốc, viết từ dữ liệu
const taMoc = ([, khi, o]) => {
  const n = o.neu || [], AI = { minh: 'mình', doi: 'cả đội', truoc: 'hàng trước', yeu1: 'đồng đội yếu nhất', yeu2: '2 đồng đội yếu nhất' }, ch = n.includes('chieu'), TTn = n.filter(e => TT[e]).map(e => TT[e].t).join(' và '), ai = w => AI[w] || (khi === 'chieu' ? 'con vừa nhận Chiêu' : 'kẻ đó'), pt = o.tile ? `có ${pt6(o.tile)} ` : '';
  const viec = (o.lam || []).map(([v, a, b, c]) => ({ tt: () => `gây ${b === 1 && c > 1 ? c + ' lớp ' : ''}${TT[a].t}`, keo: () => `${TT[a].t} kéo dài thêm ${b} vòng`, khien: () => `khiên ${pt6(a)} cho ${ai(b)}`, hoi: () => `hồi ${pt6(a)} máu cho ${ai(b)}`, tay: () => `xóa ${a} trạng thái xấu cho ${ai(b)}`, no: () => `nhận ${a} Nộ`, noit: () => `tặng ${a} Nộ cho ${b === 1 ? 'đồng đội' : b + ' đồng đội'} ít Nộ nhất`, rut: () => `rút ${a} Nộ`, rutnhieu: () => `rút ${a} Nộ của ${b === 1 ? 'con' : b + ' con'} nhiều Nộ nhất`, ban: () => `đánh thêm ${b > 1 ? b + ' đòn ' : ''}${pt6(a)} sức đánh vào ${b > 1 ? 'địch ngẫu nhiên' : 'một đối thủ ngẫu nhiên'}`, dam: () => khi === 'bitrung' ? `đánh trả ${pt6(a)} sức đánh` : `đánh thêm ${pt6(a)} sức đánh`, lan: () => `lan ${pt6(a * SO.chung.can)} sức đánh sang con đứng phía sau`, ne: () => `${b ? AI[b] : 'mình'} né chắc chắn đòn kế tiếp`, tang: () => `${b && ai(c)} tăng ${pt6(a)} sức đánh trong ${b} lượt`, khieu: () => `Khiêu khích ${a} vòng`, ttngau: () => `gây ${TT[a].t} cho ${b} đối thủ ngẫu nhiên`, ttdich: () => `gây ${TT[a].t} cho mọi đối thủ`, tro: () => a === 'tinh' ? `${ai(b)} miễn Đóng băng, Choáng và Mộng du 2 vòng` : `${ai(b)} được ${TT[a].t} 2 vòng`, hoitheo: () => `hồi ${pt6(b)} máu cho mỗi đối thủ đang ${TT[a].t}` })[v]()).join(', ');
  const ke = n.includes('yeu') ? 'con dưới 40% máu' : n.includes('khoe') ? 'con trên 70% máu' : n.includes('khien') ? 'con đang có khiên' : n.includes('hetno') ? 'con đã hết Nộ' : n.includes('nhieuno') ? 'con có từ 3 Nộ' : n.includes('truoc') ? 'hàng trước' : n.includes('sau') ? 'hàng sau' : TTn ? `con đang ${TTn}` : '', luc = n.includes('muon') ? 'Từ vòng 4, ' : n.includes('nuamau') ? 'Khi dưới nửa máu, ' : n.includes('cokhien') ? 'Khi còn khiên, ' : '';
  const s = { motran: () => `Vào trận, ${viec}`, cuoivong: () => `${o.moi ? `Cứ ${o.moi} vòng` : 'Cuối mỗi vòng'}, ${viec}`, trung: () => `Đánh thường ${pt}${viec}`, bitrung: () => `${o.moivong ? 'Mỗi vòng một lần, ai' : 'Ai'} ${n.includes('can') ? 'đánh cận chiến' : ch ? 'dùng Chiêu trúng' : 'đánh trúng'} nó ${o.lam[0][0] === 'tt' ? `${o.tile ? pt : 'đều '}bị ${TT[o.lam[0][1]].t}` : `bị ${viec}`}`, mauxuong: () => `Lần đầu dưới ${pt6(o.moc)} máu, ${viec}`, giet: () => `Hạ gục một đối thủ thì ${viec}`, guc: () => `Khi gục, ${viec}`, dongdoiguc: () => `Khi một đồng đội gục, ${viec}`, chieu: () => `Tung Chiêu xong, ${viec}`, chieutrung: () => `Chiêu trúng ${ke ? ke + ' thì ' : pt}${viec}`, chieugiet: () => `Chiêu hạ gục đối thủ thì ${viec}`,
    gay: () => ke ? `${luc}${ch ? 'Chiêu ' : ''}đánh ${ke} đau thêm ${pt6(o.x - 1)}` : `${luc}${ch ? 'Chiêu ' : ''}gây thêm ${pt6(o.x - 1)} sát thương`, nhan: () => `${luc}nhận ít hơn ${pt6(1 - o.x)} sát thương${ch ? ' từ Chiêu' : n.includes('can') ? ' từ đòn cận chiến' : TTn ? ` từ ${ke}` : ''}`, cm: () => [o.them && `tỉ lệ chí mạng thêm ${pt6(o.them)}`, o.x && `chí mạng gây thêm ${pt6(o.x)} sát thương`].filter(Boolean).join(', '), cuu: () => `hồi máu và khiên nó tạo ra mạnh thêm ${pt6(o.x - 1)}`, mien: () => `miễn ${o.tt.map(e => TT[e].t).join(', ')}`, xuyen: () => 'Chiêu đánh xuyên khiên', hut: () => `Chiêu hồi máu bằng ${pt6(o.x)} sát thương gây ra`, them: () => `Chiêu đánh thêm ${o.n} đòn` }[khi]();
  return s.replace(/^./, x => x.toUpperCase());
};
