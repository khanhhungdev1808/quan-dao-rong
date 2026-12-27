// ============================================================================
// CÂN BẰNG: mọi con số về sức mạnh nằm trong tệp này. Sửa xong chạy: node cong-cu/gia-lap.js
// Giải thích thiết kế: docs/power-system.md. Bảng kết quả giả lập: docs/ket-qua-can-bang.md
// ============================================================================
const CB = {
  // ---------- Đường sức mạnh. Lực chiến = nền độ hiếm × sao × bậc × thức tỉnh × tinh thông, nhân cho cả máu lẫn sức đánh
  // -1 Cơ bản, 0 Thường, 1 Hiếm, 2 Sử thi, 3 Huyền thoại, 4 Thần thoại
  // Tuyến tính: Cơ bản là 1, mỗi bậc hiếm hơn thêm đúng một `buoc`. Muốn khoảng cách giữa các độ hiếm lớn hay nhỏ thì chỉ sửa buoc
  doHiem: { goc: 1, buoc: .05 },
  // Mỗi sao thêm `them`. gia[i] = [vàng, Tinh thể Sương] để lên sao thứ i + 1; một rồng trùng giống thay cho toàn bộ tinh thể
  sao: { toiDa: 5, them: .03, gia: [[500, 1], [1000, 2], [2000, 3], [3500, 4], [5000, 5]] },
  // Đủ sao và đủ cấp thì lên + rồi ++. trungThay: mỗi rồng trùng giống thay được mấy tinh thể
  bac: { toiDa: 2, them: .08, gia: [[10000, 8], [25000, 14]], trungThay: 2 },
  // tuBac: từ độ hiếm này mới thức tỉnh được (3 là Huyền thoại). Rồng thấp hơn đã thức tỉnh từ trước thì giữ nguyên. tanChe: phần sát thương Cổ Thụ nhánh Tán Che gánh thay đồng đội
  // Kinh tế. Vàng thừa đổi được Tinh thể, mỗi ngày chỉ vài viên và viên sau đắt hơn viên trước
  // tranDau: số trận thắng đầu ngày được thưởng thêm, mỗi trận bằng chừng này phút vàng của cả đàn (ít nhất `it`), đủ số trận thì thêm tinh thể
  // tuan: [điểm, quà]. Mỗi nhiệm vụ ngày xong được 1 điểm, mở rương cuối ngày thêm 1
  kinhTe: { choSuong: [4000, 12000], tranDau: { so: 5, phut: 12, it: 150, tc: 1 }, tuan: [[8, { gold: 3000, tc: 1 }], [18, { gem: 5, tc: 2 }], [30, { gem: 10, tc: 4 }]] },
  // Sự kiện. thang: vật phẩm mỗi trận thắng, tranNgay: tối đa mỗi ngày từ đánh trận, nhiemVu: mỗi nhiệm vụ ngày, mo: gom đủ chừng này thì được mở một túi
  // tran: ba mức đấu mỗi ngày của sự kiện lớn [tên, cấp, sức, vật phẩm]
  suKien: { thang: 4, tranNgay: 60, nhiemVu: 5, mo: 25, soRongHe: 3, tran: [['Vui', 10, .98, 15], ['Rộn ràng', 20, 1.25, 25], ['Tưng bừng', 20, 1.5, 40]],
    mocMua: [[30, { gold: 3000 }], [80, { tc: 2 }], [150, { gem: 6 }], [260, { deco: 1 }], [420, { tc: 4 }], [600, { gold: 15000, gem: 12 }], [850, { trung: 1 }]],
    mocHe: [[20, { gold: 2000 }], [50, { tc: 1 }], [90, { gem: 4 }], [150, { tc: 2 }], [220, { trung: 1 }]],
    tui: [[34, 'gold'], [26, 'fruit'], [22, 'gem'], [14, 'tc'], [4, 'nhieu']] },
  // Giải đấu bạn bè: van là số ván mỗi cặp, it là số đội tối thiểu (thiếu thì mời đội khách), qua theo hạng
  giaiDau: { van: 5, it: 4, toiDa: 12, qua: [{ tc: 4, gem: 8 }, { tc: 3, gem: 5 }, { tc: 2, gem: 3 }, { tc: 1, gem: 2 }] },
  // Thức tỉnh: them là máu và sức đánh cộng thêm; rieng: [nhánh a, nhánh b] cho con cần số khác, do `gia-lap.js canthuc` chỉnh
  thucTinh: { tuBac: 3, tanChe: .05, them: .05, rieng: { tinhha: [0.1, 0.07], thientuc: [0.06, 0.08], kiemhao: [0.06, 0.06], 'dat-cay': [0.11, 0.01], lachong: [0.25, 0.07], hoaphung: [0.01, 0.02], cuuvi: [0.03, 0.08], thangvan: [0.19, 0.07], macvu: [0.06, 0.11], lucduc: [0.08, 0.06], lanvu: [0.07, 0.09], luongnghi: [0.06, 0.09], cosuong: [0.07, 0.08], luusa: [0.06, 0.07], nguyetgiai: [0.07, 0.01], thienco: [0.05, 0.08], thietgiap: [0.09, 0.08], loivuong: [0.05, 0.05], toanh: [0.055, 0.06], huyenthuat: [0.105, 0.13] },  vang: 5000, tinhThe: 5 },
  // Mỗi cấp rồng: máu và sức đánh tăng bao nhiêu so với cấp 1
  cap: { mau: .09, danh: .07 },
  lucChien: { goc: 1600, moiCapTT: .02 },
  // Vàng nhận lại khi thả hoặc hợp nhất một rồng
  tha: { goc: 60, moiCap: 25 },

  // ---------- Tinh thông kỹ năng. Chiêu và nội tại mỗi bên toiDa cấp, mỗi cấp mạnh thêm moiCap; tới các cấp trong `moc` thì mở hiệu ứng
  // rieng: [mỗi cấp Chiêu, mỗi cấp nội tại] con đó được thêm bao nhiêu máu và sức đánh. Có con lên cấp kỹ năng chỉ mạnh thêm một chút, số này bù cho đều.
  // Do `node cong-cu/gia-lap.js cantt` tự chỉnh, không bao giờ âm nên học thêm không làm rồng yếu đi
  // Điểm: từ cấp tuCap, cứ capMoiDiem cấp được 1 điểm, tối đa diemToiDa; mỗi bậc thêm diemMoiBac
  tinhThong: { moiCap: .08, toiDa: 5, moc: [3, 5], tuCap: 8, capMoiDiem: 2, diemToiDa: 7, diemMoiBac: 1, gia: [200, 400, 800, 1200, 2000], hocLai: 1000,
    rieng: {
      lua: [0.009, 0.005], bang: [0.011, 0.027], dat: [0.028, 0.001], sam: [0.011, 0.024], nuoc: [0.002, 0.014], 'cay-lua': [0.002, 0.008],
      'dat-lua': [0.011, 0.003], 'lua-sam': [0, 0.009], 'nuoc-lua': [0.004, 0.023], 'quang-lua': [0.001, 0.008], 'lua-am': [0.012, 0.009], 'bang-cay': [0.029, 0.012],
      'bang-dat': [0.019, 0.016], 'sam-bang': [0.007, 0.011], 'nuoc-bang': [0.011, 0.009], 'bang-quang': [0.013, 0.018], 'am-bang': [0.019, 0.017], 'dat-cay': [0.023, 0.026],
      'cay-sam': [0, 0.006], 'cay-nuoc': [0.012, 0], 'quang-cay': [0.015, 0], 'am-cay': [0.017, 0.034], 'dat-sam': [0.019, 0.018], 'dat-nuoc': [0.021, 0],
      'dat-quang': [0.004, 0.045], 'dat-am': [0.003, 0.022], 'sam-quang': [0.002, 0.007], 'am-sam': [0.001, 0.014], 'nuoc-quang': [0.02, 0.045], 'am-nuoc': [0.001, 0.002],
      'am-quang': [0.003, 0.022], truclam: [0.02, 0.006], keobong: [0.003, 0], dieugiay: [0.021, 0], vuanh: [0.019, 0], hainguyet: [0.023, 0.023],
      xuyenson: [0.023, 0.006], cuuvi: [0.013, 0.015], sonquan: [0.028, 0.003], kiemhao: [0.024, 0], luuly: [0.011, 0.002], vamong: [0.008, 0.002],
      hoaphung: [0.027, 0], matvuong: [0.009, 0.006], ngocdao: [0.032, 0.038], mongdiep: [0.02, 0.004], thientuc: [0.013, 0.001], thangvan: [0.02, 0],
      macvu: [0.014, 0.033], lucduc: [0.001, 0.019], lanvu: [0.022, 0.013], luongnghi: [0.016, 0.018], cosuong: [0.024, 0.006], luusa: [0.041, 0.033], nguyetgiai: [0.014, 0.029], thienco: [0.016, 0.015], thietgiap: [0.008, 0.003], loivuong: [0.034, 0.029], toanh: [0.018, 0.022], huyenthuat: [0.008, 0.012],
    },
  },

  // ---------- Vai trò: nhân vào máu, sức đánh, phòng thủ
  vai: {
    dodon: { mau: 1.180, danh: 0.634, thu: 1.20 },
    dausi: { mau: 0.989, danh: 0.874, thu: 1.00 },
    satthu: { mau: 0.963, danh: 1.138, thu: .90 },
    phapsu: { mau: 0.860, danh: 0.979, thu: .90 },
    khongche: { mau: 0.972, danh: 0.972, thu: .95 },
    hotro: { mau: 1.341, danh: 1.070, thu: 1.00 },
  },
  // ---------- Luật trận. can, xa: sức đánh thường; che: hàng sau còn người chắn; voi: cận chiến đứng sau; khac: số mũ của khắc hệ; nhon: hồi máu lần hai trong vòng; kiet: kiệt sức từ vòng kietVong
  tran: { noMo: 2, noMax: 4, noGia: 4, tangMax: 2, can: .5, xa: .44, che: .75, voi: .7, khac: .65, chimang: .08, chimangX: 1.5, khienMax: .5, nhon: .5, nhonKiet: .5, mau: .95, kietVong: 10, kiet: .06, vongMax: 30 },
  tranNguoi: {}, // chỗ khác đi khi đấu đội bạn bè

  // ---------- Hệ số riêng của từng rồng: bù cho bộ kỹ năng mạnh yếu khác nhau, để mỗi con đứng đúng đường của độ hiếm. gia-lap.js can tự tìm
  rieng: {
    lua: 1.031, bang: 1.059, cay: 0.979, dat: 0.997, sam: 1.115, nuoc: 1.056,
    quang: 0.98, am: 1.138, 'cay-lua': 1.011, 'lua-bang': 0.932, 'dat-lua': 0.998, 'nuoc-lua': 0.863,
    'nuoc-bang': 1.085, 'dat-cay': 1.006, 'cay-sam': 1.162, 'cay-nuoc': 1.063, 'quang-cay': 0.941, 'am-cay': 1.03,
    'dat-nuoc': 1.018, 'sam-nuoc': 0.887, 'quang-lua': 1.034, 'lua-am': 1.039, 'bang-cay': 0.997, 'bang-dat': 0.946,
    'sam-bang': 1.006, 'am-bang': 1.033, 'dat-sam': 0.925, 'dat-am': 0.926, 'am-sam': 1.074, 'nuoc-quang': 0.955,
    'lua-sam': 1.015, 'sam-quang': 0.993, 'bang-quang': 0.987, 'dat-quang': 1.083, 'am-nuoc': 0.991, 'am-quang': 0.983,
    truclam: 1.007, keobong: 1.059, dieugiay: 0.937, vuanh: 1.033, hainguyet: 1.111, xuyenson: 0.894,
    cuuvi: 1.033, sonquan: 0.979, kiemhao: 0.982, luuly: 0.988, vamong: 0.936, hoaphung: 1.088,
    lachong: 1.032, tinhha: 0.91, matvuong: 1.013, ngocdao: 0.918, mongdiep: 0.953, thientuc: 1.045,
    thangvan: 0.998, macvu: 0.945, lucduc: 0.964, lanvu: 0.967, luongnghi: 0.963, cosuong: 1.015,
    luusa: 0.947, nguyetgiai: 1.066, thienco: 0.902, thietgiap: 0.953, loivuong: 0.994, toanh: 0.948, huyenthuat: 0.937,
  },

  // ---------- Độ khó: hệ số nhân máu và sức đánh của đối thủ máy
  doKho: {
    // ai[đảo][ải], tinhAnh[đảo], acMong[cấp][đảo]
    ai: [[0.55, 0.6, 0.7, 0.689, 1.256], [0.905, 0.896, 0.808, 0.67, 1.017], [1.124, 0.929, 1.023, 1.048, 1.438], [1, 0.998, 1, 1.012, 1.312], [1.423, 1.353, 1.381, 1.347, 1.291], [1.025, 1.006, 1.003, 0.999, 1.164], [1.04, 0.988, 1.003, 0.996, 1.185], [0.926, 0.911, 0.911, 0.93, 1.037]],
    tinhAnh: [0.89, 1.086, 1.055, 1.025, 1.276, 1.043, 1.037, 0.975],
    acMong: [[1.296, 1.296, 1.494, 1.185, 1.433, 1.21, 1.317, 1.169], [1.286, 1.306, 1.515, 1.164, 1.408, 1.169, 1.332, 1.164], [1.413, 1.444, 1.692, 1.327, 1.581, 1.251, 1.423, 1.251]],
    thap: [.645, .645], thapTuTang: 25, thapMoiTang: .03,
    thuThach: [.8, .94, 1.06],
    trumMau: 40, trumDanh: 1, trumHe: { lua: 1.2, sam: .95, am: .9, bang: 1, dat: .5, quang: 1, nuoc: 1.15, cay: .8 }, cuong: [1.8, 1.4],
  },
};
// ---------- Bốn mốc Tinh thông của từng rồng: Chiêu cấp 3, Chiêu cấp 5, nội tại cấp 3, nội tại cấp 5
// Mỗi mốc: [tên, khi, phần còn lại]. Ý nghĩa của khi, neu, lam xem ở ky-nang.js và bảng VIEC trong tran6.js. Lời mô tả trong game viết ra từ chính các số này
const _tt = (e, n = 1) => [['tt', e, 1, n]], _m = (v, ...a) => [[v, ...a]];
CB.moc = {
  lua: [['Gió thổi lửa', 'chieutrung', { neu: ['chay'], lam: _m('keo', 'chay', 1) }], ['Biển lửa vô tận', 'gay', { neu: ['chieu', 'chay'], x: 1.35 }], ['Hơi nóng', 'trung', { tile: .35, lam: _tt('chay') }], ['Máu rồng sôi', 'gay', { neu: ['nuamau'], x: 1.25 }]],
  bang: [['Trăng khuyết', 'chieutrung', { tile: .5, lam: _tt('cham') }], ['Băng vỡ', 'gay', { neu: ['chieu', 'cham'], x: 1.4 }], ['Áo trăng', 'motran', { lam: _m('khien', .15, 'minh') }], ['Trăng lạnh chạm tay', 'bitrung', { tile: .25, moivong: 1, lam: _tt('bang') }]],
  cay: [['Lộc non', 'chieu', { lam: _m('tay', 1, 'doi') }], ['Rừng xanh mãi', 'chieu', { lam: _m('hoi', .12, 'yeu1') }], ['Nhựa sống', 'cuoivong', { lam: _m('hoi', .03, 'yeu1') }], ['Hơi thở đại ngàn', 'cuu', { x: 1.1 }]],
  dat: [['Đá lở', 'chieutrung', { tile: .35, lam: _tt('vogiap') }], ['Thành núi', 'chieu', { lam: _m('khien', .1, 'truoc') }], ['Vách dựng', 'nhan', { neu: ['chieu'], x: .88 }], ['Đá mọc lại', 'cuoivong', { lam: _m('khien', .05, 'minh') }]],
  sam: [['Mây dông kéo tới', 'motran', { lam: _m('no', 1, 'minh') }], ['Lôi phạt tận diệt', 'gay', { neu: ['chieu', 'yeu'], x: 1.5 }], ['Mây tích điện', 'cm', { them: .1 }], ['Chớp giật liên hồi', 'trung', { tile: .3, lam: _m('ban', .35) }]],
  nuoc: [['Sóng ngầm', 'gay', { neu: ['chieu', 'cham'], x: 1.25 }], ['Triều rút', 'chieu', { lam: _m('rutnhieu', 1, 1) }], ['Da nước', 'cuoivong', { lam: _m('hoi', .03, 'minh') }], ['Biển động', 'gay', { neu: ['cham'], x: 1.2 }]],
  quang: [['Ánh mắt soi tội', 'chieutrung', { lam: _tt('dauan') }], ['Phán quyết cuối', 'chieu', { lam: _m('tay', 1, 'doi') }], ['Vầng sáng', 'cuoivong', { moi: 2, lam: _m('khien', .03, 'yeu2') }], ['Ánh vàng bất diệt', 'dongdoiguc', { lam: _m('khien', .025, 'doi') }]],
  am: [['Nuốt bóng', 'motran', { lam: _m('no', 1, 'minh') }], ['Đêm nuốt trọn', 'chieu', { lam: _m('hoi', .12, 'minh') }], ['Ẩn trong tối', 'mauxuong', { moc: .4, lam: _m('ne', 1) }], ['Khát máu', 'gay', { neu: ['yeu'], x: 1.25 }]],
  'cay-lua': [['Cánh sen che', 'chieu', { lam: _m('khien', .04, 'doi') }], ['Sen nghìn cánh', 'chieu', { lam: _m('tang', .12, 2, 'doi') }], ['Hương sen', 'cuoivong', { lam: _m('tay', 1, 'yeu2') }], ['Sen tàn còn hương', 'dongdoiguc', { lam: _m('hoi', .07, 'doi') }]],
  'lua-bang': [['Khói cay mắt', 'chieutrung', { tile: .15, lam: _tt('cham') }], ['Ráng chiều che chở', 'chieu', { lam: _m('khien', .08, 'yeu1') }], ['Tan vào khói', 'mauxuong', { moc: .5, lam: _m('ne', 1) }], ['Khói không tan', 'gay', { neu: ['loa'], x: 1.12 }]],
  'dat-lua': [['Vỏ nóng', 'chieu', { lam: _m('ttngau', 'chay', 2) }], ['Đá nguội hóa giáp', 'chieu', { lam: [['tay', 2, 'minh'], ['hoi', .08, 'minh']] }], ['Than hồng', 'nhan', { neu: ['chay'], x: .8 }], ['Núi lửa phun', 'mauxuong', { moc: .5, lam: [['ttdich', 'chay', 1], ['khien', .15, 'minh']] }]],
  'nuoc-lua': [['Nước khoáng', 'chieu', { lam: _m('khien', .08) }], ['Mạch ngầm', 'chieu', { lam: _m('hoi', .06, 'doi') }], ['Hơi ấm', 'mien', { tt: ['bang', 'cham'] }], ['Suối không cạn', 'cuoivong', { moi: 2, lam: _m('tay', 1, 'doi') }]],
  'nuoc-bang': [['Triều dâng', 'gay', { neu: ['chieu', 'cham'], x: 1.3 }], ['Sóng thần lạnh', 'xuyen', { neu: ['chieu'] }], ['Muối băng', 'trung', { tile: .5, lam: _tt('cham') }], ['Lưỡi băng', 'gay', { neu: ['cham'], x: 1.2 }]],
  'dat-cay': [['Rễ quấn chân', 'chieu', { lam: _m('ttngau', 'cham', 3) }], ['Gốc nghìn năm', 'chieu', { lam: _m('khien', .16, 'minh') }], ['Vỏ cây già', 'nhan', { neu: ['can'], x: .8 }], ['Đâm chồi', 'mauxuong', { moc: .4, lam: _m('hoi', .35, 'minh') }]],
  'cay-sam': [['Bầy đom đóm', 'chieu', { lam: _m('tro', 'nhanh') }], ['Sao rừng', 'chieu', { lam: _m('khien', .08) }], ['Ánh sáng nhỏ', 'motran', { lam: _m('khien', .1, 'yeu1') }], ['Đêm hội đom đóm', 'cuoivong', { moi: 3, lam: _m('noit', 1, 1) }]],
  'cay-nuoc': [['Nước mát', 'chieu', { lam: _m('tay', 2) }], ['Dòng cuốn', 'chieu', { lam: _m('tang', .3, 1) }], ['Lá nổi', 'cuoivong', { moi: 2, lam: _m('hoi', .03, 'yeu1') }], ['Hoa tím nở', 'trung', { lam: _m('hoi', .03, 'yeu1') }]],
  'quang-cay': [['Hương vàng', 'chieu', { lam: _m('khien', .1) }], ['Hoa nở đôi', 'chieu', { lam: _m('hoi', .12, 'yeu1') }], ['Mật kim ngân', 'cuu', { x: 1.1 }], ['Hoa vàng hoa bạc', 'mauxuong', { moc: .5, lam: _m('hoi', .1, 'doi') }]],
  'am-cay': [['Gai thấm', 'gay', { neu: ['chieu', 'doc'], x: 1.3 }], ['Vườn không lối ra', 'chieutrung', { tile: .3, lam: _tt('phong') }], ['Nhựa độc', 'bitrung', { neu: ['can'], lam: _tt('doc') }], ['Độc ngấm tim', 'gay', { neu: ['doc'], x: 1.2 }]],
  'dat-nuoc': [['San hô sắc', 'chieu', { lam: _m('ttngau', 'vogiap', 2) }], ['Rạn liền rạn', 'chieu', { lam: _m('khien', .1, 'truoc') }], ['Rạn sống lại', 'cuoivong', { lam: _m('hoi', .03, 'minh') }], ['Gai san hô', 'bitrung', { moivong: 1, lam: _m('dam', .25) }]],
  'sam-nuoc': [['Vòi rồng quật ngã', 'chieutrung', { tile: .18, lam: _tt('choang') }], ['Cuồng phong', 'chieutrung', { lam: _m('rut', 1) }], ['Ướt sũng', 'gay', { neu: ['cham'], x: 1.2 }], ['Mưa không dứt', 'cuoivong', { moi: 2, lam: _m('ttngau', 'cham', 1) }]],
  'quang-lua': [['Bình minh', 'motran', { lam: _m('khien', .1, 'minh') }], ['Mặt trời đứng bóng', 'chieu', { lam: [['tang', .35, 2, 'minh'], ['hoi', .1, 'minh']] }], ['Ấm từ trong lõi', 'cuoivong', { lam: _m('hoi', .03, 'minh') }], ['Nhật thịnh', 'cm', { them: .1, x: .4 }]],
  'lua-am': [['Tro đen', 'chieutrung', { tile: .4, lam: _tt('phong') }], ['Hồn cháy', 'gay', { neu: ['chieu', 'chay'], x: 1.4 }], ['Lửa âm ỉ', 'trung', { tile: .4, lam: _tt('chay') }], ['Ăn lửa', 'cuoivong', { lam: _m('hoitheo', 'chay', .03) }]],
  'bang-cay': [['Nước phản chiếu', 'chieu', { lam: _m('tro', 'tinh') }], ['Hoa soi bóng', 'chieu', { lam: _m('hoi', .12) }], ['Cánh hoa lạnh', 'bitrung', { tile: .4, lam: _tt('cham') }], ['Bóng nước', 'motran', { lam: _m('khien', .035, 'doi') }]],
  'bang-dat': [['Tường gương', 'chieu', { lam: _m('khieu', 1) }], ['Pha lê mọc', 'chieu', { lam: _m('hoi', .12, 'minh') }], ['Cạnh sắc', 'bitrung', { neu: ['can'], moivong: 1, lam: _m('dam', .3) }], ['Lõi pha lê', 'nhan', { neu: ['cokhien'], x: .85 }]],
  'sam-bang': [['Gió cắt', 'chieutrung', { tile: .4, lam: _tt('vogiap') }], ['Tuyết vùi', 'chieutrung', { tile: .22, lam: _tt('bang') }], ['Rét buốt', 'trung', { tile: .45, lam: _tt('cham') }], ['Tâm bão lặng', 'nhan', { neu: ['cham'], x: .8 }]],
  'am-bang': [['Hồn lìa', 'chieutrung', { lam: _tt('cham') }], ['Đóng băng linh hồn', 'chieutrung', { tile: .4, lam: _tt('bang') }], ['Lạnh sống lưng', 'bitrung', { tile: .4, moivong: 1, lam: _tt('phong') }], ['Hồn không tan', 'mauxuong', { moc: .4, lam: _m('khien', .25, 'minh') }]],
  'dat-sam': [['Dư chấn', 'chieu', { lam: _m('ban', .45) }], ['Vết nứt', 'gay', { neu: ['chieu', 'vogiap'], x: 1.4 }], ['Rung chân', 'trung', { tile: .35, lam: _tt('vogiap') }], ['Đất nổi giận', 'giet', { lam: _m('tang', .35, 2, 'minh') }]],
  'dat-am': [['Lưỡi đá đen', 'xuyen', { neu: ['chieu'] }], ['Mài dao từ trước', 'motran', { lam: [['no', 1, 'minh'], ['khien', .1, 'minh']] }], ['Cạnh mảnh như gương', 'cm', { x: .3 }], ['Khói núi lửa', 'motran', { lam: _m('ne', 1) }]],
  'am-sam': [['Sét tối', 'chieutrung', { lam: _tt('cam') }], ['Nuốt sấm', 'motran', { lam: [['no', 1, 'minh'], ['tang', .25, 3, 'minh']] }], ['Điện đen', 'trung', { tile: .4, lam: _m('ban', .4) }], ['Sấm trong đêm', 'giet', { lam: _m('no', 2, 'minh') }]],
  'nuoc-quang': [['Ánh ngọc', 'chieu', { lam: _m('tay', 1) }], ['Chuỗi ngọc', 'chieu', { lam: _m('khien', .06, 'doi') }], ['Vỏ khép', 'nhan', { neu: ['cokhien'], x: .88 }], ['Ngọc quý', 'cuu', { x: 1.18 }]],
  'lua-sam': [['Thiên thạch cháy', 'chieutrung', { tile: .2, lam: _tt('chay') }], ['Viên thứ sáu', 'them', { n: 1 }], ['Rơi từ trên cao', 'gay', { neu: ['khoe'], x: 1.15 }], ['Trời đổ lửa', 'cuoivong', { moi: 2, lam: _m('ban', .3) }]],
  'sam-quang': [['Trống giục', 'chieu', { lam: _m('tang', .12, 1, 'doi') }], ['Hồi trống thứ tám', 'them', { n: 1 }], ['Dư âm', 'trung', { tile: .35, lam: _m('ban', .3) }], ['Thần uy', 'cm', { them: .12 }]],
  'bang-quang': [['Dải lụa trời', 'chieu', { lam: _m('khien', .04, 'doi') }], ['Đêm vùng cực', 'chieu', { lam: _m('noit', 1, 1) }], ['Quen giá rét', 'mien', { tt: ['bang', 'cham', 'loa'] }], ['Bảy sắc', 'cuoivong', { moi: 2, lam: _m('tang', .15, 1, 'doi') }]],
  'dat-quang': [['Vàng thử lửa', 'chieu', { lam: _m('hoi', .08) }], ['Kho báu', 'chieu', { lam: _m('no', 1, 'minh') }], ['Vàng mười', 'mien', { tt: ['vogiap', 'doc', 'dauan'] }], ['Không gì xuyên nổi', 'nhan', { neu: ['chieu'], x: .72 }]],
  'am-nuoc': [['Áp suất đáy sâu', 'chieutrung', { tile: .5, lam: _tt('cham') }], ['Đáy vực', 'gay', { neu: ['chieu', 'hetno'], x: 1.4 }], ['Xúc tu quấn', 'trung', { tile: .3, lam: _m('rut', 1) }], ['Vực thẳm nhìn lại', 'bitrung', { neu: ['chieu'], moivong: 1, lam: _m('rut', 1) }]],
  'am-quang': [['Vành nhật hoa', 'chieutrung', { tile: .12, lam: _tt('loa') }], ['Bóng tối giữa trưa', 'chieu', { lam: _m('rutnhieu', 1, 1) }], ['Khuất dần', 'nhan', { neu: ['muon'], x: .87 }], ['Trăng che mặt trời', 'mauxuong', { moc: .3, lam: _m('hoi', .28, 'minh') }]],
  truclam: [['Măng non', 'chieu', { lam: _m('hoi', .08, 'yeu1') }], ['Lăn thêm vòng nữa', 'chieutrung', { tile: .5, lam: _tt('choang') }], ['Lưng dày', 'nhan', { neu: ['chieu'], x: .9 }], ['Ngủ trưa', 'cuoivong', { lam: _m('hoi', .04, 'minh') }]],
  keobong: [['Kẹo dính', 'chieu', { lam: _m('ttngau', 'cham', 2) }], ['Kẹo bảy màu', 'chieu', { lam: _m('tang', .12, 2, 'doi') }], ['Thơm ngọt', 'trung', { lam: _m('hoi', .03, 'yeu1') }], ['Quà cho mọi người', 'cuoivong', { moi: 3, lam: _m('khien', .035, 'doi') }]],
  dieugiay: [['Gió lên sớm', 'motran', { lam: _m('tro', 'nhanh', 'minh') }], ['Diều đứt dây', 'them', { n: 1 }], ['Bay cao', 'nhan', { neu: ['can'], x: .85 }], ['Gió trên đê', 'gay', { neu: ['sau'], x: 1.2 }]],
  vuanh: [['Cánh đào bay', 'hut', { neu: ['chieu'], x: .25 }], ['Điệu múa thứ năm', 'them', { n: 1 }], ['Nhịp chân', 'cm', { them: .1 }], ['Hoa rơi không chạm', 'cuoivong', { moi: 2, lam: _m('ne', 1) }]],
  hainguyet: [['Triều theo trăng', 'chieu', { lam: _m('khien', .05, 'doi') }], ['Đáy biển lặng câm', 'chieutrung', { tile: .35, lam: _tt('cam') }], ['Ánh trăng vỡ', 'gay', { neu: ['loa'], x: 1.25 }], ['Trăng dẫn lối', 'cuoivong', { moi: 2, lam: _m('hoi', .03, 'doi') }]],
  xuyenson: [['Đào hầm', 'chieutrung', { tile: .5, lam: _tt('vogiap') }], ['Xuyên thủng núi', 'gay', { neu: ['chieu', 'khien'], x: 1.45 }], ['Vảy cuộn', 'nhan', { neu: ['chieu'], x: .85 }], ['Đường hầm', 'trung', { tile: .5, lam: _tt('vogiap') }]],
  cuuvi: [['Mắt hồ ly', 'chieutrung', { lam: _tt('dauan') }], ['Đuôi dẫn lối', 'chieu', { lam: _m('noit', 1, 1) }], ['Khói ảo', 'bitrung', { tile: .25, lam: _tt('loa') }], ['Nghìn năm tu luyện', 'cuoivong', { moi: 3, lam: _m('no', 1, 'minh') }]],
  sonquan: [['Oai rừng', 'chieutrung', { lam: [['tt', 'phong', 1, 1], ['tt', 'vogiap', 1, 1]] }], ['Chúa tể che chở', 'chieu', { lam: _m('khien', .09, 'doi') }], ['Giữ lãnh địa', 'gay', { neu: ['truoc'], x: 1.12 }], ['Hổ dữ bị thương', 'mauxuong', { moc: .5, lam: [['tang', .35, 3, 'minh'], ['hoi', .12, 'minh']] }]],
  kiemhao: [['Kiếm khí', 'chieutrung', { lam: _m('lan', 1.6) }], ['Nhất kiếm đoạn hồn', 'gay', { neu: ['chieu', 'yeu'], x: 1.4 }], ['Tĩnh tâm', 'mien', { tt: ['loa', 'mong', 'phong'] }], ['Võ sĩ không lùi', 'nhan', { neu: ['nuamau'], x: .83 }]],
  luuly: [['Ánh kính lóa', 'chieu', { lam: _m('ttngau', 'loa', 2) }], ['Kính vạn sắc', 'chieu', { lam: _m('hoi', .05, 'doi') }], ['Mảnh vỡ sắc', 'bitrung', { neu: ['can'], tile: .35, lam: _tt('vogiap') }], ['Kính ghép lại', 'mauxuong', { moc: .35, lam: _m('khien', .3, 'minh') }]],
  vamong: [['Gối êm', 'chieu', { lam: _m('khien', .05, 'doi') }], ['Ngủ ngon', 'chieu', { lam: [['tro', 'tinh', 'doi'], ['noit', 1, 1]] }], ['Vá lại', 'mauxuong', { moc: .5, lam: _m('hoi', .18, 'minh') }], ['Kể chuyện đêm khuya', 'cuoivong', { moi: 2, lam: _m('hoi', .06, 'yeu2') }]],
  hoaphung: [['Tro ấm', 'chieu', { lam: _m('hoi', .08, 'yeu2') }], ['Cánh lửa', 'gay', { neu: ['chieu', 'chay'], x: 1.35 }], ['Lông rơi hóa lửa', 'bitrung', { tile: .3, lam: _tt('chay') }], ['Lửa không tắt', 'guc', { lam: [['ttdich', 'chay', 1], ['hoi', .1, 'doi']] }]],
  lachong: [['Vang xa', 'chieu', { lam: _m('hoi', .04, 'doi') }], ['Hào khí', 'chieu', { lam: _m('tang', .12, 2, 'doi') }], ['Chim Lạc dẫn đường', 'motran', { lam: _m('tro', 'nhanh', 'truoc') }], ['Con Rồng cháu Tiên', 'dongdoiguc', { lam: [['tang', .07, 1, 'doi'], ['hoi', .015, 'doi']] }]],
  tinhha: [['Sức hút', 'gay', { neu: ['chieu', 'hetno'], x: 1.2 }], ['Hố đen', 'chieu', { lam: _m('no', 1, 'minh') }], ['Sao dẫn lối', 'trung', { tile: .3, lam: _m('noit', 1, 1) }], ['Thiên hà thức giấc', 'gay', { neu: ['muon'], x: 1.18 }]],
  matvuong: [['Mật ngọt', 'chieu', { lam: _m('hoi', .07, 'yeu2') }], ['Bầy ong túa ra', 'chieu', { lam: _m('ban', .3, 2) }], ['Sa vào mật', 'nhan', { neu: ['cham'], x: .87 }], ['Ong thợ về tổ', 'cuoivong', { lam: _m('khien', .05, 'minh') }]],
  ngocdao: [['Ăn mừng', 'chieugiet', { lam: _m('hoi', .2, 'minh') }], ['Nguyệt trảm liên hoàn', 'chieugiet', { lam: _m('ban', 1) }], ['Rình mồi', 'cm', { them: .1 }], ['Lưỡi ngọc', 'cm', { x: .45 }]],
  mongdiep: [['Phấn rơi', 'chieu', { lam: _m('hoi', .05, 'yeu1') }], ['Cánh bướm thứ ba', 'chieu', { lam: _m('ban', .35) }], ['Chập chờn', 'cuoivong', { moi: 3, lam: _m('ne', 1) }], ['Giấc mơ dài', 'trung', { tile: .1, lam: _tt('mong') }]],
  thientuc: [['Nghìn nhát cắt', 'chieutrung', { tile: .4, lam: _tt('vogiap') }], ['Nghìn chân chạy trước', 'motran', { lam: _m('tro', 'nhanh', 'minh') }], ['Giáp đốt', 'nhan', { neu: ['can'], x: .88 }], ['Nọc rết', 'trung', { lam: _tt('doc') }]],
  thangvan: [['Nước về ruộng', 'chieu', { lam: _m('tay', 1, 'doi') }], ['Được mùa', 'chieu', { lam: _m('noit', 1, 1) }], ['Bờ ruộng', 'motran', { lam: _m('khien', .04, 'truoc') }], ['Mưa thuận gió hòa', 'cuu', { x: 1.12 }]],
  macvu: [['Mực loang', 'chieutrung', { tile: .5, lam: _tt('cham') }], ['Nét bút cuối', 'gay', { neu: ['chieu', 'loa'], x: 1.4 }], ['Thấm giấy', 'trung', { tile: .35, lam: _tt('loa') }], ['Lạc trong tranh', 'nhan', { neu: ['loa'], x: .72 }]],
  lucduc: [['Lông thánh', 'chieu', { lam: _m('hoi', .06, 'yeu2') }], ['Kiếm quang thánh', 'gay', { neu: ['chieu'], x: 1.2 }], ['Thánh quang', 'giet', { lam: _m('hoi', .05, 'doi') }], ['Thiên giới gọi tên', 'cuoivong', { moi: 3, lam: _m('no', 1, 'minh') }]],
  lanvu: [['Bờm bão', 'chieu', { lam: _m('tro', 'nhanh', 'truoc') }], ['Vó sấm giẫm trận', 'chieugiet', { lam: _m('no', 1, 'minh') }], ['Điềm lành', 'cuoivong', { lam: _m('hoi', .03, 'yeu1') }], ['Xông pha', 'giet', { lam: [['hoi', .12, 'minh'], ['tang', .25, 2, 'minh']] }]],
  luongnghi: [['Nóng gặp lạnh', 'gay', { neu: ['chieu', 'cham'], x: 1.2 }], ['Âm dương hợp nhất', 'chieutrung', { neu: ['chay', 'cham'], lam: _m('dam', .3) }], ['Anh đỡ cho em', 'nhan', { neu: ['nuamau'], x: .88 }], ['Hai đầu cùng cắn', 'trung', { tile: .4, lam: _m('ban', .25) }]],
  cosuong: [['Băng nứt', 'chieutrung', { tile: .35, lam: _tt('vogiap') }], ['Tuyết phủ lưng', 'chieu', { lam: _m('khien', .13, 'minh') }], ['Hơi thở băng giá', 'bitrung', { tile: .35, lam: _tt('cham') }], ['Dẫn đàn', 'cuoivong', { moi: 2, lam: _m('khien', .06, 'truoc') }]],
  luusa: [['Săn mồi', 'chieugiet', { lam: _m('no', 1, 'minh') }], ['Ngòi xuyên giáp', 'xuyen', { neu: ['chieu'] }], ['Nọc lửa', 'trung', { tile: .35, lam: _tt('chay') }], ['Đòn chí tử', 'cm', { x: .3 }]],
  nguyetgiai: [['Triều cường', 'chieu', { lam: _m('khien', .05, 'doi') }], ['Kẹp không buông', 'chieutrung', { tile: .4, lam: _tt('phong') }], ['Mai trăng', 'nhan', { neu: ['cokhien'], x: .86 }], ['Trăng mọc lại', 'cuoivong', { moi: 2, lam: _m('hoi', .05, 'minh') }]],
  thienco: [['Khóa mục tiêu', 'chieutrung', { lam: _tt('dauan') }], ['Nòng pháo quá nhiệt', 'gay', { neu: ['chieu', 'khoe'], x: 1.35 }], ['Giáp tự sửa', 'cuoivong', { lam: _m('hoi', .04, 'minh') }], ['Dây cót căng hết cỡ', 'gay', { neu: ['muon'], x: 1.2 }]],
  thietgiap: [['Mảnh giáp ghim sâu', 'chieutrung', { tile: .4, lam: _tt('vogiap') }], ['Lõi quá tải', 'chieu', { lam: _m('khien', .1, 'minh') }], ['Giáp khóa khớp', 'nhan', { neu: ['chieu'], x: .88 }], ['Lò rèn không tắt', 'cuoivong', { lam: _m('khien', .04, 'minh') }]],
  loivuong: [['Dấu ấn thiên lôi', 'chieutrung', { lam: _tt('dauan') }], ['Lôi phạt kẻ yếu', 'gay', { neu: ['chieu', 'yeu'], x: 1.3 }], ['Điện trường', 'cm', { them: .1 }], ['Đi trong sấm', 'motran', { lam: _m('tro', 'nhanh', 'minh') }]],
  toanh: [['Tơ siết', 'chieutrung', { tile: .4, lam: _tt('phong') }], ['Con mồi mắc lưới', 'gay', { neu: ['chieu', 'to'], x: 1.35 }], ['Kén tơ', 'nhan', { neu: ['can'], x: .85 }], ['Tơ độc', 'trung', { tile: .4, lam: _tt('doc') }]],
  huyenthuat: [['Vết nứt thời gian', 'chieutrung', { tile: .5, lam: _tt('cham') }], ['Xoáy ngược', 'gay', { neu: ['chieu', 'sau'], x: 1.35 }], ['Thấy trước', 'motran', { lam: _m('ne', 1) }], ['Kim giờ dừng lại', 'trung', { tile: .3, lam: _tt('cham') }]],
};
