# Quần đảo rồng

Game nuôi rồng và đấu đội hình 6v6, chạy hoàn toàn trên trình duyệt. HTML, CSS và JavaScript thuần: không cần cài thư viện, không cần build, không có máy chủ.

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000. Phải chạy qua máy chủ như trên, mở thẳng `index.html` sẽ không tải được hình rồng.

## Các tệp chính

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Khung trang, thứ tự nạp các tệp |
| `can-bang.js` | **Mọi con số cân bằng sức mạnh**, chi phí, độ khó, mốc Tinh thông |
| `data.js` | Danh sách rồng, hệ, độ hiếm, chỉ số |
| `ky-nang.js` | Chiêu, nội tại, thức tỉnh, lời mô tả |
| `tran6.js` | Luật trận 6v6, không dính tới màn hình |
| `game.js` | Các màn chơi, nút bấm, lưu game |
| `hu.js`, `goi.js` | Hào quang của từng con, bảng cắt các tấm hình ghép |
| `rong.js` | Cử động của rồng |
| `dao.js`, `fx.js`, `tt.js` | Đảo, hiệu ứng, thời tiết |
| `sw.js`, `tep.json` | Giữ sẵn tệp trên máy người chơi, chơi được khi mất mạng |
| `su-kien.js`, `giai-dau.js`, `luu.js` | Lịch sự kiện, giải đấu bạn bè, bản dự phòng |
| `moc-fx.js` | Màn mở mốc, lên bậc, thức tỉnh |
| `cong-cu/` | Công cụ chạy bằng Node: đóng gói, giả lập, kiểm tra |
| `docs/` | Thiết kế hệ thống sức mạnh và kết quả cân bằng |
| `am.js` | Âm thanh |
| `rong/`, `hu/`, `img/`, `fx/`, `am/` | Hình và âm thanh |

## Sau khi sửa

```bash
node cong-cu/kiem-tra.js   # luật trận còn đúng không
node cong-cu/dong-goi.js   # bắt buộc trước khi commit, để người chơi cũ nhận bản mới
```

## Lưu game

Tiến trình nằm trong `localStorage` của trình duyệt, ô `quan-dao-rong.v1`, riêng theo từng địa chỉ web. Muốn đổi máy, đổi trình duyệt hoặc đổi địa chỉ: bấm nút **Bản lưu** trên đảo, chép mã rồi dán vào game ở nơi mới.
