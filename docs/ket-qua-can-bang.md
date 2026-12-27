# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,3% | 40,8% (Kim Quang) | 43,6% (Xích Diễm) |
| Thường | ×1,05 | 15 | 46,0% | 45,0% (Diều Giấy) | 47,6% (Dạ Quang) |
| Hiếm | ×1,10 | 15 | 49,3% | 48,3% (Trân Châu) | 51,0% (Hắc Diệu) |
| Sử thi | ×1,15 | 14 | 53,0% | 52,1% (Lưu Ly) | 54,2% (Ngọc Đao) |
| Huyền thoại | ×1,20 | 9 | 56,4% | 55,4% (Lân Vũ) | 57,2% (Thiên Túc) |
| Thần thoại | ×1,25 | 3 | 60,5% | 60,1% (Lục Dực) | 60,7% (Thiên Cơ) |

Mỗi bậc hiếm hơn thêm trung bình **3,54 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9993 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,73 điểm; lệch nhất là Dạ Quang, +1,7 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 43% | 45% | 47% | 50% | 52% | 55% | 62% | 68% |
| Thường | 45% | 49% | 51% | 53% | 55% | 57% | 64% | 68% |
| Hiếm | 50% | 52% | 56% | 58% | 59% | 63% | 70% | 77% |
| Sử thi | 54% | 55% | 58% | 61% | 63% | 66% | 73% | 79% |
| Huyền thoại | 55% | 59% | 61% | 63% | 66% | 68% | 74% | 81% |
| Thần thoại | 59% | 63% | 64% | 69% | 71% | 74% | 82% | 88% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 49,2% | 48,8% | 51,2% | 56,0% |
| Đấu sĩ | 49,3% | 50,9% | 50,4% | 44,9% |
| Sát thủ | 50,0% | 50,2% | 49,4% | 49,1% |
| Pháp sư | 49,9% | 50,5% | 49,9% | 46,9% |
| Khống chế | 50,8% | 50,3% | 48,8% | 48,1% |
| Hỗ trợ | 47,4% | 52,0% | 50,8% | 46,1% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 15 | 0 | 5 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 89 | 15 | 72 | 6 | 0 | 16 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 100 | 76 | 6 | 95 | 21 | 0 |
| **Hiếm 0★** | 85 | 11 | 0 | – | 2 | 23 | 0 | 0 | 25 | 0 | 0 |
| **Hiếm 5★** | 100 | 85 | 9 | 98 | – | 92 | 24 | 0 | 91 | 25 | 0 |
| **Sử thi 0★** | 95 | 28 | 0 | 77 | 8 | – | 3 | 0 | 32 | 0 | 0 |
| **Sử thi 5★** | 100 | 94 | 24 | 100 | 76 | 97 | – | 2 | 97 | 31 | 0 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 97 | 30 |
| **Huyền thoại 0★** | 100 | 84 | 5 | 75 | 9 | 68 | 3 | 0 | – | 0 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 79 | 100 | 75 | 100 | 69 | 3 | 100 | – | 0 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 70 | 100 | 100 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,3**, dồn nội tại (2/5) **+18,9**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +22,9 | +21,2 | Cả hai |
| Thiên Cơ | Thần thoại | +18,0 | +19,0 | Cả hai |
| Tinh Hà | Thần thoại | +16,8 | +10,2 | Chiêu |
| Mặc Vũ | Huyền thoại | +25,8 | +25,8 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +24,2 | +22,2 | Cả hai |
| Lân Vũ | Huyền thoại | +20,7 | +18,9 | Cả hai |
| Hỏa Phụng | Huyền thoại | +19,6 | +19,5 | Cả hai |
| Nguyệt Giải | Huyền thoại | +18,8 | +18,2 | Cả hai |
| Thiết Giáp | Huyền thoại | +17,3 | +18,7 | Cả hai |
| Thang Vân | Huyền thoại | +17,0 | +18,2 | Cả hai |
| Lạc Hồng | Huyền thoại | +16,5 | +18,6 | Cả hai |
| Thiên Túc | Huyền thoại | +12,8 | +15,7 | Cả hai |
| Ngọc Đao | Sử thi | +26,5 | +26,1 | Cả hai |
| Lưu Sa | Sử thi | +24,8 | +26,3 | Cả hai |
| Nhật Thực | Sử thi | +22,9 | +23,9 | Cả hai |
| Sơn Quân | Sử thi | +21,3 | +23,6 | Cả hai |
| Mộng Điệp | Sử thi | +21,4 | +22,0 | Cả hai |
| Cực Quang | Sử thi | +21,3 | +21,6 | Cả hai |
| Thiên Hỏa | Sử thi | +21,8 | +20,5 | Cả hai |
| Kiếm Hào | Sử thi | +19,1 | +20,6 | Cả hai |
| Lôi Thần | Sử thi | +22,3 | +16,6 | Chiêu |
| Vá Mộng | Sử thi | +17,9 | +20,6 | Cả hai |
| Cổ Sương | Sử thi | +18,7 | +18,4 | Cả hai |
| Hoàng Kim | Sử thi | +18,4 | +16,0 | Cả hai |
| Lưu Ly | Sử thi | +16,5 | +17,2 | Cả hai |
| Hải Uyên | Sử thi | +18,6 | +10,6 | Chiêu |
| Hải Nguyệt | Hiếm | +27,6 | +29,4 | Cả hai |
| Hắc Diệu | Hiếm | +23,9 | +24,6 | Cả hai |
| Trân Châu | Hiếm | +25,4 | +22,4 | Chiêu |
| Địa Chấn | Hiếm | +23,3 | +23,9 | Cả hai |
| Cửu Vĩ | Hiếm | +22,2 | +22,8 | Cả hai |
| Bão Tuyết | Hiếm | +23,7 | +20,5 | Chiêu |
| Băng Phách | Hiếm | +22,6 | +20,7 | Cả hai |
| Thủy Tiên | Hiếm | +21,7 | +20,9 | Cả hai |
| Xuyên Sơn | Hiếm | +20,0 | +20,0 | Cả hai |
| Hắc Hỏa | Hiếm | +19,9 | +18,5 | Cả hai |
| Hắc Lôi | Hiếm | +23,8 | +14,5 | Chiêu |
| Vũ Anh | Hiếm | +17,6 | +20,4 | Cả hai |
| Thạch Anh | Hiếm | +18,1 | +19,2 | Cả hai |
| Mật Vương | Hiếm | +13,6 | +15,4 | Cả hai |
| Thái Dương | Hiếm | +13,6 | +11,9 | Cả hai |
| Độc Đằng | Thường | +21,8 | +22,4 | Cả hai |
| Kim Ngân | Thường | +19,6 | +19,4 | Cả hai |
| Hàn Triều | Thường | +18,6 | +19,9 | Cả hai |
| San Hô | Thường | +16,9 | +19,7 | Cả hai |
| Nhiệt Tuyền | Thường | +18,5 | +17,8 | Cả hai |
| Trúc Lâm | Thường | +18,0 | +17,5 | Cả hai |
| Hồng Liên | Thường | +15,9 | +16,7 | Cả hai |
| Dung Nham | Thường | +15,7 | +16,9 | Cả hai |
| Kẹo Bông | Thường | +14,6 | +17,2 | Cả hai |
| Lục Bình | Thường | +15,6 | +15,6 | Cả hai |
| Bạo Vũ | Thường | +19,2 | +10,9 | Chiêu |
| Cổ Thụ | Thường | +15,0 | +15,2 | Cả hai |
| Yên Hà | Thường | +12,9 | +15,2 | Cả hai |
| Dạ Quang | Thường | +13,1 | +12,4 | Cả hai |
| Diều Giấy | Thường | +10,5 | +13,5 | Nội tại |
| Hàn Nguyệt | Cơ bản | +24,3 | +27,4 | Nội tại |
| Thanh Diệp | Cơ bản | +21,4 | +19,4 | Cả hai |
| Thương Hải | Cơ bản | +21,2 | +19,1 | Cả hai |
| Xích Diễm | Cơ bản | +18,9 | +16,7 | Cả hai |
| Lôi Vân | Cơ bản | +17,4 | +17,4 | Cả hai |
| Thạch Sơn | Cơ bản | +17,1 | +17,2 | Cả hai |
| Kim Quang | Cơ bản | +15,7 | +14,6 | Cả hai |
| Dạ Ảnh | Cơ bản | +12,2 | +14,2 | Cả hai |

Ít lợi nhất: Dạ Quang, Diều Giấy, Thái Dương. Nhiều lợi nhất: Ngọc Đao, Hàn Nguyệt, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 42,9% | 42,0% (Thương Hải) | 43,9% (Thanh Diệp) |
| Thường | 46,2% | 45,0% (Hàn Triều) | 47,5% (Lục Bình) |
| Hiếm | 49,1% | 47,6% (Thái Dương) | 50,4% (Mật Vương) |
| Sử thi | 53,0% | 52,1% (Thiên Hỏa) | 54,3% (Sơn Quân) |
| Huyền thoại | 56,2% | 55,3% (Thang Vân) | 57,0% (Thiên Túc) |
| Thần thoại | 60,2% | 59,0% (Thiên Cơ) | 62,3% (Tinh Hà) |

R² = 0,9983.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 20 | 8 | 1 | 0 |
| **3★, 7 điểm** | 100 | 80 | – | 30 | 4 | 0 |
| **5★, 7 điểm** | 100 | 92 | 70 | – | 10 | 2 |
| **+, 8 điểm** | 100 | 99 | 96 | 90 | – | 21 |
| **++, 9 điểm** | 100 | 100 | 100 | 98 | 79 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 33% | 62% | 76% | 99% | 100% |
| Ác mộng I, đảo 4 | 1% | 29% | 57% | 78% | 97% | 100% |
| Ác mộng I, đảo 7 | 0% | 28% | 62% | 83% | 99% | 100% |
| Ác mộng II, đảo 1 | 0% | 16% | 38% | 57% | 96% | 99% |
| Ác mộng II, đảo 4 | 1% | 17% | 41% | 62% | 94% | 99% |
| Ác mộng II, đảo 7 | 0% | 8% | 33% | 49% | 92% | 99% |
| Ác mộng III, đảo 1 | 0% | 1% | 7% | 13% | 55% | 80% |
| Ác mộng III, đảo 4 | 0% | 1% | 4% | 12% | 50% | 82% |
| Ác mộng III, đảo 7 | 0% | 2% | 5% | 13% | 49% | 88% |
| Cự Long nổi cuồng | 5% | 8% | 9% | 11% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 27% | 31% | 34% | 43% | 48% |
| Tháp, tầng leo tới trong một lượt | 20 | 26 | 28 | 29 | 31 | 33 |
| Trùm đảo 1, đội 3 con cùng cấp | 93% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 94% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 88% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 83% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 82% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 80% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 78% | 100% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +6,5 | Hộ Vệ | +8,7 |
| Kiếm Hào | Cuồng Kiếm | +7,1 | Thủ Kiếm | +8,0 |
| Cổ Thụ | Rễ Trói | +6,7 | Tán Che | +6,6 |
| Thiên Túc | Huyết Túc | +9,0 | Tinh Hộ | +8,4 |
| Lạc Hồng | Trống Trận | +7,0 | Trống Hội | +8,8 |
| Hỏa Phụng | Lửa Thiêng | +10,8 | Niết Bàn | +7,7 |
| Cửu Vĩ | Hồ Yêu | +7,8 | Hồ Tiên | +6,2 |
| Thang Vân | Mùa Vàng | +8,8 | Mùa Nước | +6,8 |
| Mặc Vũ | Cuồng Thảo | +7,6 | Thủy Mặc | +9,6 |
| Lục Dực | Thiên Phạt | +7,2 | Thiên Hộ | +5,7 |
| Lân Vũ | Lôi Kỵ | +8,8 | Cam Lộ | +9,0 |
| Lưỡng Nghi | Viêm Chủ | +7,8 | Hàn Chủ | +8,3 |
| Cổ Sương | Tuyết Lở | +8,6 | Cổ Sơn | +8,4 |
| Lưu Sa | Hỏa Châm | +6,2 | Sa Vương | +6,7 |
| Nguyệt Giải | Huyết Nguyệt | +7,5 | Minh Nguyệt | +8,4 |
| Thiên Cơ | Diệt Tinh | +9,7 | Thiên Thành | +8,6 |
| Thiết Giáp | Vạn Kiếm | +7,5 | Thiên Thuẫn | +7,8 |
