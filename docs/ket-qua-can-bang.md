# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,1% | 40,6% (Kim Quang) | 42,9% (Thanh Diệp) |
| Thường | ×1,05 | 15 | 46,0% | 45,0% (Nhiệt Tuyền) | 47,4% (Dạ Quang) |
| Hiếm | ×1,10 | 15 | 49,3% | 48,1% (Thái Dương) | 50,7% (Xuyên Sơn) |
| Sử thi | ×1,15 | 14 | 52,9% | 51,8% (Vá Mộng) | 53,7% (Lôi Thần) |
| Huyền thoại | ×1,20 | 9 | 55,8% | 53,7% (Lân Vũ) | 57,1% (Lạc Hồng) |
| Thần thoại | ×1,25 | 4 | 60,3% | 59,0% (Lôi Vương) | 62,2% (Thiên Cơ) |

Mỗi bậc hiếm hơn thêm trung bình **3,49 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9973 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,85 điểm; lệch nhất là Lân Vũ, -2,6 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 42% | 45% | 47% | 49% | 53% | 55% | 61% | 68% |
| Thường | 46% | 48% | 51% | 53% | 55% | 56% | 63% | 68% |
| Hiếm | 49% | 52% | 55% | 57% | 60% | 62% | 70% | 75% |
| Sử thi | 52% | 56% | 59% | 61% | 64% | 65% | 73% | 79% |
| Huyền thoại | 56% | 58% | 61% | 64% | 66% | 68% | 75% | 80% |
| Thần thoại | 58% | 61% | 65% | 69% | 71% | 73% | 81% | 87% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 49,1% | 48,8% | 51,1% | 56,7% |
| Đấu sĩ | 49,3% | 50,9% | 50,3% | 45,3% |
| Sát thủ | 48,7% | 50,8% | 51,7% | 51,0% |
| Pháp sư | 50,7% | 50,1% | 49,5% | 46,9% |
| Khống chế | 51,3% | 50,2% | 48,8% | 45,8% |
| Hỗ trợ | 47,6% | 52,3% | 50,6% | 44,9% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 14 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 88 | 15 | 72 | 6 | 0 | 17 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 100 | 76 | 6 | 96 | 21 | 0 |
| **Hiếm 0★** | 86 | 12 | 0 | – | 2 | 22 | 0 | 0 | 27 | 1 | 0 |
| **Hiếm 5★** | 100 | 85 | 9 | 98 | – | 92 | 23 | 0 | 90 | 26 | 0 |
| **Sử thi 0★** | 94 | 28 | 0 | 78 | 8 | – | 3 | 0 | 32 | 0 | 0 |
| **Sử thi 5★** | 100 | 94 | 24 | 100 | 77 | 97 | – | 2 | 97 | 31 | 0 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 98 | 32 |
| **Huyền thoại 0★** | 100 | 83 | 4 | 73 | 10 | 68 | 3 | 0 | – | 0 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 79 | 99 | 74 | 100 | 69 | 2 | 100 | – | 0 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 68 | 100 | 100 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,2**, dồn nội tại (2/5) **+18,9**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +22,4 | +21,0 | Cả hai |
| Lôi Vương | Thần thoại | +21,2 | +21,2 | Cả hai |
| Thiên Cơ | Thần thoại | +18,6 | +19,4 | Cả hai |
| Tinh Hà | Thần thoại | +16,6 | +10,4 | Chiêu |
| Mặc Vũ | Huyền thoại | +26,4 | +24,6 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +23,0 | +23,1 | Cả hai |
| Hỏa Phụng | Huyền thoại | +19,8 | +19,5 | Cả hai |
| Lân Vũ | Huyền thoại | +18,7 | +18,9 | Cả hai |
| Thang Vân | Huyền thoại | +18,0 | +19,1 | Cả hai |
| Thiết Giáp | Huyền thoại | +18,4 | +18,3 | Cả hai |
| Lạc Hồng | Huyền thoại | +15,9 | +18,7 | Cả hai |
| Nguyệt Giải | Huyền thoại | +16,5 | +16,0 | Cả hai |
| Thiên Túc | Huyền thoại | +13,5 | +14,5 | Cả hai |
| Lưu Sa | Sử thi | +26,0 | +27,8 | Cả hai |
| Ngọc Đao | Sử thi | +26,0 | +26,8 | Cả hai |
| Nhật Thực | Sử thi | +23,6 | +23,0 | Cả hai |
| Cực Quang | Sử thi | +22,0 | +23,1 | Cả hai |
| Thiên Hỏa | Sử thi | +21,9 | +22,4 | Cả hai |
| Mộng Điệp | Sử thi | +21,6 | +22,2 | Cả hai |
| Sơn Quân | Sử thi | +20,2 | +22,9 | Cả hai |
| Lôi Thần | Sử thi | +22,0 | +17,3 | Chiêu |
| Hoàng Kim | Sử thi | +19,8 | +18,4 | Cả hai |
| Kiếm Hào | Sử thi | +17,6 | +19,0 | Cả hai |
| Vá Mộng | Sử thi | +16,6 | +19,3 | Cả hai |
| Cổ Sương | Sử thi | +17,8 | +17,2 | Cả hai |
| Lưu Ly | Sử thi | +15,3 | +17,2 | Cả hai |
| Hải Uyên | Sử thi | +17,4 | +8,1 | Chiêu |
| Hải Nguyệt | Hiếm | +27,0 | +28,8 | Cả hai |
| Trân Châu | Hiếm | +26,4 | +24,1 | Cả hai |
| Xuyên Sơn | Hiếm | +24,4 | +23,4 | Cả hai |
| Băng Phách | Hiếm | +24,2 | +22,4 | Cả hai |
| Hắc Diệu | Hiếm | +23,0 | +22,8 | Cả hai |
| Địa Chấn | Hiếm | +23,2 | +22,2 | Cả hai |
| Cửu Vĩ | Hiếm | +22,8 | +22,3 | Cả hai |
| Thủy Tiên | Hiếm | +20,6 | +20,9 | Cả hai |
| Bão Tuyết | Hiếm | +22,1 | +18,2 | Chiêu |
| Hắc Hỏa | Hiếm | +19,0 | +19,5 | Cả hai |
| Vũ Anh | Hiếm | +16,6 | +20,5 | Nội tại |
| Hắc Lôi | Hiếm | +23,0 | +13,9 | Chiêu |
| Thạch Anh | Hiếm | +18,3 | +18,0 | Cả hai |
| Mật Vương | Hiếm | +13,4 | +15,0 | Cả hai |
| Thái Dương | Hiếm | +14,8 | +13,6 | Cả hai |
| Độc Đằng | Thường | +22,0 | +21,4 | Cả hai |
| Hàn Triều | Thường | +17,8 | +19,4 | Cả hai |
| Nhiệt Tuyền | Thường | +18,9 | +18,2 | Cả hai |
| Dung Nham | Thường | +16,6 | +17,8 | Cả hai |
| Hồng Liên | Thường | +17,4 | +17,0 | Cả hai |
| San Hô | Thường | +15,8 | +18,3 | Cả hai |
| Kim Ngân | Thường | +17,4 | +16,6 | Cả hai |
| Trúc Lâm | Thường | +17,4 | +15,6 | Cả hai |
| Kẹo Bông | Thường | +16,4 | +16,6 | Cả hai |
| Cổ Thụ | Thường | +15,8 | +16,1 | Cả hai |
| Bạo Vũ | Thường | +18,2 | +12,2 | Chiêu |
| Lục Bình | Thường | +14,8 | +15,6 | Cả hai |
| Diều Giấy | Thường | +11,5 | +14,4 | Cả hai |
| Dạ Quang | Thường | +13,3 | +12,4 | Cả hai |
| Yên Hà | Thường | +10,9 | +14,3 | Nội tại |
| Hàn Nguyệt | Cơ bản | +26,2 | +26,9 | Cả hai |
| Thanh Diệp | Cơ bản | +21,2 | +19,0 | Cả hai |
| Thương Hải | Cơ bản | +19,1 | +17,9 | Cả hai |
| Xích Diễm | Cơ bản | +19,0 | +17,6 | Cả hai |
| Thạch Sơn | Cơ bản | +18,5 | +17,9 | Cả hai |
| Lôi Vân | Cơ bản | +18,4 | +16,9 | Cả hai |
| Kim Quang | Cơ bản | +15,1 | +16,0 | Cả hai |
| Dạ Ảnh | Cơ bản | +10,5 | +13,1 | Cả hai |

Ít lợi nhất: Dạ Ảnh, Dạ Quang, Yên Hà. Nhiều lợi nhất: Hàn Nguyệt, Lưu Sa, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 42,6% | 41,4% (Thương Hải) | 44,3% (Thanh Diệp) |
| Thường | 46,0% | 44,4% (Trúc Lâm) | 47,2% (Dạ Quang) |
| Hiếm | 49,2% | 48,0% (Trân Châu) | 50,8% (Xuyên Sơn) |
| Sử thi | 52,9% | 52,0% (Vá Mộng) | 54,2% (Lôi Thần) |
| Huyền thoại | 55,6% | 54,6% (Lân Vũ) | 56,9% (Lạc Hồng) |
| Thần thoại | 59,9% | 57,8% (Lôi Vương) | 61,6% (Tinh Hà) |

R² = 0,9979.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 19 | 8 | 0 | 0 |
| **3★, 7 điểm** | 100 | 81 | – | 28 | 4 | 1 |
| **5★, 7 điểm** | 100 | 92 | 72 | – | 9 | 2 |
| **+, 8 điểm** | 100 | 100 | 96 | 91 | – | 22 |
| **++, 9 điểm** | 100 | 100 | 99 | 99 | 78 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 29% | 64% | 79% | 99% | 100% |
| Ác mộng I, đảo 4 | 0% | 30% | 61% | 76% | 99% | 100% |
| Ác mộng I, đảo 7 | 0% | 29% | 58% | 81% | 99% | 100% |
| Ác mộng II, đảo 1 | 0% | 16% | 43% | 60% | 95% | 99% |
| Ác mộng II, đảo 4 | 0% | 15% | 41% | 61% | 92% | 98% |
| Ác mộng II, đảo 7 | 0% | 13% | 31% | 54% | 94% | 99% |
| Ác mộng III, đảo 1 | 0% | 1% | 8% | 16% | 58% | 82% |
| Ác mộng III, đảo 4 | 0% | 1% | 5% | 11% | 51% | 79% |
| Ác mộng III, đảo 7 | 0% | 1% | 6% | 12% | 54% | 86% |
| Cự Long nổi cuồng | 5% | 8% | 10% | 11% | 14% | 17% |
| Cự Long, phần máu bào mỗi lượt | 19% | 28% | 32% | 35% | 44% | 51% |
| Tháp, tầng leo tới trong một lượt | 21 | 26 | 28 | 29 | 32 | 34 |
| Trùm đảo 1, đội 3 con cùng cấp | 92% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 93% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 88% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 86% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 78% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 84% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 73% | 99% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +7,2 | Hộ Vệ | +8,2 |
| Kiếm Hào | Cuồng Kiếm | +6,0 | Thủ Kiếm | +6,8 |
| Cổ Thụ | Rễ Trói | +7,0 | Tán Che | +6,3 |
| Thiên Túc | Huyết Túc | +7,0 | Tinh Hộ | +7,2 |
| Lạc Hồng | Trống Trận | +5,7 | Trống Hội | +8,3 |
| Hỏa Phụng | Lửa Thiêng | +8,3 | Niết Bàn | +6,8 |
| Cửu Vĩ | Hồ Yêu | +7,3 | Hồ Tiên | +7,5 |
| Thang Vân | Mùa Vàng | +9,3 | Mùa Nước | +6,3 |
| Mặc Vũ | Cuồng Thảo | +7,8 | Thủy Mặc | +9,6 |
| Lục Dực | Thiên Phạt | +8,3 | Thiên Hộ | +6,2 |
| Lân Vũ | Lôi Kỵ | +8,8 | Cam Lộ | +7,8 |
| Lưỡng Nghi | Viêm Chủ | +7,0 | Hàn Chủ | +8,3 |
| Cổ Sương | Tuyết Lở | +8,0 | Cổ Sơn | +8,1 |
| Lưu Sa | Hỏa Châm | +7,9 | Sa Vương | +8,7 |
| Nguyệt Giải | Huyết Nguyệt | +8,5 | Minh Nguyệt | +9,0 |
| Thiên Cơ | Diệt Tinh | +9,2 | Thiên Thành | +8,7 |
| Thiết Giáp | Vạn Kiếm | +8,4 | Thiên Thuẫn | +7,1 |
| Lôi Vương | Cuồng Lôi | +8,2 | Tĩnh Lôi | +9,8 |
