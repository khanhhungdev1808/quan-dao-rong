# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,8% | 42,1% (Thương Hải) | 43,6% (Dạ Ảnh) |
| Thường | ×1,05 | 15 | 46,2% | 45,5% (Nhiệt Tuyền) | 47,4% (Dạ Quang) |
| Hiếm | ×1,10 | 15 | 49,9% | 49,3% (Vũ Anh) | 50,5% (Thủy Tiên) |
| Sử thi | ×1,15 | 14 | 53,3% | 52,5% (Lưu Sa) | 53,7% (Hải Uyên) |
| Huyền thoại | ×1,20 | 7 | 57,0% | 56,4% (Thang Vân) | 57,3% (Lưỡng Nghi) |
| Thần thoại | ×1,25 | 2 | 60,7% | 60,2% (Tinh Hà) | 61,1% (Lục Dực) |

Mỗi bậc hiếm hơn thêm trung bình **3,55 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9998 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,38 điểm; lệch nhất là Dạ Quang, +1,1 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 43% | 45% | 48% | 51% | 53% | 55% | 64% | 72% |
| Thường | 47% | 48% | 52% | 54% | 55% | 58% | 64% | 71% |
| Hiếm | 49% | 53% | 56% | 58% | 62% | 65% | 72% | 77% |
| Sử thi | 55% | 56% | 58% | 63% | 64% | 67% | 74% | 80% |
| Huyền thoại | 56% | 58% | 62% | 63% | 67% | 68% | 76% | 82% |
| Thần thoại | 59% | 62% | 66% | 69% | 72% | 75% | 83% | 87% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 51,3% | 49,1% | 49,3% | 52,5% |
| Đấu sĩ | 48,9% | 51,1% | 50,7% | 45,2% |
| Sát thủ | 50,1% | 49,9% | 50,4% | 48,5% |
| Pháp sư | 49,5% | 50,4% | 50,4% | 48,1% |
| Khống chế | 49,8% | 50,1% | 50,2% | 49,5% |
| Hỗ trợ | 46,9% | 52,1% | 50,7% | 46,7% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 16 | 0 | 7 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 89 | 14 | 71 | 6 | 0 | 43 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 100 | 75 | 6 | 98 | 49 | 0 |
| **Hiếm 0★** | 84 | 11 | 0 | – | 1 | 22 | 1 | 0 | 28 | 1 | 0 |
| **Hiếm 5★** | 100 | 86 | 9 | 99 | – | 92 | 22 | 0 | 90 | 28 | 0 |
| **Sử thi 0★** | 93 | 29 | 0 | 78 | 8 | – | 3 | 0 | 35 | 1 | 0 |
| **Sử thi 5★** | 100 | 94 | 25 | 99 | 78 | 97 | – | 2 | 94 | 35 | 1 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 97 | 34 |
| **Huyền thoại 0★** | 100 | 57 | 2 | 72 | 10 | 65 | 6 | 0 | – | 2 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 51 | 99 | 72 | 99 | 65 | 3 | 98 | – | 1 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 99 | 66 | 100 | 99 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,8**, dồn nội tại (2/5) **+19,1**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +21,1 | +17,8 | Chiêu |
| Tinh Hà | Thần thoại | +17,4 | +12,4 | Chiêu |
| Mặc Vũ | Huyền thoại | +25,4 | +23,5 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +24,6 | +22,2 | Cả hai |
| Lân Vũ | Huyền thoại | +21,5 | +22,7 | Cả hai |
| Hỏa Phụng | Huyền thoại | +22,3 | +21,3 | Cả hai |
| Thang Vân | Huyền thoại | +19,5 | +19,8 | Cả hai |
| Lạc Hồng | Huyền thoại | +17,0 | +18,6 | Cả hai |
| Thiên Túc | Huyền thoại | +12,1 | +13,0 | Cả hai |
| Ngọc Đao | Sử thi | +29,2 | +27,2 | Cả hai |
| Nhật Thực | Sử thi | +27,7 | +24,4 | Chiêu |
| Lưu Sa | Sử thi | +26,3 | +24,8 | Cả hai |
| Thiên Hỏa | Sử thi | +24,2 | +24,1 | Cả hai |
| Mộng Điệp | Sử thi | +22,4 | +24,5 | Cả hai |
| Kiếm Hào | Sử thi | +21,6 | +22,6 | Cả hai |
| Cực Quang | Sử thi | +21,6 | +21,4 | Cả hai |
| Sơn Quân | Sử thi | +18,3 | +21,5 | Nội tại |
| Cổ Sương | Sử thi | +17,8 | +19,2 | Cả hai |
| Lôi Thần | Sử thi | +21,0 | +15,4 | Chiêu |
| Hoàng Kim | Sử thi | +18,7 | +16,8 | Cả hai |
| Vá Mộng | Sử thi | +15,6 | +19,7 | Nội tại |
| Lưu Ly | Sử thi | +17,3 | +17,3 | Cả hai |
| Hải Uyên | Sử thi | +19,8 | +9,0 | Chiêu |
| Hải Nguyệt | Hiếm | +26,6 | +28,1 | Cả hai |
| Trân Châu | Hiếm | +27,8 | +25,0 | Cả hai |
| Hắc Diệu | Hiếm | +26,5 | +23,7 | Cả hai |
| Băng Phách | Hiếm | +24,1 | +21,6 | Cả hai |
| Xuyên Sơn | Hiếm | +21,2 | +23,0 | Cả hai |
| Cửu Vĩ | Hiếm | +21,9 | +22,2 | Cả hai |
| Địa Chấn | Hiếm | +21,3 | +22,4 | Cả hai |
| Thủy Tiên | Hiếm | +22,2 | +21,2 | Cả hai |
| Bão Tuyết | Hiếm | +22,4 | +20,3 | Cả hai |
| Hắc Hỏa | Hiếm | +22,8 | +19,1 | Chiêu |
| Vũ Anh | Hiếm | +18,2 | +23,3 | Nội tại |
| Thạch Anh | Hiếm | +17,9 | +19,0 | Cả hai |
| Hắc Lôi | Hiếm | +21,0 | +12,4 | Chiêu |
| Mật Vương | Hiếm | +15,8 | +14,1 | Cả hai |
| Thái Dương | Hiếm | +14,0 | +13,0 | Cả hai |
| Độc Đằng | Thường | +24,2 | +23,6 | Cả hai |
| Kim Ngân | Thường | +20,3 | +21,2 | Cả hai |
| Nhiệt Tuyền | Thường | +20,5 | +18,1 | Cả hai |
| San Hô | Thường | +17,9 | +20,5 | Cả hai |
| Hàn Triều | Thường | +19,0 | +18,3 | Cả hai |
| Hồng Liên | Thường | +18,0 | +17,2 | Cả hai |
| Lục Bình | Thường | +16,1 | +17,4 | Cả hai |
| Trúc Lâm | Thường | +16,7 | +16,6 | Cả hai |
| Dung Nham | Thường | +17,0 | +16,2 | Cả hai |
| Cổ Thụ | Thường | +15,7 | +17,5 | Cả hai |
| Kẹo Bông | Thường | +14,8 | +15,8 | Cả hai |
| Bạo Vũ | Thường | +17,4 | +12,0 | Chiêu |
| Dạ Quang | Thường | +14,5 | +12,6 | Cả hai |
| Yên Hà | Thường | +11,4 | +14,8 | Nội tại |
| Diều Giấy | Thường | +11,2 | +13,8 | Cả hai |
| Hàn Nguyệt | Cơ bản | +26,5 | +25,7 | Cả hai |
| Thanh Diệp | Cơ bản | +21,5 | +19,5 | Cả hai |
| Thương Hải | Cơ bản | +20,8 | +16,6 | Chiêu |
| Lôi Vân | Cơ bản | +18,6 | +16,2 | Cả hai |
| Xích Diễm | Cơ bản | +17,9 | +16,1 | Cả hai |
| Thạch Sơn | Cơ bản | +16,8 | +16,1 | Cả hai |
| Kim Quang | Cơ bản | +15,1 | +16,9 | Cả hai |
| Dạ Ảnh | Cơ bản | +12,4 | +14,1 | Cả hai |

Ít lợi nhất: Thiên Túc, Diều Giấy, Thái Dương. Nhiều lợi nhất: Trân Châu, Hải Nguyệt, Ngọc Đao.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 42,8% | 41,6% (Thương Hải) | 44,6% (Dạ Ảnh) |
| Thường | 46,4% | 45,3% (Nhiệt Tuyền) | 47,1% (Yên Hà) |
| Hiếm | 49,8% | 48,3% (Hắc Lôi) | 50,6% (Hải Nguyệt) |
| Sử thi | 53,0% | 51,8% (Vá Mộng) | 53,6% (Lưu Ly) |
| Huyền thoại | 57,2% | 56,6% (Mặc Vũ) | 57,9% (Lân Vũ) |
| Thần thoại | 61,4% | 60,1% (Lục Dực) | 62,6% (Tinh Hà) |

R² = 0,9973.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 5★ | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 2 | 0 | 0 | 0 |
| **5★** | 98 | – | 1 | 0 | 0 |
| **5★, 7 điểm** | 100 | 99 | – | 10 | 2 |
| **+, 8 điểm** | 100 | 100 | 90 | – | 21 |
| **++, 9 điểm** | 100 | 100 | 98 | 79 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 5★ | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 1% | 48% | 94% | 98% |
| Ác mộng I, đảo 4 | 0% | 2% | 60% | 95% | 99% |
| Ác mộng I, đảo 7 | 0% | 6% | 69% | 96% | 100% |
| Ác mộng II, đảo 1 | 0% | 0% | 13% | 67% | 85% |
| Ác mộng II, đảo 4 | 0% | 0% | 29% | 69% | 89% |
| Ác mộng II, đảo 7 | 0% | 0% | 27% | 72% | 92% |
| Ác mộng III, đảo 1 | 0% | 0% | 1% | 13% | 35% |
| Ác mộng III, đảo 4 | 0% | 0% | 1% | 23% | 40% |
| Ác mộng III, đảo 7 | 0% | 0% | 3% | 21% | 54% |
| Cự Long nổi cuồng | 5% | 7% | 11% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 23% | 35% | 43% | 49% |
| Tháp, tầng leo tới trong một lượt | 20 | 24 | 29 | 32 | 34 |
| Trùm đảo 1, đội cùng cấp | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội cùng cấp | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội cùng cấp | 79% | 98% | 100% | 100% | 100% |
| Trùm đảo 7, đội cùng cấp | 87% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội cùng cấp | 84% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +8,1 | Hộ Vệ | +8,6 |
| Kiếm Hào | Cuồng Kiếm | +6,6 | Thủ Kiếm | +7,1 |
| Cổ Thụ | Rễ Trói | +6,6 | Tán Che | +14,0 |
| Lạc Hồng | Trống Trận | +5,2 | Trống Hội | +8,0 |
| Hỏa Phụng | Lửa Thiêng | +8,0 | Niết Bàn | +6,9 |
| Cửu Vĩ | Hồ Yêu | +8,8 | Hồ Tiên | +6,8 |
| Thang Vân | Mùa Vàng | +9,5 | Mùa Nước | +8,1 |
| Mặc Vũ | Cuồng Thảo | +6,7 | Thủy Mặc | +8,7 |
| Lục Dực | Thiên Phạt | +8,2 | Thiên Hộ | +7,0 |
| Lân Vũ | Lôi Kỵ | +9,6 | Cam Lộ | +8,0 |
| Lưỡng Nghi | Viêm Chủ | +8,5 | Hàn Chủ | +8,7 |
| Cổ Sương | Tuyết Lở | +8,8 | Cổ Sơn | +8,2 |
| Lưu Sa | Hỏa Châm | +7,0 | Sa Vương | +7,8 |
