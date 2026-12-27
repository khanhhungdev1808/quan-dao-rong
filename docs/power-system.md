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
sức mạnh = nền độ hiếm × (1 + 3% × sao) × (1 + 8% × bậc) × (1 + thức tỉnh) × (1 + thể chất Tinh thông) × hệ số riêng
```

Nhân cho cả máu lẫn sức đánh. Tinh thông chủ yếu làm chính kỹ năng mạnh lên; phần thể chất chỉ bù cho con lên cấp kỹ năng mà ít lợi.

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
- Mỗi cấp +8% cho các con số của kỹ năng.
- **Thể chất** (`CB.tinhThong.rieng`): mỗi cấp Chiêu hoặc nội tại thêm một ít máu và sức đánh, tùy con. Bộ kỹ năng nào lên cấp ít lợi thì được bù nhiều hơn, để học con nào cũng đáng. Số này ghi rõ trong màn Tinh thông và không bao giờ âm.
- Cấp 3 và cấp 5 mở một hiệu ứng riêng của từng con. Lời mô tả trong game viết ra từ dữ liệu nên luôn khớp số thật.

### Hiệu ứng khi đạt mốc

Mỗi hệ một kiểu, ghép từ tranh hiệu ứng đã vẽ sẵn trong game (`fx/`, `hu/`, `vong/`). Không vẽ lại rồng. Ba chỗ dùng:

1. **Lúc mở mốc:** mở màn bằng cảnh của hệ chính, hệ thứ hai góp thêm một nét lớn, rồi cảnh tan để hào quang sống và đòn riêng của chính con đó kết màn. Vì vậy 61 con có 61 màn khác nhau. Bấm vào màn hình để bỏ qua đoạn đầu; vào Tinh thông bấm "Xem lại" để xem lần nữa. Lên bậc + và ++ cũng dùng cảnh này, kèm vòng sáng của bậc.
2. **Mốc kích hoạt trong trận:** ký hiệu của hệ bùng lên quanh con đó, kèm tên mốc. Một con cách nhau ít nhất 0,9 giây để không rối mắt, và không làm trận chậm lại.
3. **Chiêu đã học cấp 5:** dải tên Chiêu viền vàng, sau đó cảnh lớn của hệ mở ra sau lưng con ra đòn.

| Hệ | Nhịp | Cấp 3 | Cấp 5 thêm |
| --- | --- | --- | --- |
| Lửa | Bung mạnh rồi vỗ | Đôi cánh phượng mở ra, lửa liếm dưới chân | Vầng lửa nổ, bốn cột lửa phụt lên lần lượt |
| Băng | Đứng hình một nhịp rồi vỡ | Hai cụm tinh thể đâm lên, sao băng nổ, tuyết rơi | Vòm băng khép trên đầu, thêm hai cụm phía trước |
| Cây | Chậm và êm | Dây leo vươn, hoa lá bung | Cây hoa đào mọc và xòe tán, cánh hoa rơi như mưa |
| Đất | Rung mạnh dần | Đá nhọn trồi lên, đất đá văng | Bốn bia đá cổ bay lên, chữ khắc sáng dần |
| Sấm | Giật cục | Mây dông kéo tới, hai nhát sét, hồ quang chạy dưới chân | Sáu nhát sét dồn dập, màn hình chớp theo |
| Nước | Cuộn vào | Sóng lớn ôm lấy rồng, gợn nước lan | Ba con cá chép nhảy vòng cung |
| Ánh sáng | Trang nghiêm | Đĩa sáng hạ xuống, tia tỏa đều | Đôi cánh vàng mở chậm, lông vũ rơi |
| Bóng tối | Rình rồi vồ | Trăng máu dâng sau rừng gai, một nhát vuốt, dơi túa ra | Nhát vuốt thứ hai, đàn dơi đông gấp đôi |

![Tám màn mốc cấp 5](anh/3-moc-cap-5.jpg)

![Trong trận](anh/3-trong-tran.jpg)

*Ảnh trong trận gọi thử bốn hệ trên cùng một con để so sánh.*

Để nhẹ máy: vẽ bằng canvas 2D, độ nét tối đa 1,5 lần, mảnh tranh và quầng sáng dựng sẵn một lần, không quá 150 hạt. Máy vẽ chậm hơn 40 khung mỗi giây thì tự giảm độ nét và bớt nửa số hạt. Bật "giảm chuyển động" thì chỉ hiện cảnh tĩnh.

## Kết quả cân bằng, trước và sau

Số đầy đủ ở [`ket-qua-can-bang.md`](ket-qua-can-bang.md). Mức lệch là trung bình mỗi rồng cách đường độ hiếm của nó bao nhiêu điểm phần trăm thắng.

| | Trước | Sau |
| --- | ---: | ---: |
| Mức lệch khi chưa nâng gì | 1,48 | 0,38 |
| Mức lệch khi tất cả tối đa (++, 9 điểm Tinh thông) | 5,12 | 0,67 |
| Con lệch nhất khi tối đa | Thiên Túc +16,3 | Tinh Hà +2,1 |
| Độ thẳng R² khi tối đa | 0,90 | 0,997 |
| Đội 3 con đỡ đòn, xếp tùy ý | 78% thắng | khoảng 52% |
| Đội 3 con hỗ trợ, xếp tùy ý | 30% thắng | khoảng 47% |

Học kỹ năng: với cùng một con, hướng Chiêu và hướng nội tại đáng học ngang nhau, chênh trung bình dưới 2 điểm. Khi chỉ một mình nó được học thì các con vẫn lợi khác nhau (10 tới 30 điểm). Khi cả hai đội đã tối đa, tình huống thật ở cuối game, bỏ học Chiêu mất 4 tới 15 điểm và bỏ nội tại mất 0,5 tới 14 điểm (`gia-lap.js ttthat`).

## Bản lưu

Rồng lưu thêm `sa` (sao), `bc` (bậc), `kc` (cấp Chiêu), `kn` (cấp nội tại). Bản lưu cũ không có bốn ô này thì coi là 0, không cần chuyển đổi và không mất gì. Mã đội 18 và 32 ký tự cũ vẫn đọc được.

## Công cụ

| Lệnh | Việc |
| --- | --- |
| `node cong-cu/dong-goi.js` | Gắn mã phiên bản, ghi `tep.json`. Chạy trước mỗi commit có đổi tệp game |
| `node cong-cu/gia-lap.js` | Giả lập và ghi bảng kết quả, khoảng 15 phút |
| `node cong-cu/gia-lap.js canvai`, `can`, `cantt`, `canthuc` | Tự chỉnh hệ số vai, từng con, Tinh thông, thức tỉnh. Chạy theo thứ tự này |
| `node cong-cu/kiem-tra.js` | Kiểm tra luật trận, bản mô tả, mã đội |

## Quyết định tự chọn khi không hỏi được

1. **Tên tác giả commit.** Lịch sử chỉ có "Claude" nên không lấy được tên từ đó. Dùng tài khoản chủ repo `khanhhungdev1808` với địa chỉ noreply của GitHub.
2. **Giữ hệ thống đã có** thay vì viết mới song song.
3. **Không thêm bậc thứ ba.** Yêu cầu nêu "Thần Thoại, +, ++" và người chơi cũ đang có dữ liệu theo đúng hai bậc này.
4. **Đổi bốn mốc quá mạnh.** Giả lập cho thấy "vào trận được 1 Nộ" một mình đáng 17 đến 22 điểm phần trăm thắng, gấp ba mốc khác. Nghìn chân chạy trước (Thiên Túc) và Gió lên sớm (Diều Giấy) đổi thành được Nhanh 2 vòng; Bình minh (Thái Dương) thành khiên 10%; Cánh bướm thứ ba (Mộng Điệp) thành đánh thêm 35% sức đánh. Mười sáu mốc khác giảm con số hoặc đổi thành khiên.
5. **Thức tỉnh không còn cố định 5%.** Có nhánh trước đây chọn xong lại yếu đi (Trống Trận của Lạc Hồng, Mùa Vàng của Thang Vân). Giờ mỗi nhánh có số riêng, ghi trong màn chọn nhánh.
6. **Thức tỉnh chỉ từ Huyền thoại trở lên** (`CB.thucTinh.tuBac`), theo đề xuất của chủ game. Năm con dưới bậc đó từng thức tỉnh được là Kiếm Hào, Cổ Sương, Lưu Sa, Cửu Vĩ, Cổ Thụ: không mở mới, ai đã thức tỉnh thì giữ nguyên hình và kỹ năng. Thiên Túc là con Huyền thoại duy nhất còn thiếu, luật đã xong và chờ tranh (cờ `cho` trong ky-nang.js), xem `tranh-can-ve.md`.
7. **Tán Che của Cổ Thụ** gánh 5% thay vì 10% sát thương, lợi ích từ +14 về khoảng +6 tới +8 điểm.
8. **Độ khó liền mạch.** Trùm đảo 1 tới 8 hợp với đội 3 tới 6 con, tỉ lệ thắng đi dần từ khoảng 90% xuống 70%. Ác mộng I hợp với đội 3 sao đã học Tinh thông, cấp II với đội 5 sao, cấp III với đội bậc +. Lệnh `gia-lap.js cankho` tự chỉnh.
9. **Nhiệm vụ Thức tỉnh** dời ra sau nhiệm vụ hạ Cự Long, vì phải có rồng Huyền thoại mới làm được. Bản lưu cũ được dời theo, không mất chỗ đang làm.
