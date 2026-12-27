// Dữ liệu game: hệ, giống rồng, chỉ số, kinh tế. Sửa cân bằng ở đây.
const E = {
  lua:   { t: 'Lửa',   c: '#E8462A', bg: '#FFC46B', isle: 'Núi Hỏa Diệm',   at: [947, 347], lb: 554, st: [92, 118, 70, 95],  sk: 'Phun lửa',     ul: 'Biển lửa',      pas: 'Gây thêm 12% sát thương' },
  bang:  { t: 'Băng',  c: '#2F8FD0', bg: '#BFE4F5', isle: 'Đỉnh Hàn Băng',  at: [255, 367], lb: 567, st: [102, 106, 90, 82],   sk: 'Mưa băng',     ul: 'Kỷ băng hà',    pas: 'Dễ làm đối thủ đóng băng hơn gấp đôi' },
  cay:   { t: 'Cây',   c: '#3E9B32', bg: '#D3EC93', isle: 'Rừng Đại Ngàn',  at: [256, 986], lb: 1200, st: [114, 92, 84, 70],  sk: 'Bão lá',       ul: 'Rừng nuốt',     pas: 'Hồi 5% máu cuối mỗi lượt' },
  dat:   { t: 'Đất',   c: '#A8602E', bg: '#EBCB9A', isle: 'Hẻm Đá Vàng',    at: [944, 1595], lb: 1782, st: [124, 98, 112, 45], sk: 'Đá lăn',       ul: 'Nứt đất',       pas: 'Thủ giảm 70% thay vì 50%' },
  sam:   { t: 'Sấm',   c: '#7A5AE0', bg: '#CFC3F8', isle: 'Tháp Lôi Điện',  at: [1640, 964], lb: 1184, st: [90, 107, 72, 120], sk: 'Sét đánh',    ul: 'Lôi phạt',      pas: 'Luôn đánh trước' },
  nuoc:  { t: 'Nước',  c: '#0E8FA6', bg: '#A9E8E6', isle: 'Đầm Ngọc Lưu',   at: [255, 1604], lb: 1783, st: [104, 102, 88, 90],  sk: 'Sóng dữ',      ul: 'Đại hồng thủy', pas: 'Không bao giờ bị đóng băng, nhận ít hơn 10% sát thương' },
  quang: { t: 'Quang', c: '#C98A10', bg: '#FFEDB0', isle: 'Đền Thiên Quang', at: [1634, 370], lb: 561, st: [102, 95, 95, 85], sk: 'Tia sáng',    ul: 'Phán quyết',    pas: 'Khi rời sân, tặng khiên 20% máu cho con vào thay' },
  am:    { t: 'Ám',    c: '#7A1FC8', bg: '#CDB2EA', isle: 'Cổng U Minh',    at: [1636, 1579], lb: 1771, st: [88, 109, 72, 105], sk: 'Cầu bóng tối', ul: 'Màn đêm',      pas: 'Chiêu hút lại 20% sát thương thành máu' },
};
// Vùng đất trống để rồng đi lại trên mỗi đảo: [tâm x, tâm y, rộng, cao]
const MW = 1900, MH = 1850, WK = { bang: [255, 415, 168, 65], lua: [947, 395, 162, 65], quang: [1634, 418, 138, 57], cay: [256, 1034, 165, 62], sam: [1640, 1012, 162, 60], nuoc: [255, 1652, 159, 50], dat: [944, 1643, 156, 60], am: [1636, 1627, 159, 60] };
const EK = Object.keys(E);
const BEATS = { lua: 'bang', bang: 'cay', cay: 'dat', dat: 'sam', sam: 'nuoc', nuoc: 'lua', quang: 'am', am: 'quang' };
// key: [tên, nghĩa]. Hệ đứng trước quyết định thân và khuôn mặt.
const B = {
  lua: ['Xích Diễm', 'lửa đỏ'], bang: ['Hàn Nguyệt', 'trăng lạnh'], cay: ['Thanh Diệp', 'lá xanh'], dat: ['Thạch Sơn', 'núi đá'],
  sam: ['Lôi Vân', 'mây sấm'], nuoc: ['Thương Hải', 'biển xanh'], quang: ['Kim Quang', 'ánh vàng'], am: ['Dạ Ảnh', 'bóng đêm'],
  'cay-lua': ['Hồng Liên', 'sen hồng'], 'lua-bang': ['Yên Hà', 'khói và ráng chiều'], 'dat-lua': ['Dung Nham', 'đá nóng chảy'], 'lua-sam': ['Thiên Hỏa', 'lửa trời'],
  'nuoc-lua': ['Nhiệt Tuyền', 'suối nóng'], 'quang-lua': ['Thái Dương', 'mặt trời'], 'lua-am': ['Hắc Hỏa', 'lửa đen'],
  'bang-cay': ['Thủy Tiên', 'hoa thủy tiên'], 'bang-dat': ['Thạch Anh', 'pha lê đá'], 'sam-bang': ['Bão Tuyết', 'gió tuyết'], 'nuoc-bang': ['Hàn Triều', 'thủy triều lạnh'],
  'bang-quang': ['Cực Quang', 'ánh sáng vùng cực'], 'am-bang': ['Băng Phách', 'hồn băng'],
  'dat-cay': ['Cổ Thụ', 'cây nghìn năm'], 'cay-sam': ['Dạ Quang', 'sáng trong đêm'], 'cay-nuoc': ['Lục Bình', 'hoa lục bình'], 'quang-cay': ['Kim Ngân', 'hoa kim ngân'], 'am-cay': ['Độc Đằng', 'dây leo độc'],
  'dat-sam': ['Địa Chấn', 'đất rung'], 'dat-nuoc': ['San Hô', 'rạn san hô'], 'dat-quang': ['Hoàng Kim', 'vàng ròng'], 'dat-am': ['Hắc Diệu', 'đá núi lửa đen'],
  'sam-nuoc': ['Bạo Vũ', 'mưa dữ'], 'sam-quang': ['Lôi Thần', 'thần sấm'], 'am-sam': ['Hắc Lôi', 'sét đen'],
  'nuoc-quang': ['Trân Châu', 'ngọc trai'], 'am-nuoc': ['Hải Uyên', 'vực biển sâu'], 'am-quang': ['Nhật Thực', 'mặt trời bị che'],
};
const BASE = Object.keys(B); // 36 giống cơ bản
// ---------- Rồng đặc biệt: hình và khả năng riêng. r: độ hiếm 0..4, e: hệ (hệ đầu là đảo ở), n: tên, d: nghĩa, t: khả năng
const RAR = [['Thường', '#9A5B22'], ['Hiếm', '#5E7488'], ['Sử thi', '#8A35C8'], ['Huyền thoại', '#C98208'], ['Thần thoại', '#D8347E']];
const CUS = {
  truclam: { r: 0, e: ['cay'], n: 'Trúc Lâm', d: 'gấu trúc rừng tre', t: 'Bộ lông dày, chỉ chịu 55% sát thương từ đòn cào' },
  keobong: { r: 0, e: ['bang'], n: 'Kẹo Bông', d: 'cừu kẹo hội chợ', t: 'Khi rời sân, hồi 12% máu cho cả đội' },
  dieugiay: { r: 0, e: ['sam'], n: 'Diều Giấy', d: 'cánh diều trên đê', t: 'Né được đòn đầu tiên của trận' },
  vuanh: { r: 1, e: ['cay', 'quang'], n: 'Vũ Anh', d: 'múa giữa hoa đào', t: 'Mỗi đòn trúng liên tiếp mạnh thêm 10%, tối đa 30%' },
  hainguyet: { r: 1, e: ['nuoc', 'quang'], n: 'Hải Nguyệt', d: 'trăng dưới biển', t: 'Bị đánh có 30% làm đối thủ lóa mắt' },
  xuyenson: { r: 1, e: ['dat', 'sam'], n: 'Xuyên Sơn', d: 'tê tê đào núi', t: 'Cuộn mình lấy đà, cứ đòn thứ ba mạnh gấp 1,7 lần' },
  cuuvi: { r: 1, e: ['am', 'quang'], n: 'Cửu Vĩ', d: 'cáo chín đuôi', t: 'Biến ảo, bắt chước chiêu thường vừa trúng mình' },
  sonquan: { r: 2, e: ['cay', 'sam'], n: 'Sơn Quân', d: 'chúa tể rừng xanh', t: 'Bấm nhịp hoàn hảo sẽ gầm vang, cả đội tăng sức đánh ở đòn kế tiếp' },
  kiemhao: { r: 2, e: ['lua', 'sam'], n: 'Kiếm Hào', d: 'võ sĩ mũ bọ hung', t: 'Càng ít máu đánh càng đau, tối đa thêm 30%' },
  luuly: { r: 2, e: ['bang', 'quang'], n: 'Lưu Ly', d: 'kính màu lấp lánh', t: 'Phản lại 20% sát thương của mọi chiêu hệ' },
  vamong: { r: 2, e: ['am'], n: 'Vá Mộng', d: 'thú bông ăn ác mộng', t: 'Cuối lượt nuốt một trạng thái xấu, đổi thành 8% máu' },
  hoaphung: { r: 3, e: ['lua', 'quang'], n: 'Hỏa Phụng', d: 'chim lửa tái sinh', t: 'Mỗi trận sống lại một lần với 15% máu' },
  lachong: { r: 3, e: ['dat', 'quang'], n: 'Lạc Hồng', d: 'tiếng trống đồng', t: 'Mở trận tặng cả đội khiên bằng 15% máu' },
  tinhha: { r: 4, e: ['am', 'quang'], n: 'Tinh Hà', d: 'thiên hà ngủ quên', t: 'Vào trận sẵn 60 nộ khí. Chiêu cuối rút 25 nộ của cả đội đối thủ và nạp cho mình' },
  matvuong: { r: 1, e: ['quang', 'cay'], n: 'Mật Vương', d: 'vua ong giữ mật', t: 'Ai đánh trúng nó sẽ dính mật, chậm đi một nửa trong 2 lượt' },
  ngocdao: { r: 2, e: ['cay', 'dat'], n: 'Ngọc Đao', d: 'bọ ngựa kiếm ngọc', t: 'Đòn trúng đầu tiên của trận chắc chắn chí mạng' },
  mongdiep: { r: 2, e: ['am', 'quang'], n: 'Mộng Điệp', d: 'bướm đêm gieo mộng', t: 'Chiêu trúng có 25% làm đối thủ mộng du, đòn kế tiếp tự đánh mình với nửa sát thương' },
  thientuc: { r: 3, e: ['lua', 'am'], n: 'Thiên Túc', d: 'thiên long nghìn cánh', t: 'Đánh thường ba nhát liền, xuyên cả khiên' },
  thangvan: { r: 3, e: ['dat', 'nuoc'], n: 'Thang Vân', d: 'ruộng bậc thang', t: 'Cuối mỗi vòng, cả đội hồi một ít máu' },
  macvu: { r: 3, e: ['nuoc', 'am'], n: 'Mặc Vũ', d: 'nét mực tàu', t: 'Đánh trúng đối thủ đang Lóa thì hồi máu' },
  lucduc: { r: 4, e: ['quang', 'bang'], n: 'Lục Dực', d: 'sáu cánh thiên giới', t: 'Lần đầu sắp gục thì khép cánh thoát được' },
  lanvu: { r: 3, e: ['nuoc', 'sam'], n: 'Lân Vũ', d: 'kỳ lân cưỡi bão', t: 'Hạ gục đối thủ thì được đi thêm một lượt' },
  luongnghi: { r: 3, e: ['lua', 'bang'], n: 'Lưỡng Nghi', d: 'song long lửa băng', t: 'Vòng lẻ đánh thường gây Cháy, vòng chẵn gây Chậm' },
  cosuong: { r: 2, e: ['bang', 'dat'], n: 'Cổ Sương', d: 'ma mút băng giá', t: 'Mỗi vòng, từ đòn thứ ba trở đi chỉ chịu nửa sát thương' },
  luusa: { r: 2, e: ['dat', 'lua'], n: 'Lưu Sa', d: 'bọ cạp sa mạc', t: 'Đánh trúng đối thủ đang Cháy thì chắc chắn chí mạng' },
  nguyetgiai: { r: 3, e: ['nuoc', 'quang'], n: 'Nguyệt Giải', d: 'cua thần đội trăng', t: 'Lần đầu dưới nửa máu thì lột xác: sạch trạng thái xấu và có vỏ mới' },
  thienco: { r: 4, e: ['sam', 'dat'], n: 'Thiên Cơ', d: 'cỗ máy của trời', t: 'Lên dây cót: cứ đến lượt thứ ba thì bắn thêm một phát pháo' },
  thietgiap: { r: 3, e: ['sam', 'quang'], n: 'Thiết Giáp', d: 'rồng tự rèn giáp', t: 'Mỗi lần trúng đòn rèn thêm một mảnh giáp, tung Chiêu đánh thì bắn hết giáp ra' },
  loivuong: { r: 4, e: ['sam', 'nuoc'], n: 'Lôi Vương', d: 'vua của giông bão', t: 'Mỗi đòn trúng để lại một dấu sét, đủ ba dấu thì trời giáng sét xuống kẻ đó' },
  toanh: { r: 3, e: ['am'], n: 'Tơ Ảnh', d: 'kẻ dệt bóng đêm', t: 'Buộc các đối thủ vào chung một sợi tơ, đánh con này thì con kia cũng đau' },
  huyenthuat: { r: 4, e: ['bang', 'am'], n: 'Huyễn Thuật', d: 'người giữ cổng thời gian', t: 'Tung Chiêu xong thì bẻ cong thời gian, được đi thêm một lượt trong vòng đó' },
};
const CK = Object.keys(CUS);
for (const k of CK) B[k] = [CUS[k].n, CUS[k].d]; // nối vào cuối để mã rồng cũ vẫn đúng
const BK = Object.keys(B);
const els = k => { k = k.replace(/-[ab]$/, ''); return CUS[k] ? CUS[k].e : k.split('-'); }; // bỏ đuôi nhánh thức tỉnh
const kid = k => k + '-nhi';
const pair = (a, b) => a === b ? a : B[a + '-' + b] ? a + '-' + b : b + '-' + a;
// Thứ tự hình trong img/bo-rong.webp (8 cột, 7 hàng)
const SPR = ['lua','bang','cay','sam','dat','nuoc','quang','am','cay-lua','lua-bang','dat-lua','lua-sam','bang-cay','dat-cay','cay-sam','bang-dat','sam-bang','dat-sam','nuoc-lua','nuoc-bang','cay-nuoc','sam-nuoc','dat-nuoc','quang-lua','bang-quang','quang-cay','sam-quang','dat-quang','nuoc-quang','lua-am','am-bang','am-cay','am-sam','dat-am','am-nuoc','am-quang',
  ...['lua','bang','cay','sam','dat','nuoc','quang','am'].map(k => k + '-nhi'), ...['lua','bang','cay','sam','dat','nuoc','quang','am'].map(k => k + '-trung'), ...CK.slice(0, 18), ...CK.slice(0, 18).map(k => k + '-nhi'), ...BASE.filter(k => k.includes('-')).map(k => k + '-nhi'), 'tinhha-a', 'tinhha-b', 'kiemhao-a', 'kiemhao-b', 'dat-cay-a', 'dat-cay-b', 'lachong-a', 'lachong-b', 'hoaphung-a', 'hoaphung-b', 'cuuvi-a', 'cuuvi-b', 'thangvan', 'thangvan-nhi', 'thangvan-a', 'thangvan-b', 'macvu', 'macvu-nhi', 'macvu-a', 'macvu-b', 'lucduc', 'lucduc-nhi', 'lucduc-a', 'lucduc-b', 'lanvu', 'lanvu-nhi', 'lanvu-a', 'lanvu-b', 'luongnghi', 'luongnghi-nhi', 'luongnghi-a', 'luongnghi-b', 'cosuong', 'cosuong-nhi', 'cosuong-a', 'cosuong-b', 'luusa', 'luusa-nhi', 'luusa-a', 'luusa-b', 'nguyetgiai', 'nguyetgiai-nhi', 'nguyetgiai-a', 'nguyetgiai-b', 'thienco', 'thienco-nhi', 'thienco-a', 'thienco-b', 'thientuc', 'thientuc-nhi', 'thientuc-a', 'thientuc-b', 'thietgiap', 'thietgiap-nhi', 'thietgiap-a', 'thietgiap-b', 'loivuong', 'loivuong-nhi', 'loivuong-a', 'loivuong-b', 'toanh', 'toanh-nhi', 'toanh-a', 'toanh-b', 'huyenthuat', 'huyenthuat-nhi', 'huyenthuat-a', 'huyenthuat-b'].map((k, i, L) => L.lastIndexOf(k) > i ? k + '-cu' : k); // con vẽ lại dùng hình cuối, hình cũ giữ chỗ để các ô sau không lệch
const CROPS = {
  dau: { t: 'Dâu',  c: '#E8342A', cost: 10, s: 30,  f: 5 },
  cam: { t: 'Cam',  c: '#F28A1A', cost: 20, s: 180, f: 14 },
  nho: { t: 'Nho',  c: '#7A3AC8', cost: 45, s: 900, f: 45 },
};
const ADULT = 5, MAXLV = 20, EGGS = 3, PLOTS = 6;
const ISLE_COST = [0, 200, 500, 1000, 1800, 3000, 4500, 6500];
const eggPrice = 150, breedPrice = 200;
const hatchSec = k => els(k).length > 1 ? 90 : 40;
const feedCost = lv => 1 + Math.floor(lv / 2);
const feedsPer = lv => lv < ADULT ? 3 : 4;
const goldPerMin = d => Math.round((4 + 2 * d.lv) * (els(d.k).length > 1 ? 1.6 : 1));
const goldCap = d => goldPerMin(d) * 60;
const stats = (k, lv) => {
  const [a, b = a] = els(k), m = i => E[a].st[i] * .6 + E[b].st[i] * .4, hy = a !== b ? 1.04 : 1;
  return { hp: Math.round(m(0) * 1.6 * (1 + CB.cap.mau * (lv - 1)) * hy), atk: Math.round(m(1) * (1 + CB.cap.danh * (lv - 1)) * hy), def: Math.round(m(2)), spd: Math.round(m(3)) };
};
const mult = (el, k) => els(k).reduce((m, e) => m * (BEATS[el] === e ? 1.5 : BEATS[e] === el ? .75 : 1), 1);
// Trạng thái mỗi hệ gây ra: [tên, mô tả, số lượt, tỉ lệ khi dùng chiêu thường]. Chiêu cuối luôn gây, riêng đóng băng là 65%.
const FXS = {
  lua: ['Cháy', 'mất 6% máu mỗi lượt', 3, .35], bang: ['Đóng băng', 'mất một lượt', 1, .14], cay: ['Trói', 'sức đánh giảm 25%', 2, .4], dat: ['Vỡ giáp', 'phòng thủ giảm 45%', 3, .4],
  sam: ['Giật', 'mất 30 nộ khí', 0, .5], nuoc: ['Ướt', 'Sấm và Băng đánh đau thêm 30%', 3, .55], quang: ['Lóa', 'đòn kế có 35% trượt', 2, .35], am: ['Nguyền', 'nhận thêm 15% sát thương', 2, .4],
};
const moves = k => {
  const [a, b] = els(k);
  return [
    { n: E[a].sk, el: a, p: .74, cd: 1, sk: 1 },
    b ? { n: E[b].sk, el: b, p: .74, cd: 1, sk: 1 } : { n: 'Gầm', el: null, p: 0, cd: 3, buff: 1 },
    { n: 'Cào', el: null, p: .52, cd: 0 },
    { n: E[a].ul, el: a, p: 1.45, cd: 0, sk: 1, ult: 1 },
  ];
};
// 10 bậc đấu máy: [cấp, đội]. Giữ rồng của từng bậc cũ, thêm bạn cho đủ dần tới 6
const TIERS = [
  [5, ['cay']], [6, ['bang', 'nuoc']], [7, ['dat', 'lua', 'cay']], [9, ['bang-cay', 'sam', 'dat-cay']], [10, ['quang-cay', 'nuoc-bang', 'lua-sam', 'dat']],
  [12, ['dat-lua', 'sam-nuoc', 'cay-lua', 'quang-lua']], [13, ['bang-quang', 'dat-nuoc', 'am-cay', 'sam', 'nuoc-bang']], [15, ['sam-bang', 'quang-lua', 'dat-am', 'bang-dat', 'nuoc-lua', 'lua-sam']], [17, ['am-sam', 'nuoc-quang', 'lua-am', 'dat-quang', 'dat-sam', 'am-nuoc']], [20, ['am', 'am-quang', 'sam-quang', 'dat-quang', 'cay-sam', 'quang-lua']],
];
const tierGold = n => 120 + 60 * n;

// ---------- Vượt ải: 8 đảo, mỗi đảo 4 ải và một trùm bị Sương Đen ám
const CAM = [
  ['cay', 'am-cay', 'Dây leo độc đang siết chặt khu rừng. Độc Đằng canh giữ cây cổ thụ.'],
  ['nuoc', 'am-nuoc', 'Nước hồ sen hóa đen. Có thứ gì đó thức dậy dưới vực sâu.'],
  ['lua', 'lua-am', 'Núi lửa phun khói tím. Hắc Hỏa đang nuốt dần ngọn lửa đỏ.'],
  ['bang', 'am-bang', 'Bão tuyết không chịu dứt. Hồn băng lang thang trên đỉnh núi.'],
  ['dat', 'dat-am', 'Cổng đá bị phong ấn. Hắc Diệu chặn mọi lối vào hẻm núi.'],
  ['sam', 'am-sam', 'Sét đen giáng xuống tháp suốt đêm ngày.'],
  ['quang', 'am-quang', 'Mặt trời trên đền đã bị che khuất.'],
  ['am', 'am', 'Nơi Sương Đen sinh ra. Dạ Ảnh đang chờ bạn.'],
];
const stageNo = (i, j) => i * 5 + j;
// ---------- Vượt ải 6v6. Số địch tăng dần theo đảo, trùm có quân đi kèm từ đảo 2
const SODICH = [[1, 1, 2, 2, 0], [3, 3, 4, 4, 2], [3, 4, 4, 4, 2], [5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [6, 6, 6, 6, 4], [6, 6, 6, 6, 4], [6, 6, 6, 6, 4]];
// Sức của từng ải so với rồng cùng cấp của người chơi, chỉnh bằng mô phỏng (cong-cu/gia-lap.js)
const SUC = CB.doKho.ai;
const SUCTA = CB.doKho.tinhAnh;
// Luật của từng đảo, áp dụng cho cả hai bên, từ ải 2 trở đi
const VUNG = {
  cay: ['Rừng chữa lành', 'Cuối vòng, con yếu nhất mỗi bên hồi 5% máu'], nuoc: ['Nước cuốn Nộ', 'Vòng 3, 6, 9: con nhiều Nộ nhất mỗi bên mất 1 Nộ'], lua: ['Dung nham', 'Cứ 3 vòng, dung nham chảy qua một cột đã báo trước và gây Cháy'], bang: ['Giáp băng', 'Vào trận ai cũng có khiên 8%. Khiên vỡ thì phản lại một ít sát thương'],
  dat: ['Vách đá', 'Hàng trước nhận ít hơn 10% sát thương, hàng sau đánh mạnh hơn 5%'], sam: ['Sét rình rập', 'Con ra đòn cuối cùng mỗi vòng bị sét đánh mất 5% máu'], quang: ['Thời gian đảo chiều', 'Vòng chẵn, con chậm nhất đi trước'], am: ['Sương nuốt sức sống', 'Mọi lượng hồi máu giảm một nửa'],
};
// Trùm đảo: giai đoạn 2 khi còn dưới 65% máu, giai đoạn 3 khi còn dưới 30%. don: tuyệt kỹ đánh cả đội, báo trước một vòng, lặp lại sau 3 vòng
const LINH = (a, b) => [{ k: a, mau: .5, danh: .6 }, { k: b, mau: .5, danh: .6 }];
const TRUM = {
  'am-cay': { pha: [{ moc: .65, ten: 'Dây leo trỗi dậy', loi: 'Dây leo gọi thêm hai con giúp sức', goi: LINH('quang-cay', 'dat-cay') }, { moc: .3, ten: 'Vườn độc nở rộ', loi: 'Vòng sau độc phun cả đội. Hãy dựng khiên', don: { ten: 'Bão gai độc', p: .55, kem: [['tt', 'doc', 1, 2]] } }], cach: 'Thanh tẩy độc, và hạ nhanh trước khi độc chồng lớp' },
  'am-nuoc': { pha: [{ moc: .65, ten: 'Xúc tu trồi lên', loi: 'Hai lính nước chắn hàng trước', lam: [['rutnhieu', 1, 2]], goi: LINH('dat-nuoc', 'sam-nuoc') }, { moc: .3, ten: 'Vực thẳm gọi', loi: 'Vòng sau đánh cả đội rất mạnh. Hạ lính để đòn yếu đi', don: { ten: 'Vực thẳm gọi', p: .85, quan: 1 } }], cach: 'Dùng Chiêu sớm kẻo bị rút Nộ, hạ lính trước vòng cuối' },
  'lua-am': { pha: [{ moc: .65, ten: 'Lửa đen bùng cháy', loi: 'Hắc Hỏa tự châm lửa, đánh mạnh thêm', danh: .15, lam: [['no', 2, 'minh']] }, { moc: .3, ten: 'Tro tàn', loi: 'Vòng sau lửa phủ cả đội', don: { ten: 'Biển lửa đen', p: .65, kem: [['tt', 'chay', 1]] } }], cach: 'Mang rồng Nước, giữ Chiêu thanh tẩy cho vòng cuối' },
  'am-bang': { pha: [{ moc: .65, ten: 'Áo giáp hồn băng', loi: 'Trùm dựng khiên lớn', lam: [['khien', 1, 'minh']], goi: LINH('bang-dat', 'nuoc-bang') }, { moc: .3, ten: 'Đông cứng', loi: 'Vòng sau có thể đóng băng cả đội', don: { ten: 'Hơi thở vĩnh cửu', p: .55, kem: [['tt', 'bang', .35]] } }], cach: 'Đánh nhiều đòn nhỏ để phá khiên, rải đội để không bị đóng băng hết' },
  'dat-am': { pha: [{ moc: .65, ten: 'Ẩn mình', loi: 'Hắc Diệu né hai đòn kế tiếp', lam: [['ne', 2]], goi: LINH('dat-quang', 'dat-lua') }, { moc: .3, ten: 'Mưa dao đá', loi: 'Vòng sau dao đá rơi khắp sân', don: { ten: 'Mưa dao đá', p: .8, kem: [['tt', 'vogiap', .5]] } }], cach: 'Dùng đòn thường để phá né, để dành Chiêu cho sau đó' },
  'am-sam': { pha: [{ moc: .65, ten: 'Tụ sét', loi: 'Hắc Lôi cướp Nộ và nhanh hơn', danh: .1, lam: [['rutnhieu', 1, 3], ['no', 2, 'minh']] }, { moc: .3, ten: 'Sấm đen', loi: 'Vòng sau sét đánh cả đội', don: { ten: 'Sấm đen diệt thế', p: .85, kem: [['rut', 1]] } }], cach: 'Có khiên hoặc Khiêu khích khi sét sắp đánh' },
  'am-quang': { pha: [{ moc: .65, ten: 'Bán thực', loi: 'Mặt trời khuất một nửa, hai bóng xuất hiện', goi: LINH('sam-quang', 'bang-quang') }, { moc: .3, ten: 'Toàn thực', loi: 'Vòng sau trời tối hẳn, cả đội có thể bị Câm lặng', don: { ten: 'Nhật thực toàn phần', p: .7, quan: 1, kem: [['tt', 'cam', .6]] } }], cach: 'Dùng hết Chiêu trước khi trời tối, hạ bóng để đòn yếu đi' },
  am: { pha: [{ moc: .65, ten: 'Sương Đen tràn ra', loi: 'Dạ Ảnh gọi hai bóng ma và hút Nộ', lam: [['rutnhieu', 1, 2]], goi: LINH('am-sam', 'am-bang') }, { moc: .3, ten: 'Đêm vĩnh hằng', loi: 'Vòng sau bóng tối nuốt cả đội', danh: .1, don: { ten: 'Đêm vĩnh hằng', p: .9, quan: 1 } }], cach: 'Mang rồng Ánh sáng, hạ bóng ma trước rồi dồn sức' },
};
const stageFoe = (i, j) => {
  const [e, boss] = CAM[i], n = stageNo(i, j), lv = Math.min(20, 5 + Math.round(n * .38)), so = SODICH[i][j], m = SUC[i][j], P = BASE.filter(k => els(k).includes(e) && k !== boss && (i > 5 || !els(k).includes('am'))), t = [];
  const lay = V => { for (let s = 0; s < P.length; s++) { const k = P[(i * 7 + j * 2 + s) % P.length]; if (!t.includes(k) && (!V || V.includes(KN[k].vai))) return t.push(k); } };
  if (j === 4) { for (const V of [['hotro'], ['dodon', 'dausi'], ['phapsu', 'khongche'], ['satthu', 'dausi']].slice(0, so)) t.length < so && (lay(V) || lay()); const q = t.map(k => ({ k, lv: lv - 1, mau: m * .75, danh: m * .75 })), sau = [3, 5], tr = [0, 2]; q.forEach(x => { x.o = VAI[KN[x.k].vai].hang ? sau.shift() ?? tr.shift() : tr.shift() ?? sau.shift(); }); return { lv, boss: true, vung: e, t: [boss, ...t], u: [{ k: boss, lv, o: 1, mau: 1.9 * m, danh: .85 * m, khang: .5, lan: 2, trum: TRUM[boss] }, ...q] }; }
  for (const V of [null, ['dodon', 'dausi'], ['hotro', 'phapsu'], ['satthu', 'dausi'], ['khongche', 'phapsu'], null]) if (t.length < so) lay(V) || lay();
  return { lv, vung: j ? e : null, t, u: T6.xepDoi(t.map(k => ({ k, lv, mau: m, danh: m }))) };
};
const stageGift = (i, j) => { const n = stageNo(i, j); return j === 4 ? { gold: 300 + 60 * n, gem: 4 + i } : { gold: 80 + 25 * n, fruit: 6 + n }; };
const FAST = 10, GUC2 = 2;
// Ải tinh anh: 32 ải thường đánh lại với đủ 6 địch, mạnh hơn. Mở khi đã giải cứu đảo
const tinhAnh = (i, j) => { const f = stageFoe(i, j), e = CAM[i][0], P = BASE.filter(k => els(k).includes(e)), t = [...f.t]; for (let s = 0; t.length < 6; s++) { const k = P[(i * 3 + j * 5 + s) % P.length]; if (!t.includes(k)) t.push(k); } const lv = Math.min(20, f.lv + 3), m = SUCTA[i]; return { lv, vung: e, t, u: T6.xepDoi(t.map(k => ({ k, lv, mau: m, danh: m }))) }; };
const quaTA = (i, j) => ({ gold: 250 + 40 * stageNo(i, j), gem: 1, tc: j === 3 ? 1 : 0 });
// Tháp rồng: máu giữ nguyên giữa các tầng, tầng chia hết cho 5 có trùm và là mốc dừng chân
const NGAU = n => { let h = (n * 7919 + 13) >>> 0; return m => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) % m; }; };
const thapFoe = n => { const r = NGAU(n), lv = Math.min(20, 5 + Math.floor(n * .6)), so = n % 5 ? Math.min(5, 2 + Math.floor(n / 8)) : Math.min(4, 1 + Math.floor(n / 10)), them = Math.max(0, n - CB.doKho.thapTuTang) * CB.doKho.thapMoiTang, V = [['dodon'], ['phapsu', 'khongche'], ['dausi', 'satthu'], ['hotro'], ['phapsu', 'satthu']], t = []; for (let q = 0; q < so; q++) { const P = BK.slice(0, 54).filter(k => V[q].includes(KN[k].vai) && !t.includes(k)); t.push(P[r(P.length)]); } const m = SUCTHAP[0] + them, d = SUCTHAP[1] + them, u = T6.xepDoi(t.map(k => ({ k, lv, mau: m, danh: d })));
  if (n % 5 === 0) { const b = Object.keys(TRUM)[(n / 5 - 1) % 8], dung = new Set([1]); u.forEach(x => { if (dung.has(x.o)) x.o = [0, 2, 4, 3, 5].find(o => !dung.has(o) && !u.some(y => y !== x && y.o === o)); dung.add(x.o); }); u.unshift({ k: b, lv, o: 1, mau: 1.7 + them, danh: .8 + them, khang: .4, lan: 2, trum: { pha: TRUM[b].pha.slice(1) } }); return { lv, boss: true, vung: els(b)[1] || 'am', t: [b, ...t], u }; }
  return { lv, vung: null, t, u }; };
// Trùm Ác mộng: mở khi đã giải cứu đảo, ba cấp. Cả đội cấp 20, có Tinh thông. SUCAC chỉnh bằng mô phỏng (cong-cu/gia-lap.js)
const AC = [['I', 'đội 3 sao, đã học Tinh thông', 3, 3, { gold: 3000, tc: 3 }, 200], ['II', 'đội 5 sao', 5, 3, { gold: 5000, tc: 5 }, 300], ['III', 'đội bậc +', 5, 5, { gold: 8000, tc: 8, gem: 10 }, 450]];
const SUCAC = CB.doKho.acMong;
const acMong = (i, c, m = SUCAC[c][i]) => { const [e, boss] = CAM[i], f = stageFoe(i, 4), P = BASE.filter(k => els(k).includes(e) && k !== boss && !f.t.includes(k)), t = f.t.slice(1); for (const V of [['dodon', 'dausi'], ['hotro'], ['phapsu', 'khongche'], ['satthu', 'dausi']]) if (t.length < 4) { const k = P.find(k => !t.includes(k) && V.includes(KN[k].vai)) || P.find(k => !t.includes(k)); if (k) t.push(k); }
  const q = { kc: AC[c][2], kn: AC[c][3], ac: m, lv: 20 }, tr = [0, 2], sau = [4, 3, 5]; return { lv: 20, boss: true, ac: c + 1, vung: e, t: [boss, ...t], u: [{ k: boss, o: 1, mau: 1.9 * m, danh: .85 * m, khang: .5, lan: 2, trum: TRUM[boss], ...q }, ...t.map(k => ({ k, o: VAI[KN[k].vai].hang ? sau.shift() ?? tr.shift() : tr.shift() ?? sau.shift(), mau: .8 * m, danh: .8 * m, ...q }))] }; };
const SUCTHAP = CB.doKho.thap;
const quaThap = n => n % 5 ? { gold: 100 + 15 * n } : { gold: 300 + 20 * n, gem: 2, tc: n > 30 ? 2 : 1 };
// Thử thách theo hệ: mỗi ngày một hệ, chỉ rồng mang hệ đó được ra trận
const THU = [['Dễ', 7, 4, CB.doKho.thuThach[0], { gold: 200 }], ['Vừa', 12, 5, CB.doKho.thuThach[1], { gold: 450, fruit: 15 }], ['Khó', 18, 6, CB.doKho.thuThach[2], { gold: 900, gem: 2, tc: 1 }]];
const thuFoe = (e, j, hat) => { const [, lv, so, m] = THU[j], r = NGAU(hat * 3 + j), kh = EK.find(x => BEATS[e] === x) || EK[0], t = [], V = [['dodon', 'dausi'], ['phapsu', 'khongche'], ['dausi', 'satthu'], ['hotro'], ['khongche', 'phapsu'], ['satthu', 'dausi']]; for (let q = 0; q < so; q++) { let P = BASE.filter(k => V[q].includes(KN[k].vai) && !t.includes(k) && (q % 2 || els(k).includes(kh))); if (!P.length) P = BASE.filter(k => V[q].includes(KN[k].vai) && !t.includes(k)); t.push(P[r(P.length)]); } return { lv, vung: e, t, u: T6.xepDoi(t.map(k => ({ k, lv, mau: m, danh: m }))) }; };
// Trùm cuối tuần: 3 lượt mỗi vòng, tuyệt kỹ ở vòng 3 và vòng 6
const TK = { lua: ['Hỏa ngục', [['tt', 'chay', 1]]], sam: ['Lôi đình', [['rut', 1]]], am: ['Hố đen', [['rut', 1]]], bang: ['Kỷ băng', [['tt', 'bang', .3]]], dat: ['Địa chấn', [['tt', 'vogiap', .6]]], quang: ['Thiên phạt', [['tt', 'loa', .6]]], nuoc: ['Sóng thần', [['tt', 'cham', 1]]], cay: ['Rừng nổi giận', [['tt', 'doc', 1, 1]]] };
const CUONG = CB.doKho.cuong; // Cự Long nổi cuồng sau khi bị hạ lần đầu: nhân máu, nhân sức đánh
const trumTuan = (k, lv, hp, cn) => ({ k, lv, o: 1, mau: RAID_HP * RAID_MAU[k] * (cn ? CUONG[0] : 1), danh: RAID_DANH * (cn ? CUONG[1] : 1), ...(cn ? { kc: 5, kn: 5, ac: 1 } : {}), khang: .5, lan: 3, no: 2, hp, trum: { pha: [], don: { ten: TK[k][0], p: .6, kem: TK[k][1], v: 3, lai: 3 } } });
// ---------- Nhiệm vụ mỗi ngày: [mã đếm, mô tả, số lần, thưởng, nơi làm]
const DQ = [['harvest', 'Thu hoạch 6 ô đất', 6, { gold: 120 }, 'farm'], ['feed', 'Cho rồng ăn 10 lần', 10, { gold: 150 }, 'top'], ['collect', 'Thu vàng từ rồng 6 lần', 6, { fruit: 10 }, 'dao'], ['win', 'Thắng 2 trận bất kỳ', 2, { gem: 1 }, 'dau'], ['stage', 'Vượt một ải', 1, { fruit: 15 }, 'dock'], ['breed', 'Lai rồng một lần', 1, { gold: 150 }, 'lai'], ['chieu', 'Dùng 5 Chiêu', 5, { fruit: 12 }, 'dau'], ['ha', 'Hạ gục 10 rồng đối thủ', 10, { gold: 160 }, 'dau'], ['hatch', 'Đón một rồng mới nở', 1, { gold: 120 }, 'eggs'], ['plant', 'Trồng 6 ô đất', 6, { fruit: 8 }, 'farm'], ['sea', 'Gửi một chuyến ra khơi', 1, { fruit: 12 }, 'sea'], ['buy', 'Mua một quả trứng', 1, { fruit: 12 }, 'market']];
const LOGIN = [{ gold: 150 }, { fruit: 15 }, { gem: 2 }, { gold: 400 }, { fruit: 35 }, { gem: 3 }, { gem: 8, gold: 500 }];
// ---------- Mã rồng: 3 con (giống 6 bit, cấp 5 bit) và 7 bit kiểm tra, viết bằng 8 ký tự. Không đổi thứ tự giống trong B.
const AB = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const codeSum = b => { let h = 5; for (const x of b) h = (h * 33 + x + 7) % 1021; return h % 128; };
const toCode = t => {
  const b = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) b.push(v >> i & 1); };
  for (let i = 0; i < 3; i++) { put(t[i] ? BK.indexOf(t[i].k) : 63, 6); put(t[i] ? t[i].lv : 0, 5); } put(codeSum(b), 7);
  let o = ''; for (let i = 0; i < 40; i += 5) o += AB[parseInt(b.slice(i, i + 5).join(''), 2)]; return o.slice(0, 4) + '-' + o.slice(4);
};
const fromCode = s => {
  const u = String(s).normalize('NFC'), re = /([2-9A-HJ-NP-Z]{4})[\s-]?([2-9A-HJ-NP-Z]{4})(?![2-9A-Z])/gi; let m, ok = null;
  while ((m = re.exec(u))) {
    const b = [...(m[1] + m[2]).toUpperCase()].flatMap(c => [4, 3, 2, 1, 0].map(i => AB.indexOf(c) >> i & 1)), n = (a, l) => parseInt(b.slice(a, a + l).join(''), 2);
    if (n(33, 7) === codeSum(b.slice(0, 33))) { const t = [0, 1, 2].map(i => ({ k: BK[n(i * 11, 6)], lv: n(i * 11 + 6, 5) })).filter(d => d.k && d.lv >= ADULT && d.lv <= MAXLV); if (t.length) ok = { t, code: (m[1] + '-' + m[2]).toUpperCase(), name: (u.slice(0, m.index).split(/[:\n]/).pop() || '').replace(/[^\p{L}\p{N} ]/gu, ' ').trim().slice(0, 14) }; }
    re.lastIndex = m.index + 1;
  }
  return ok;
};

// ---------- Mã đội 6 con: mỗi ô 8 bit giống (255 là ô trống) và 5 bit cấp (21, 22 là cấp 20 đã thức tỉnh nhánh a, b), thêm 12 bit kiểm tra, viết bằng 18 ký tự. Không đổi thứ tự giống trong B
const codeSum6 = b => { let h = 7; for (const x of b) h = (h * 131 + x + 11) % 1000003; return h % 4096; };
const toCode6 = t => { const b = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) b.push(v >> i & 1); }; for (let o = 0; o < 6; o++) { const d = t.find(x => x.o === o); put(d ? BK.indexOf(d.k) : 255, 8); put(d ? d.th === 'a' ? 21 : d.th === 'b' ? 22 : d.lv : 0, 5); } put(codeSum6(b), 12); let s = ''; for (let i = 0; i < 90; i += 5) s += AB[parseInt(b.slice(i, i + 5).join(''), 2)]; return s.match(/.{6}/g).join('-'); };
const tenMa = (u, i) => (u.slice(0, i).split(/[:\n]/).pop() || '').replace(/[^\p{L}\p{N} ]/gu, ' ').trim().slice(0, 14);
const fromCode6 = s => { const u = String(s).normalize('NFC'), re = /([2-9A-HJ-NP-Z]{6})[\s-]?([2-9A-HJ-NP-Z]{6})[\s-]?([2-9A-HJ-NP-Z]{6})(?![2-9A-Z])/gi; let m, ok = null; while ((m = re.exec(u))) { const c = [m[1], m[2], m[3]].map(x => x.toUpperCase()), b = [...c.join('')].flatMap(x => [4, 3, 2, 1, 0].map(i => AB.indexOf(x) >> i & 1)), n = (a, l) => parseInt(b.slice(a, a + l).join(''), 2); if (n(78, 12) === codeSum6(b.slice(0, 78))) { const t = [0, 1, 2, 3, 4, 5].map(o => { const k = BK[n(o * 13, 8)], v = n(o * 13 + 8, 5), th = v > 20 && THUC[k] ? 'ab'[v - 21] : undefined; return { k, lv: v > 20 ? 20 : v, o, ...(th ? { th } : {}) }; }).filter(d => d.k && d.lv >= ADULT && d.lv <= MAXLV); if (t.length) ok = { t, code: c.join('-'), name: tenMa(u, m.index) }; } re.lastIndex = m.index + 1; } if (ok) return ok;
  // Mã 8 ký tự của trận 3 đấu 3 cũ: ba con tự xếp vào ô theo vai
  const o = fromCode(u); return o && { ...o, t: T6.xepDoi(o.t) }; };

// ---------- Đồ trang trí, xếp theo thứ tự hình trong img/trang-tri.webp (6 cột): [tên, giá, độ đẹp, hệ yêu thích]
const DEC = [
  ['Cây anh đào', { gold: 300 }, 3, 'cay'], ['Cây dừa', { gold: 200 }, 2, 'nuoc'], ['Cây thông Noel', { gold: 800 }, 6, 'bang'], ['Người tuyết', { gold: 400 }, 4, 'bang'], ['Hộp quà', { gold: 250 }, 2, null], ['Dây đèn lồng', { gold: 500 }, 4, 'lua'],
  ['Cổng rồng', { gold: 1200 }, 8, 'dat'], ['Tượng rồng vàng', { gem: 15 }, 15, 'quang'], ['Đài phun nước', { gold: 1500 }, 9, 'nuoc'], ['Nhà nấm', { gold: 900 }, 6, 'cay'], ['Lều hội', { gold: 700 }, 5, null], ['Lâu đài cát', { gold: 600 }, 5, 'dat'],
  ['Hồ sen', { gold: 1000 }, 7, 'nuoc'], ['Cụm thạch anh', { gold: 1100 }, 7, 'am'], ['Đài lửa', { gold: 650 }, 5, 'lua'], ['Cột sét', { gold: 850 }, 6, 'sam'], ['Luống hoa trái tim', { gold: 450 }, 4, 'quang'], ['Cầu vồng', { gem: 8 }, 10, 'quang'],
  ['Cối xay gió', { gold: 800 }, 6, 'sam'], ['Trống hội', { gold: 550 }, 4, 'dat'], ['Bàn dã ngoại', { gold: 350 }, 3, null], ['Cột thiên thần', { gem: 10 }, 11, 'quang'], ['Tượng Cự Long', null, 25, 'am'],
  ['Chậu mai vàng', null, 9, 'cay'], ['Mâm bánh chưng', null, 8, 'dat'], ['Cây nêu ngày Tết', null, 10, 'sam'], ['Cổng hoa đào', null, 12, 'lua'],
];
// Vùng được đặt đồ: [tâm x, tâm y, rộng, cao, số món tối đa]
const DZ = { chinh: [945, 915, 330, 210, 14], bang: [255, 401, 205, 112, 10], lua: [947, 381, 197, 112, 10], quang: [1634, 404, 168, 100, 10], cay: [256, 1020, 201, 108, 10], sam: [1640, 998, 197, 104, 10], nuoc: [255, 1638, 194, 87, 10], dat: [944, 1629, 190, 104, 10], am: [1636, 1613, 194, 104, 10] };
// Tâm đảo ở bản đồ cũ, dùng để dời đồ trang trí đã đặt sang bản đồ mới
const DZ1 = { chinh: [950, 740, 310, 200], lua: [950, 324, 225, 150], bang: [365, 334, 225, 150], cay: [265, 774, 225, 150], dat: [950, 1254, 225, 150], sam: [1640, 779, 225, 150], nuoc: [365, 1224, 225, 150], quang: [1550, 334, 225, 150], am: [1555, 1214, 225, 150] };
// ---------- Thời tiết: mỗi 15 phút một kiểu, ai mở game cùng lúc cũng thấy giống nhau
const WX = [['lua', 'Nắng gắt'], ['nuoc', 'Mưa rào'], ['bang', 'Tuyết rơi'], ['cay', 'Gió ngàn'], ['dat', 'Gió cát'], ['sam', 'Giông tố'], ['quang', 'Cầu vồng'], ['am', 'Sương tím']], WXT = 900000;
const wxh = n => { let h = (n % 1000003) * 2654435761 % 4294967296; h = (h ^ (h >>> 13)) >>> 0; return h % 8; };
const wxAt = n => { const a = wxh(n); return a === wxh(n - 1) ? (a + 3) % 8 : a; };
// ---------- Ra khơi: [tên, số phút, tổng sức cần, phần thưởng, hệ hợp, có mảnh bản đồ]
const SEA = [['Vịnh San Hô', 10, 12, { gold: 160, fruit: 8 }, 'nuoc', 0], ['Eo Biển Sương', 60, 25, { gold: 620, fruit: 25, gem: 1 }, 'am', 1], ['Đảo Kho Báu', 240, 40, { gold: 1800, fruit: 60, gem: 4 }, 'dat', 1], ['Mắt Bão', 480, 55, { gold: 3600, fruit: 110, gem: 8 }, 'sam', 1]];
const PIECES = 4;
const seaScore = (r, ds) => ds.reduce((s, d) => s + d.lv + (els(d.k).includes(SEA[r][4]) ? 5 : 0), 0);
const seaRate = (r, ds) => Math.max(.4, Math.min(1.5, seaScore(r, ds) / SEA[r][2]));
// ---------- Trùm cuối tuần: mở thứ Sáu đến Chủ nhật, máu giữ nguyên giữa các lượt đánh
const RAID = ['lua', 'sam', 'am', 'bang', 'dat', 'quang', 'nuoc', 'cay'], RAID_HP = CB.doKho.trumMau, RAID_DANH = CB.doKho.trumDanh, RAID_R = 8, RAID_MAU = CB.doKho.trumHe, RAID_TRY = 3;
const RAID_GIFT = [[.2, { gold: 500 }], [.4, { fruit: 40 }], [.6, { gem: 5 }], [.8, { gold: 1500 }], [1, { gem: 12 }]];
let WXE = null; // hệ đang được thời tiết tiếp sức
