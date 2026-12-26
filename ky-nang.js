// Kỹ năng 6v6. Mỗi rồng một dòng: vai, đánh thường, Chiêu, nội tại. Sửa cân bằng ở đây, không sửa trong tran6.js.
// Đánh thường: can = cận chiến, xa = tầm xa.
// Chiêu.nham: don tat truoc sau cot yeu sauyeu ngau ngausau | minh doi dong1 dong2 cotta no3 chuyen
// cs: chỉ số riêng của con đó so với mức chung của hệ và cấp.
// Chiêu.lam và nội tại.lam: danh sách việc làm lần lượt, giải thích ở bảng VIEC trong tran6.js.
const VAI = {
  dodon:   { t: 'Đỡ đòn',    mau: 1.30, danh: .88,  thu: 1.20, hang: 0 },
  dausi:   { t: 'Đấu sĩ',    mau: 1.04, danh: .92,  thu: 1.00, hang: 0 },
  satthu:  { t: 'Sát thủ',   mau: 0.94, danh: 1.11, thu: .90,  hang: 0 },
  phapsu:  { t: 'Pháp sư',   mau: .86,  danh: .98,  thu: .90,  hang: 1 },
  khongche:{ t: 'Khống chế', mau: 0.95, danh: 0.95, thu: .95,  hang: 1 },
  hotro:   { t: 'Hỗ trợ',    mau: 1.05, danh: 1.05, thu: 1.00, hang: 1 },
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
  loa:    { t: 'Lóa',         c: '#C98A10', n: 1, dem: 'luot', xau: 6, g: 'Đòn ở lượt kế tiếp có 35% trượt' },
  khieu:  { t: 'Khiêu khích', c: '#8A4A12', n: 2, dem: 'vong', g: 'Đòn đơn của địch phải nhắm nó' },
  tang:   { t: 'Tăng đánh',   c: '#C2371A', n: 2, dem: 'luot', g: 'Sức đánh tăng' },
  vungtam:{ t: 'Vững tâm',    c: '#0B5A66', n: 2, dem: 'vong', an: 1, g: 'Không bị mất thêm Nộ' },
  tinh:   { t: 'Tỉnh táo',    c: '#0B5A66', n: 2, dem: 'vong', an: 1, g: 'Miễn Đóng băng, Choáng và Mộng du' },
};
// Số cân bằng. nguoi: chỗ khác đi khi đấu đội bạn bè
const SO = {
  chung: { noMo: 2, noMax: 4, noGia: 4, tangMax: 2, can: .5, xa: .44, che: .75, voi: .7, khac: .65, chimang: .08, chimangX: 1.5, khienMax: .5, nhon: .5, nhonKiet: .5, mau: .95, kietVong: 10, kiet: .06, vongMax: 30 },
  nguoi: {},
};
// Đường sức mạnh: chỉ số nền theo độ hiếm (-1 là Cơ bản), nhân cho cả máu lẫn sức đánh. Mỗi sao thêm SAO6
const NEN6 = { '-1': 1, 0: 1.04, 1: 1.08, 2: 1.13, 3: 1.19, 4: 1.26 }, SAO6 = .03, SAOMAX = 5, BAC6 = .08, BACMAX = 2; // đủ 5 sao thì lên bậc + rồi ++, mỗi bậc thêm BAC6
const bac6 = k => CUS[k] ? CUS[k].r : KN[k].r ?? -1, sao6 = d => 1 + SAO6 * Math.max(0, Math.min(SAOMAX, d?.sa || 0)), cong6 = d => 1 + BAC6 * Math.max(0, Math.min(BACMAX, d?.bc || 0)), he6 = d => NEN6[bac6(d.k)] * sao6(d) * cong6(d);
const KN = {
  // ---------- 8 rồng cơ bản: nội tại lấy từ đặc tính hệ
  lua: { vai: 'phapsu', cs: 1.02, thuong: ['Phun lửa', 'xa'], chieu: ['Biển lửa', 'tat', [['st', .52], ['tt', 'chay', .5]]], noitai: { khi: 'danh', lam: [['nhan', 1.12]] } },
  bang: { vai: 'khongche', cs: 1.037, thuong: ['Mưa băng', 'xa'], chieu: ['Kỷ băng hà', 'sau', [['st', .82], ['tt', 'bang', .35]]], noitai: { khi: 'gaytt', tt: 'bang', lam: [['tile', 1.6]] } },
  cay: { vai: 'hotro', cs: .997, thuong: ['Bão lá', 'xa'], chieu: ['Rừng nuốt', 'truoc', [['st', .82], ['hoi', .12, 'doi']]], noitai: { khi: 'cuoivong', lam: [['hoi', .05, 'minh']] } },
  dat: { vai: 'dodon', cs: 1.025, thuong: ['Đá lăn', 'can'], chieu: ['Nứt đất', 'truoc', [['st', .4], ['khieu', 2], ['khien', .1, 'minh']]], noitai: { khi: 'chiu', lam: [['nhan', .9]] } },
  sam: { vai: 'satthu', cs: 1.142, thuong: ['Sét đánh', 'can'], chieu: ['Lôi phạt', 'yeu', [['st', 2.4]]], noitai: { khi: 'toc', vong: 2 } },
  nuoc: { vai: 'phapsu', cs: 1.042, thuong: ['Sóng dữ', 'xa'], chieu: ['Đại hồng thủy', 'tat', [['st', .52], ['tt', 'cham', .5]]], noitai: { khi: 'chiu', mien: 'bang', lam: [['nhan', .9]] } },
  quang: { vai: 'hotro', cs: .96, thuong: ['Tia sáng', 'xa'], chieu: ['Phán quyết', 'don', [['st', 1.1], ['hoi', .09, 'doi']]], noitai: { khi: 'guc', lam: [['khien', .18, 'doi']] } },
  am: { vai: 'satthu', cs: 1.139, thuong: ['Vuốt bóng tối', 'can'], chieu: ['Màn đêm', 'don', [['st', 1.5, { hut: .5 }]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['hut', .15]] } },
  // ---------- 28 rồng lai
  'cay-lua': { r: 0, vai: 'hotro', cs: 1.039, thuong: ['Cánh sen lửa', 'xa'], chieu: ['Sen nở trong lửa', 'doi', [['hoi', .19], ['tay', 1]]], noitai: { khi: 'chayhoi', x: .05 } },
  'lua-bang': { r: 0, vai: 'khongche', cs: .915, thuong: ['Khói ráng', 'xa'], chieu: ['Màn khói chiều', 'tat', [['st', .34], ['tt', 'loa', .75]]], noitai: { khi: 'nedoi', tile: .12, vong: 2 } },
  'dat-lua': { r: 0, vai: 'dodon', cs: .99, thuong: ['Đá nung', 'can'], chieu: ['Vỏ dung nham', 'minh', [['khieu', 2], ['khien', .24]]], noitai: { khi: 'bitrung', neu: 'canchien', tile: .5, lam: [['tt', 'chay', 1]] } },
  'nuoc-lua': { r: 0, vai: 'hotro', cs: .893, thuong: ['Hơi nước nóng', 'xa'], chieu: ['Suối nóng', 'dong2', [['hoi', .2], ['tay', 1]]], noitai: { khi: 'cuoivong', lam: [['hoi', .025, 'doi']] } },
  'nuoc-bang': { r: 0, vai: 'phapsu', cs: 1.093, thuong: ['Sóng băng', 'xa'], chieu: ['Thủy triều đông cứng', 'truoc', [['st', 1.25], ['tt', 'bang', .28]]], noitai: { khi: 'trung', neu: 'thuong', can: 'cham', tile: .25, lam: [['tt', 'bang', 1]] } },
  'dat-cay': { r: 0, vai: 'dodon', cs: 1.028, thuong: ['Rễ quật', 'can'], chieu: ['Rễ nghìn năm', 'minh', [['khieu', 2], ['hoi', .22]]], noitai: { khi: 'chiu', neu: 'nuamau', lam: [['nhan', .75]] } },
  'cay-sam': { r: 0, vai: 'hotro', cs: 1.152, thuong: ['Đốm sáng', 'xa'], chieu: ['Đom đóm dẫn đường', 'no3', [['no', 1], ['hoi', .17]]], noitai: { khi: 'tangno', lam: [['tang', .3, 1]] } },
  'cay-nuoc': { r: 0, vai: 'hotro', cs: 1.064, thuong: ['Lá sen', 'xa'], chieu: ['Trôi theo dòng', 'chuyen', [['no', 2], ['hoi', .44]]], noitai: { khi: 'danh', neu: 'dondau', lam: [['nhan', 1.4]] } },
  'quang-cay': { r: 0, vai: 'hotro', cs: .964, thuong: ['Phấn hoa vàng', 'xa'], chieu: ['Kim ngân hoa', 'dong1', [['hoi', .38]]], noitai: { khi: 'dongdoiguc', lam: [['hoi', .1, 'doi']] } },
  'am-cay': { r: 0, vai: 'phapsu', cs: 1.015, thuong: ['Gai độc', 'xa'], chieu: ['Vườn độc', 'tat', [['st', .32], ['tt', 'doc', 1, 2]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['tt', 'doc', 1]] } },
  'dat-nuoc': { r: 0, vai: 'dodon', cs: 1.009, thuong: ['Càng san hô', 'can'], chieu: ['Rạn san hô', 'minh', [['khieu', 2], ['khien', .21]]], noitai: { khi: 'bitrung', neu: 'canchien', lam: [['phan', .25]] } },
  'sam-nuoc': { r: 0, vai: 'khongche', cs: .877, thuong: ['Roi mưa', 'xa'], chieu: ['Vòi rồng', 'cot', [['st', .9], ['tt', 'cham', 1], ['day']]], noitai: { khi: 'motran', lam: [['ttdich', 'cham', 1, 'truoc']] } },
  'quang-lua': { r: 1, vai: 'dausi', cs: .992, thuong: ['Vuốt nắng', 'can'], chieu: ['Chính ngọ', 'cot', [['st', 1.2]]], noitai: { khi: 'danh', lam: [['tich', .05, .25]] } },
  'lua-am': { r: 1, vai: 'phapsu', cs: 1.034, thuong: ['Lửa đen', 'xa'], chieu: ['Lửa nuốt hồn', 'sau', [['st', .64], ['tt', 'chay', 1]]], noitai: { khi: 'gaytt', tt: 'chay', lam: [['manh', 1.6]] } },
  'bang-cay': { r: 1, vai: 'hotro', cs: .986, thuong: ['Cánh hoa băng', 'xa'], chieu: ['Soi bóng nước', 'dong2', [['khien', .4], ['tay', 1]]], noitai: { khi: 'doitt', tile: .4 } },
  'bang-dat': { r: 1, vai: 'dodon', cs: .987, thuong: ['Gai pha lê', 'can'], chieu: ['Lâu đài pha lê', 'doi', [['khien', .16]]], noitai: { khi: 'bitrung', moivong: 1, lam: [['khien', .05, 'minh']] } },
  'sam-bang': { r: 1, vai: 'khongche', cs: 1.042, thuong: ['Gió tuyết', 'xa'], chieu: ['Mắt bão tuyết', 'truoc', [['st', 1.15], ['tt', 'cham', .8]]], noitai: { khi: 'danh', can: 'cham', lam: [['nhan', 1.25]] } },
  'am-bang': { r: 1, vai: 'khongche', cs: 1.018, thuong: ['Hơi lạnh hồn', 'xa'], chieu: ['Hơi thở hồn băng', 'don', [['st', 1.5], ['tt', 'phong', 1]]], noitai: { khi: 'guc', lam: [['ttke', 'bang', 1]] } },
  'dat-sam': { r: 1, vai: 'dausi', cs: .909, thuong: ['Dậm đất', 'can'], chieu: ['Động đất', 'tat', [['st', .42], ['tt', 'vogiap', .4]]], noitai: { khi: 'trung', neu: 'thuong', lam: [['lan', .25]] } },
  'dat-am': { r: 1, vai: 'satthu', cs: .929, thuong: ['Dao đá đen', 'can'], chieu: ['Mũi dao núi lửa', 'sauyeu', [['st', 1.4]]], noitai: { khi: 'chimang', tile: .2, x: 2 } },
  'am-sam': { r: 1, vai: 'satthu', cs: 1.11, thuong: ['Vuốt sét đen', 'can'], chieu: ['Sét đen', 'don', [['st', 1.6], ['cuop', 1]]], noitai: { khi: 'trung', neu: 'thuong', tile: .2, lam: [['cuop', 1]] } },
  'nuoc-quang': { r: 1, vai: 'hotro', cs: .972, thuong: ['Bọt ngọc', 'xa'], chieu: ['Vỏ trai thần', 'dong2', [['khien', .32]]], noitai: { khi: 'cuoivong', moi: 3, lam: [['khien', .18, 'minh']] } },
  'lua-sam': { r: 2, vai: 'phapsu', cs: 1.002, thuong: ['Cầu lửa sét', 'xa'], chieu: ['Mưa thiên thạch', 'ngau', [['st', .4]], 5], noitai: { khi: 'sauchieu', lam: [['ban', .6]] } },
  'sam-quang': { r: 2, vai: 'phapsu', cs: .992, thuong: ['Dùi trống sét', 'xa'], chieu: ['Bảy hồi trống', 'ngau', [['st', .34]], 7], noitai: { khi: 'cuoivong', moi: 3, lam: [['ban', .6]] } },
  'bang-quang': { r: 2, vai: 'hotro', cs: .986, thuong: ['Tia cực quang', 'xa'], chieu: ['Dải cực quang', 'doi', [['tang', .3, 2], ['hoi', .13]]], noitai: { khi: 'cauvong', danh: 1.15, chiu: .85, hoi: .06 } },
  'dat-quang': { r: 2, vai: 'dodon', cs: 1.089, thuong: ['Vuốt vàng', 'can'], chieu: ['Khiên vàng ròng', 'cotta', [['khien', .32], ['khieu', 1]]], noitai: { khi: 'chiu', lam: [['tran', .3]] } },
  'am-nuoc': { r: 2, vai: 'khongche', cs: 1.002, thuong: ['Quất xúc tu', 'xa'], chieu: ['Xúc tu vực thẳm', 'sau', [['st', .62], ['rut', 1]]], noitai: { khi: 'rutno', lam: [['hoi', .06, 'minh']] } },
  'am-quang': { r: 2, vai: 'khongche', cs: .999, thuong: ['Tia nhật thực', 'xa'], chieu: ['Nhật thực toàn phần', 'tat', [['st', .5], ['tt', 'cam', .4]]], noitai: { khi: 'mauxuong', moc: .3, toida: 1, lam: [['ne', 1]] } },
  // ---------- 18 rồng đặc biệt, độ hiếm nằm ở CUS
  truclam: { vai: 'dodon', cs: .979, thuong: ['Húc tre', 'can'], chieu: ['Lăn tre', 'don', [['st', .76], ['khieu', 2], ['hoi', .14, 'minh']]], noitai: { khi: 'chiu', neu: 'thuong', lam: [['nhan', .75]] } },
  keobong: { vai: 'hotro', cs: 1.043, thuong: ['Ném kẹo', 'xa'], chieu: ['Mưa kẹo', 'doi', [['hoi', .2], ['tay', 1]]], noitai: { khi: 'guc', lam: [['hoi', .12, 'doi']] } },
  dieugiay: { vai: 'satthu', cs: .958, thuong: ['Chao cánh', 'can'], chieu: ['Lượn gió', 'ngausau', [['st', .96]], 2], noitai: { khi: 'motran', lam: [['ne', 1]] } },
  vuanh: { vai: 'dausi', cs: 1, thuong: ['Quạt hoa', 'can'], chieu: ['Vũ điệu hoa đào', 'ngau', [['st', .5]], 4], noitai: { khi: 'danh', lam: [['chuoi', .1, .3]] } },
  hainguyet: { vai: 'khongche', cs: 1.151, thuong: ['Sóng trăng', 'xa'], chieu: ['Trăng đáy biển', 'truoc', [['st', 1.1], ['tt', 'loa', .8]]], noitai: { khi: 'bitrung', tile: .25, lam: [['tt', 'loa', 1]] } },
  xuyenson: { vai: 'dausi', cs: .891, thuong: ['Vuốt đào', 'can'], chieu: ['Cuộn mình', 'cot', [['st', .92, { xuyen: 1 }]]], noitai: { khi: 'danh', neu: 'donthu3', lam: [['nhan', 1.35]] } },
  cuuvi: { vai: 'khongche', cs: 1.011, thuong: ['Lửa hồ ly', 'xa'], chieu: ['Chín đuôi mê hoặc', 'don', [['st', 1.5], ['tt', 'cam', 1], ['cuop', 1]]], noitai: { khi: 'bitrung', neu: 'chieu', toida: 1, lam: [['no', 1, 'minh']] } },
  sonquan: { vai: 'dausi', cs: .967, thuong: ['Vuốt hổ', 'can'], chieu: ['Uy chúa sơn lâm', 'don', [['st', 1.05], ['tang', .12, 2, 'doi']]], noitai: { khi: 'cungcot', x: 1.12 } },
  kiemhao: { vai: 'dausi', cs: .968, thuong: ['Chém nhanh', 'can'], chieu: ['Nhất kiếm', 'don', [['st', 1.65]]], noitai: { khi: 'mauxuong', moc: .4, toida: 1, lam: [['no', 2, 'minh'], ['nong', .2]] } },
  luuly: { vai: 'dodon', cs: .969, thuong: ['Mảnh kính', 'xa'], chieu: ['Vạn hoa kính', 'doi', [['khien', .15], ['tay', 1]]], noitai: { khi: 'bitrung', neu: 'chieu', lam: [['phan', .2]] } },
  vamong: { vai: 'hotro', cs: .974, thuong: ['Gối bông', 'xa'], chieu: ['Nuốt ác mộng', 'doi', [['tay', 9], ['hoi', .27]]], noitai: { khi: 'cuoivong', lam: [['nuot', .08]] } },
  hoaphung: { vai: 'phapsu', cs: 1.097, thuong: ['Lông vũ lửa', 'xa'], chieu: ['Lửa tái sinh', 'sau', [['hoisinh', .3], ['st', 1.05], ['tt', 'chay', 1]]], noitai: { khi: 'songlai', x: .2, toida: 1 } },
  lachong: { vai: 'hotro', cs: .982, thuong: ['Giáo đồng', 'can'], chieu: ['Nhịp trống đồng', 'doi', [['khien', .13], ['noit', 1, 2]]], noitai: { khi: 'motran', lam: [['khien', .09, 'doi']] } },
  tinhha: { vai: 'phapsu', cs: .928, thuong: ['Bụi sao', 'xa'], chieu: ['Thiên hà sụp đổ', 'tat', [['st', .48], ['rutnhieu', 1, 2]]], noitai: { khi: 'motran', lam: [['no', 1, 'minh']] } },
  matvuong: { vai: 'dodon', cs: .997, thuong: ['Đấm mật', 'can'], chieu: ['Bể mật', 'minh', [['khieu', 2], ['khien', .17], ['hoi', .06]]], noitai: { khi: 'bitrung', lam: [['tt', 'cham', 1]] } },
  ngocdao: { vai: 'satthu', cs: .929, thuong: ['Đao ngọc', 'can'], chieu: ['Nguyệt trảm', 'yeu', [['st', 1.45]]], noitai: { khi: 'chimang', neu: 'dondau', tile: 1 } },
  mongdiep: { vai: 'khongche', cs: .939, thuong: ['Phấn cánh', 'xa'], chieu: ['Phấn mộng', 'ngau', [['st', .58], ['tt', 'mong', 1]], 2], noitai: { khi: 'trung', neu: 'thuong', tile: .1, lam: [['tt', 'mong', 1]] } },
  thientuc: { vai: 'dausi', cs: 1.029, thuong: ['Ba nhát cào', 'can', 3], chieu: ['Nghìn chân xé gió', 'cot', [['st', 1.4, { xuyen: 1 }]]], noitai: { khi: 'danh', neu: 'thuong', lam: [['nhan', 1.12], ['xuyen']] } },
  thangvan: { vai: 'hotro', cs: .953, thuong: ['Dội ruộng', 'xa'], chieu: ['Mùa nước đổ', 'doi', [['hoi', .13], ['khien', .1, 'truoc']]], noitai: { khi: 'cuoivong', lam: [['hoi', .02, 'doi']] } },
  macvu: { vai: 'khongche', cs: .943, thuong: ['Vệt mực', 'xa'], chieu: ['Vạn lý mặc sơn', 'sau', [['st', .8], ['tt', 'loa', .8]]], noitai: { khi: 'trung', neu: 'thuong', can: 'loa', lam: [['hoi', .1, 'minh']] } },
  lucduc: { vai: 'phapsu', cs: .972, thuong: ['Lông kiếm', 'xa'], chieu: ['Sáu cánh phán xét', 'ngau', [['st', .42]], 6], noitai: { khi: 'khep', x: .2, toida: 1 } },
  lanvu: { vai: 'dausi', cs: .985, thuong: ['Vó sấm', 'can'], chieu: ['Cưỡi bão xung trận', 'truoc', [['st', .95], ['tt', 'choang', .25]]], noitai: { khi: 'xungtran' } },
  luongnghi: { vai: 'phapsu', cs: .979, thuong: ['Hai hơi thở', 'xa'], chieu: ['Lửa băng hợp nhất', 'tat', [['st', .44], ['tt', 'chay', .4], ['tt', 'cham', .4]]], noitai: { khi: 'luanphien' } },
  cosuong: { r: 2, vai: 'dodon', cs: .997, thuong: ['Húc ngà', 'can'], chieu: ['Dậm nứt băng nguyên', 'truoc', [['st', .5], ['tt', 'cham', .8], ['khieu', 2]]], noitai: { khi: 'longday', sau: 2, x: .5 } },
  luusa: { r: 2, vai: 'satthu', cs: .963, thuong: ['Ngòi đuôi', 'can'], chieu: ['Ngòi lửa sa mạc', 'sauyeu', [['st', 1.2], ['tt', 'chay', 1]]], noitai: { khi: 'ngoilua' } },
};
// Thức tỉnh: rồng cấp 20 chọn một trong hai nhánh. chieu, noitai: thay cho bản thường. g: lời giải thích phần đổi
const THUC = {
  tinhha: { a: { t: 'Thiên Thể', chieu: ['Thiên hà sụp đổ', 'tat', [['st', .44, { moino: .08 }]]], g: 'Chiêu không rút Nộ nữa. Đối thủ càng nhiều Nộ càng đau: mỗi Nộ thêm 8% sát thương' }, b: { t: 'Hộ Vệ', chieu: ['Thiên hà che chở', 'tat', [['st', .36], ['rutkhien', 1, 2, .03]]], g: 'Mỗi Nộ rút được biến thành khiên 3% cho cả đội' } },
  kiemhao: { a: { t: 'Cuồng Kiếm', g: 'Hạ gục một đối thủ thì nhận ngay 1 Nộ' }, b: { t: 'Thủ Kiếm', g: 'Đồng đội cùng cột bị đánh thì chém trả kẻ đó, mỗi vòng một lần' } },
  'dat-cay': { a: { t: 'Rễ Trói', noitai: { khi: 'bitrung', lam: [['tt', 'cham', 1]] }, g: 'Ai đánh trúng nó đều bị Chậm' }, b: { t: 'Tán Che', g: 'Gánh thay đồng đội 10% sát thương' } },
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
};
const kn6 = (k, th) => { const x = th && THUC[k]?.[th]; return x ? { ...KN[k], ...(x.chieu ? { chieu: x.chieu } : {}), ...(x.noitai ? { noitai: x.noitai } : {}) } : KN[k]; };
// Mô tả bằng lời, viết từ chính dữ liệu nên luôn khớp với số đang dùng
const so6 = x => String(Math.round(x * 100) / 100).replace('.', ','), pt6 = x => so6(x * 100) + '%';
const NHAM = { don: 'một mục tiêu', tat: 'tất cả', truoc: 'hàng trước', sau: 'hàng sau', cot: 'một cột', yeu: 'con ít máu nhất', sauyeu: 'con yếu nhất ở hàng sau', ngau: 'ngẫu nhiên', ngausau: 'hàng sau', minh: 'mình', doi: 'cả đội', dong1: 'một đồng đội', dong2: '2 đồng đội yếu nhất', cotta: 'nó và con cùng cột', no3: '3 đồng đội ít Nộ nhất', chuyen: 'một đồng đội' };
const DICH6 = new Set(['don', 'tat', 'truoc', 'sau', 'cot', 'yeu', 'sauyeu', 'ngau', 'ngausau']);
const taChieu = (k, th) => {
  const [, nh, lam, n] = kn6(k, th).chieu, d = DICH6.has(nh), ai = w => w ? NHAM[w] : d ? 'mình' : NHAM[nh];
  return lam.map(([v, a, b, c]) => ({
    st: () => n ? `${n} đòn ${pt6(a)} sức đánh vào ${nh === 'ngausau' ? 'hàng sau' : 'địch ngẫu nhiên'}${b?.xuyen ? ', xuyên khiên' : ''}` : `${pt6(a)} sức đánh lên ${NHAM[nh]}${b?.xuyen ? ', xuyên khiên' : ''}${b?.moino ? `, thêm ${pt6(b.moino)} cho mỗi Nộ của đối thủ` : ''}${b?.hut ? `, hồi máu bằng ${pt6(b.hut)} sát thương` : ''}`,
    tt: () => `${b < 1 ? pt6(b) + ' ' : ''}gây ${c > 1 ? c + ' lớp ' : ''}${TT[a].t}`, hoi: () => `hồi ${pt6(a)} máu cho ${ai(b)}`, khien: () => `khiên ${pt6(a)} cho ${ai(b)}`, tay: () => a > 5 ? 'xóa mọi trạng thái xấu' : `thanh tẩy ${a}`,
    khieu: () => `Khiêu khích ${a} vòng`, tang: () => `${ai(c)} tăng ${pt6(a)} sức đánh trong ${b} lượt`, no: () => `tặng ${a} Nộ cho ${ai(b)}`, noit: () => `tặng ${a} Nộ cho ${b} đồng đội ít Nộ nhất`, cuop: () => `cướp ${a} Nộ`, rut: () => `rút ${a} Nộ mỗi con`, rutkhien: () => `rút ${a} Nộ của ${b} con nhiều Nộ nhất, mỗi Nộ thành khiên ${pt6(c)} cho cả đội`, rutnhieu: () => `rút ${a} Nộ của ${b} con nhiều Nộ nhất`,
    day: () => 'đẩy xuống cuối vòng', hoisinh: () => `hồi sinh 1 đồng đội với ${pt6(a)} máu, một lần mỗi trận. Nếu không có ai để hồi sinh thì`,
  })[v]()).join(', ').replace('thì, ', 'thì ').replace(/^./, x => x.toUpperCase());
};
const taNoiTai = (k, th) => {
  if (th && THUC[k]?.[th].noitai) return THUC[k][th].g;
  const p = KN[k].noitai, L = p.lam || [], x = (i = 0, j = 1) => L[i]?.[j];
  const T = {
    lua: () => `Gây thêm ${pt6(x() - 1)} sát thương`, bang: () => `Tỉ lệ Đóng băng của nó tăng ${so6(x())} lần`, cay: () => `Hồi ${pt6(x())} máu cuối mỗi vòng`, dat: () => `Nhận ít hơn ${pt6(1 - x())} sát thương`, sam: () => `Đi đầu tiên trong ${p.vong} vòng đầu`, nuoc: () => `Miễn Đóng băng, nhận ít hơn ${pt6(1 - x())} sát thương`, quang: () => `Khi gục, tặng cả đội khiên ${pt6(x())}`, am: () => `Đánh thường hồi máu bằng ${pt6(x())} sát thương`,
    'cay-lua': () => `Bị Cháy thì hồi ${pt6(p.x)} máu thay vì mất máu`, 'lua-bang': () => `${p.vong} vòng đầu, cả đội né ${pt6(p.tile)} đòn đánh`, 'dat-lua': () => `Ai đánh cận chiến nó có ${pt6(p.tile)} bị Cháy`, 'nuoc-lua': () => `Cuối vòng hồi ${pt6(x())} máu cả đội`, luusa: () => 'Đánh trúng đối thủ đang Cháy thì chắc chắn chí mạng', cosuong: () => `Lông dày: mỗi vòng, từ đòn thứ ${p.sau + 1} trở đi chỉ chịu ${pt6(p.x)} sát thương`, luongnghi: () => 'Hai anh em thay phiên: vòng lẻ đánh thường gây Cháy, vòng chẵn đánh thường gây Chậm', lanvu: () => 'Hạ gục một đối thủ thì được đi thêm một lượt ở cuối vòng, mỗi vòng một lần', lucduc: () => `Lần đầu sắp gục thì khép cánh: còn 1 máu và được khiên ${pt6(p.x)}`, macvu: () => `Đánh thường trúng con đang Lóa thì hồi ${pt6(x())} máu`, thangvan: () => `Cuối vòng hồi ${pt6(x())} máu cả đội`, 'nuoc-bang': () => `Đánh thường trúng con đang Chậm có ${pt6(p.tile)} Đóng băng`, 'dat-cay': () => `Dưới nửa máu, nhận ít hơn ${pt6(1 - x())} sát thương`, 'cay-sam': () => `Đồng đội được nó tặng Nộ đánh đau thêm ${pt6(x())} ở lượt kế tiếp`, 'cay-nuoc': () => `Đòn đầu tiên của trận mạnh thêm ${pt6(x() - 1)}`, 'quang-cay': () => `Mỗi khi đồng đội gục, cả đội hồi ${pt6(x())} máu`, 'am-cay': () => 'Đánh thường thêm 1 lớp Độc', 'dat-nuoc': () => `Phản ${pt6(x())} sát thương cận chiến`, 'sam-nuoc': () => 'Mở trận, hàng trước của địch bị Chậm',
    'quang-lua': () => `Mỗi vòng mạnh thêm ${pt6(x())}, tối đa ${pt6(x(0, 2))}`, 'lua-am': () => `Vết Cháy nó gây ra đau gấp ${so6(x())}`, 'bang-cay': () => `${pt6(p.tile)} dội trạng thái xấu về kẻ gây ra`, 'bang-dat': () => `Lần đầu bị đánh mỗi vòng, nhận khiên ${pt6(x())}`, 'sam-bang': () => `Đánh con đang Chậm đau thêm ${pt6(x() - 1)}`, 'am-bang': () => 'Khi gục, đóng băng kẻ hạ nó', 'dat-sam': () => `Đánh thường lan ${pt6(x())} sang con đứng phía sau`, 'dat-am': () => `${pt6(p.tile)} chí mạng, chí mạng gây ${so6(p.x)} lần sát thương`, 'am-sam': () => `Đánh thường có ${pt6(p.tile)} cướp 1 Nộ`, 'nuoc-quang': () => `Cứ ${p.moi} vòng nhận khiên ${pt6(x())}`,
    'lua-sam': () => `Lượt sau khi dùng Chiêu, rơi thêm một viên ${so6(x())}`, 'sam-quang': () => `Cứ ${p.moi} vòng, trống tự gõ một tia sét ${so6(x())}`, 'bang-quang': () => `Mỗi vòng đổi màu: tăng ${pt6(p.danh - 1)} sức đánh, giảm ${pt6(1 - p.chiu)} sát thương nhận hoặc hồi ${pt6(p.hoi)} máu`, 'dat-quang': () => `Không đòn nào lấy quá ${pt6(x())} máu của nó`, 'am-nuoc': () => `Mỗi Nộ rút được hồi ${pt6(x())} máu`, 'am-quang': () => `Lần đầu dưới ${pt6(p.moc)} máu, né chắc chắn đòn kế tiếp`,
    truclam: () => `Nhận ít hơn ${pt6(1 - x())} từ đánh thường`, keobong: () => `Khi gục, hồi ${pt6(x())} máu cả đội`, dieugiay: () => 'Né đòn đầu tiên của trận', vuanh: () => `Đòn trúng liên tiếp mạnh thêm ${pt6(x())}, tối đa ${pt6(x(0, 2))}`, hainguyet: () => `Ai đánh trúng nó có ${pt6(p.tile)} bị Lóa`, xuyenson: () => `Cứ đòn thứ ba mạnh gấp ${so6(x())}`, cuuvi: () => 'Lần đầu trúng Chiêu của địch, nhận 1 Nộ', sonquan: () => `Con cùng cột tăng ${pt6(p.x - 1)} sức đánh`, kiemhao: () => `Lần đầu dưới ${pt6(p.moc)} máu, nhận ${x()} Nộ và đánh đau thêm ${pt6(x(1))}`, luuly: () => `Phản ${pt6(x())} sát thương của Chiêu`, vamong: () => `Cuối vòng nuốt một trạng thái xấu của mình, hồi ${pt6(x())} máu`, hoaphung: () => `Sống lại một lần với ${pt6(p.x)} máu`, lachong: () => `Mở trận, cả đội có khiên ${pt6(x())}`, tinhha: () => `Vào trận với thêm ${x()} Nộ`, matvuong: () => 'Ai đánh trúng nó bị Chậm', ngocdao: () => 'Đòn đầu tiên của trận chắc chắn chí mạng', mongdiep: () => `Đánh thường có ${pt6(p.tile)} gây Mộng du`, thientuc: () => `Đánh thường mạnh thêm ${pt6(x() - 1)} và xuyên khiên`,
  };
  return T[k]();
};
