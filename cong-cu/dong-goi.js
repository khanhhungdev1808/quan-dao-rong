// Chạy trước mỗi lần commit có đổi tệp game: node cong-cu/dong-goi.js
// 1. Gắn mã phiên bản ?v= cho tệp js, css trong index.html để trình duyệt không trộn bản cũ với bản mới
// 2. Ghi tep.json, danh sách mã băm mà sw.js dùng để biết tệp nào đã đổi. Quên bước này thì người chơi cũ có thể nhận hình hoặc mã cũ
const fs = require('fs'), path = require('path'), crypto = require('crypto'), G = path.join(__dirname, '..');
const bam = f => crypto.createHash('md5').update(fs.readFileSync(path.join(G, f))).digest('hex').slice(0, 8);
const BO = new Set(['.git', '.github', 'cong-cu', 'docs', 'README.md', '.gitignore', '.nojekyll', 'tep.json', 'sw.js', 'index.html']);
const quet = d => fs.readdirSync(path.join(G, d), { withFileTypes: true }).flatMap(x => { const f = d ? `${d}/${x.name}` : x.name; return !d && BO.has(x.name) ? [] : x.isDirectory() ? quet(f) : [f]; });
const h = path.join(G, 'index.html'), s = fs.readFileSync(h, 'utf8'), thieu = [];
const moi = s.replace(/((?:src|href)=")([\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (m, a, f) => { if (!fs.existsSync(path.join(G, f))) { thieu.push(f); return m; } return `${a}${f}?v=${bam(f)}"`; });
if (thieu.length) { console.error('index.html gọi tệp không có:', thieu.join(', ')); process.exit(1); }
if (moi !== s) fs.writeFileSync(h, moi);
const L = quet('').sort(); fs.writeFileSync(path.join(G, 'tep.json'), JSON.stringify(Object.fromEntries(L.map(f => [f, bam(f)]))));
console.log(`Đã đóng gói ${L.length} tệp`);
