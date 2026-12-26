# Hệ thống sức mạnh

Tài liệu thiết kế ngắn. Mọi con số nằm ở [`can-bang.js`](../can-bang.js); kết quả giả lập ở [`ket-qua-can-bang.md`](ket-qua-can-bang.md).

## Lúc bắt đầu đã có gì

Đọc hết mã và chạy thử nhánh `main` (bff99fb) thì thấy phần khung đã có sẵn:

| Phần | Đã có trên `main` | Còn thiếu so với yêu cầu |
| --- | --- | --- |
| Độ hiếm | Nền ×1 / 1,04 / 1,08 / 1,13 / 1,19 / 1,26 | Đường cong lên, chưa tuyến tính |
| Sao | 5 sao, mỗi sao +3%, có giao diện, chi phí, lưu | Chưa nhìn thấy cả con đường phía trước |
| Bậc + và ++ | Mỗi bậc +8%, vòng sáng sau lưng | Như trên |
| Tinh thông | Chiêu và nội tại 5 cấp, 244 mốc | Mở mốc chỉ hiện một màn chung; trong trận chỉ hiện chữ |
| Cân bằng | Chỉ số rải ở 4 tệp | Chưa có tệp config, script và bảng kết quả trong repo |

Vì vậy nhánh này **không viết lại từ đầu** mà giữ khung cũ (cũng là cách an toàn nhất cho bản lưu cũ) và làm nốt cột bên phải.

## Công thức

```
sức mạnh = nền độ hiếm × (1 + 3% × sao) × (1 + 8% × bậc) × (1 + 5% nếu thức tỉnh) × hệ số riêng
```

Nhân cho cả máu lẫn sức đánh. Tinh thông không nằm ở đây mà làm chính kỹ năng mạnh lên.

- **Nền độ hiếm** tăng đều một bước mỗi bậc, từ Cơ bản tới Thần thoại. Rồng ra sau thuộc độ hiếm cao hơn nên mạnh hơn khi đầu tư như nhau.
- **Hệ số riêng** (`CB.rieng`) bù cho bộ kỹ năng mạnh yếu khác nhau, để mỗi con đứng đúng trên đường của độ hiếm mình. Người chơi không thấy số này.
- **Bậc** có cho mọi độ hiếm: Thần thoại → Thần thoại+ → Thần thoại++, Hiếm → Hiếm+ → Hiếm++... Cần đủ 5 sao và cấp 20.

### Vì sao cho rồng cơ bản đầu tư cao vượt rồng hiếm chưa nâng

5 sao và bậc ++ cộng lại lớn hơn khoảng cách giữa Cơ bản và Thần thoại. Có chủ ý: con rồng đầu tiên người chơi yêu thích không bị bỏ xó. Nhưng khi đầu tư **ngang nhau** thì độ hiếm cao hơn luôn hơn, nên vẫn có lý do săn rồng mới.

## Chi phí

| Bước | Vàng | Tinh thể Sương | Hoặc |
| --- | --- | --- | --- |
| Sao 1 → 5 | 500, 1.000, 2.000, 3.500, 5.000 | 1, 2, 3, 4, 5 | Một rồng trùng giống thay toàn bộ tinh thể |
| Bậc + | 10.000 | 8 | Mỗi rồng trùng giống thay 2 tinh thể |
| Bậc ++ | 25.000 | 14 | Như trên |
| Học Tinh thông 1 → 5 | 200, 400, 800, 1.200, 2.000 | 0 | Tốn 1 điểm mỗi cấp |

## Tinh thông

- 7 điểm khi đạt cấp 20, mỗi bậc thêm 1, tối đa 9. Có 10 cấp để học nên luôn phải chọn hướng.
- Mỗi cấp +8% cho các con số của kỹ năng. Nội tại không có con số thì +1,5% máu và sức đánh.
- Cấp 3 và cấp 5 mở một hiệu ứng riêng của từng con. Lời mô tả trong game viết ra từ dữ liệu nên luôn khớp số thật.

### Hiệu ứng khi đạt mốc

Mỗi hệ một kiểu, ghép từ tranh hiệu ứng đã vẽ sẵn trong game (`fx/`, `hu/`, `vong/`). Không vẽ lại rồng. Ba chỗ dùng:

1. **Lúc mở mốc:** cảnh riêng của hệ quanh con rồng. Cấp 5 lớn hơn cấp 3.
2. **Mốc kích hoạt trong trận:** ký hiệu và hạt của hệ bùng lên ở con đó, kèm tên mốc.
3. **Chiêu đã học cấp 5:** có thêm lớp hiệu ứng mở màn, nhìn là biết đã luyện tới đỉnh.

## Bản lưu

Rồng lưu thêm `sa` (sao), `bc` (bậc), `kc` (cấp Chiêu), `kn` (cấp nội tại). Bản lưu cũ không có bốn ô này thì coi là 0, không cần chuyển đổi và không mất gì. Mã đội 18 và 32 ký tự cũ vẫn đọc được.

## Công cụ

| Lệnh | Việc |
| --- | --- |
| `node cong-cu/dong-goi.js` | Gắn mã phiên bản, ghi `tep.json`. Chạy trước mỗi commit có đổi tệp game |
| `node cong-cu/gia-lap.js` | Giả lập và ghi bảng kết quả |
| `node cong-cu/kiem-tra.js` | Kiểm tra luật trận, bản mô tả, mã đội |

## Quyết định tự chọn khi không hỏi được

1. **Tên tác giả commit.** Lịch sử chỉ có "Claude" nên không lấy được tên từ đó. Dùng tài khoản chủ repo `khanhhungdev1808` với địa chỉ noreply của GitHub.
2. **Giữ hệ thống đã có** thay vì viết mới song song.
3. **Không thêm bậc thứ ba.** Yêu cầu nêu "Thần Thoại, +, ++" và người chơi cũ đang có dữ liệu theo đúng hai bậc này.
