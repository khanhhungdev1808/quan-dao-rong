# Diễn chiêu trong trận

Phần này chỉ là hình, không đổi kết quả trận. Mọi thứ nằm ở `chieu.js`.

- `CH6`: bài diễn của 101 dạng rồng, không hai dạng nào trùng nhau. Mỗi bài gồm `than` (rồng tự cử động), `T` (giây tới lúc trúng), `nang` (hất đối thủ), `m` (các lớp hình), `h` (hình từng nhát của chiêu nhiều nhát).
- `BAI`: các kiểu ra đòn. Mỗi lớp hình là `[kiểu, tranh, cỡ, { tuỳ chọn }]`.
- `THAN`: chín kiểu cử động thân: bay, nhảy dậm, lao qua, biến mất rồi hiện sau lưng địch, xoay, gầm, dậm, giật lùi, múa.
- `DT6`: đánh thường riêng từng con.
- Tranh thêm `#RRGGBB` phía sau thì được nhuộm màu khi tải, nên một tranh dùng được cho nhiều nhánh mà không tốn thêm dung lượng.
- 48 vật phẩm `x/...` nằm chung trong `hu/goi/chieu.webp`, toạ độ ghi ở `goi.js`.

Thêm rồng mới: thêm một dòng vào `CH6` và một dòng vào `DT6`.
