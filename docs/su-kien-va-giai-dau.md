# Sự kiện, giải đấu, kinh tế và bản lưu

Mọi con số nằm ở `CB.kinhTe`, `CB.suKien`, `CB.giaiDau` trong `can-bang.js`.

## Nhịp chơi

| Khi nào | Có gì |
| --- | --- |
| Mỗi ngày | 5 trận thắng đầu được thêm vàng theo cả đàn, trận thứ 5 thêm 1 Tinh thể. Chợ phiên bán 2 Tinh thể |
| Thứ Hai tới thứ Năm | Lễ hội hệ, mỗi tuần một hệ, mốc cuối là trứng hệ đó |
| Thứ Sáu tới Chủ nhật | Cự Long |
| Mỗi tuần | Mục tiêu tuần, giải đấu bạn bè |
| Theo lịch | Năm mới, Tết, Trung thu, Giáng sinh. Trong lúc đó lễ hội hệ tạm nghỉ |

Thêm sự kiện: thêm một dòng vào `MUA` trong `su-kien.js`. Quà chưa nhận lúc sự kiện hết hạn được cộng tự động, không mất.

## Giải đấu bạn bè

Không có máy chủ. Cả nhóm dùng chung một đường dẫn chứa mã đội của từng người. Máy nào cũng tự đánh vòng tròn với cùng hạt ngẫu nhiên nên ra cùng một bảng, và xem lại trận nào cũng đúng như đã tính. Bạn bè đổi đội thì phải gửi lại đường dẫn. Mã đội do máy người chơi tự viết ra nên không chống được người cố tình gian lận, đủ dùng cho chơi vui với bạn.

## Bản lưu

Bản chính ở `localStorage`. Bản dự phòng ở IndexedDB: bản mới nhất và 7 ngày gần nhất, cứu được khi nhập nhầm hoặc bản chính hỏng. Xóa dữ liệu trình duyệt thì mất cả hai, nên game nhắc cất tệp hoặc mã ra ngoài mỗi tuần. Muốn tự đồng bộ giữa các máy thì cần một dịch vụ lưu trữ có tài khoản, chưa làm.

## Tải trang

Vào chơi cần tải khoảng 2 MB (trước là 4,1 MB). Ảnh bản đồ nét, đồ trang trí, nền hang và âm thanh tải tiếp phía sau.
