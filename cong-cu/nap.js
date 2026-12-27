// Nạp luật game vào Node, không cần trình duyệt. Dùng chung cho mọi công cụ trong thư mục này
const fs = require('fs'), path = require('path'), vm = require('vm'), G = path.join(__dirname, '..');
const doc = ['can-bang.js', 'data.js', 'ky-nang.js', 'tran6.js', 'su-kien.js', 'giai-dau.js'].filter(f => fs.existsSync(path.join(G, f))).map(f => fs.readFileSync(path.join(G, f), 'utf8')).join('\n');
const ten = ['CB', 'B', 'BK', 'BASE', 'CK', 'CUS', 'EK', 'E', 'els', 'mult', 'stats', 'KN', 'VAI', 'TT', 'SO', 'THUC', 'coThuc', 'MOC', 'NEN6', 'T6', 'CAM', 'TRUM', 'RAID', 'RAID_R', 'stageFoe', 'tinhAnh', 'acMong', 'thapFoe', 'thuFoe', 'trumTuan', 'TIERS', 'SUC', 'SUCAC', 'he6', 'bac6', 'kn6', 'theTT', 'heTT', 'theThuc', 'mocCua', 'taMoc', 'taChieu', 'taNoiTai', 'diemTT', 'dungTT', 'SK', 'GD'];
module.exports = vm.runInNewContext(doc + `;({${ten.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(',')}})`, { console, Math, Date });
