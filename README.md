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
| `data.js` | Danh sách rồng, hệ, độ hiếm, chỉ số |
| `ky-nang.js` | Chiêu, nội tại, thức tỉnh và các số cân bằng |
| `tran6.js` | Luật trận 6v6, không dính tới màn hình |
| `game.js` | Các màn chơi, nút bấm, lưu game |
| `hu.js`, `goi.js` | Hào quang của từng con, bảng cắt các tấm hình ghép |
| `rong.js` | Cử động của rồng |
| `dao.js`, `bay.js`, `hung.js`, `fx.js`, `tt.js` | Đảo, Bay vượt vòng, Hứng quả, hiệu ứng, thời tiết |
| `am.js` | Âm thanh |
| `rong/`, `hu/`, `img/`, `fx/`, `am/` | Hình và âm thanh |

## Lưu game

Tiến trình nằm trong `localStorage` của trình duyệt, ô `quan-dao-rong.v1`, riêng theo từng địa chỉ web. Muốn đổi máy, đổi trình duyệt hoặc đổi địa chỉ: bấm nút **Bản lưu** trên đảo, chép mã rồi dán vào game ở nơi mới.
