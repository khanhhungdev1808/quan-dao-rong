# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,5% | 41,1% (Thương Hải) | 43,7% (Thanh Diệp) |
| Thường | ×1,05 | 15 | 45,8% | 44,1% (Nhiệt Tuyền) | 47,7% (Dạ Quang) |
| Hiếm | ×1,10 | 15 | 48,9% | 47,6% (Vũ Anh) | 50,9% (Hắc Diệu) |
| Sử thi | ×1,15 | 14 | 52,3% | 50,3% (Lưu Ly) | 53,5% (Lưu Sa) |
| Huyền thoại | ×1,20 | 10 | 55,8% | 53,4% (Lân Vũ) | 57,1% (Lạc Hồng) |
| Thần thoại | ×1,25 | 5 | 59,7% | 57,8% (Lôi Vương) | 60,8% (Thiên Cơ) |

Mỗi bậc hiếm hơn thêm trung bình **3,38 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9987 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,94 điểm; lệch nhất là Lân Vũ, -2,5 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 44% | 45% | 48% | 50% | 53% | 54% | 62% | 69% |
| Thường | 47% | 48% | 51% | 52% | 55% | 57% | 63% | 68% |
| Hiếm | 48% | 51% | 53% | 56% | 59% | 62% | 69% | 76% |
| Sử thi | 52% | 56% | 57% | 61% | 63% | 66% | 72% | 78% |
| Huyền thoại | 54% | 58% | 61% | 63% | 66% | 67% | 74% | 80% |
| Thần thoại | 59% | 62% | 66% | 69% | 72% | 75% | 82% | 87% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 49,2% | 49,1% | 50,9% | 56,3% |
| Đấu sĩ | 49,1% | 51,1% | 50,3% | 45,4% |
| Sát thủ | 48,6% | 51,0% | 51,6% | 53,2% |
| Pháp sư | 50,7% | 50,0% | 49,7% | 46,6% |
| Khống chế | 50,9% | 50,2% | 49,3% | 48,1% |
| Hỗ trợ | 49,0% | 52,0% | 49,9% | 44,6% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 15 | 0 | 7 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 89 | 14 | 72 | 6 | 0 | 44 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 92 | 100 | 77 | 5 | 97 | 51 | 0 |
| **Hiếm 0★** | 85 | 12 | 0 | – | 2 | 23 | 0 | 0 | 23 | 0 | 0 |
| **Hiếm 5★** | 100 | 86 | 8 | 98 | – | 92 | 24 | 0 | 84 | 22 | 0 |
| **Sử thi 0★** | 93 | 28 | 0 | 77 | 8 | – | 2 | 0 | 24 | 0 | 0 |
| **Sử thi 5★** | 100 | 94 | 23 | 100 | 76 | 98 | – | 2 | 92 | 22 | 0 |
| **Sử thi ++** | 100 | 100 | 95 | 100 | 100 | 100 | 98 | – | 100 | 94 | 23 |
| **Huyền thoại 0★** | 100 | 56 | 3 | 77 | 16 | 76 | 8 | 0 | – | 1 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 49 | 100 | 78 | 100 | 78 | 6 | 99 | – | 0 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 77 | 100 | 100 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,3**, dồn nội tại (2/5) **+19,0**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Huyễn Thuật | Thần thoại | +23,8 | +21,0 | Cả hai |
| Lục Dực | Thần thoại | +22,0 | +20,5 | Cả hai |
| Thiên Cơ | Thần thoại | +19,6 | +21,4 | Cả hai |
| Lôi Vương | Thần thoại | +20,1 | +20,4 | Cả hai |
| Tinh Hà | Thần thoại | +15,0 | +10,3 | Chiêu |
| Mặc Vũ | Huyền thoại | +25,6 | +26,1 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +24,0 | +23,9 | Cả hai |
| Tơ Ảnh | Huyền thoại | +24,5 | +20,9 | Chiêu |
| Lân Vũ | Huyền thoại | +20,2 | +19,5 | Cả hai |
| Hỏa Phụng | Huyền thoại | +18,8 | +18,6 | Cả hai |
| Nguyệt Giải | Huyền thoại | +17,7 | +19,2 | Cả hai |
| Lạc Hồng | Huyền thoại | +15,9 | +18,8 | Cả hai |
| Thiết Giáp | Huyền thoại | +16,8 | +17,4 | Cả hai |
| Thang Vân | Huyền thoại | +16,7 | +17,3 | Cả hai |
| Thiên Túc | Huyền thoại | +13,4 | +15,1 | Cả hai |
| Ngọc Đao | Sử thi | +26,4 | +26,8 | Cả hai |
| Lưu Sa | Sử thi | +25,0 | +26,2 | Cả hai |
| Nhật Thực | Sử thi | +25,7 | +25,1 | Cả hai |
| Mộng Điệp | Sử thi | +23,2 | +23,7 | Cả hai |
| Thiên Hỏa | Sử thi | +22,4 | +22,2 | Cả hai |
| Cực Quang | Sử thi | +20,8 | +21,3 | Cả hai |
| Lôi Thần | Sử thi | +23,0 | +18,7 | Chiêu |
| Sơn Quân | Sử thi | +19,3 | +22,1 | Cả hai |
| Kiếm Hào | Sử thi | +18,8 | +19,9 | Cả hai |
| Hoàng Kim | Sử thi | +19,2 | +17,2 | Cả hai |
| Lưu Ly | Sử thi | +16,8 | +19,2 | Cả hai |
| Cổ Sương | Sử thi | +17,5 | +17,7 | Cả hai |
| Vá Mộng | Sử thi | +16,0 | +18,8 | Cả hai |
| Hải Uyên | Sử thi | +17,6 | +8,4 | Chiêu |
| Hải Nguyệt | Hiếm | +27,7 | +28,4 | Cả hai |
| Trân Châu | Hiếm | +25,6 | +23,4 | Cả hai |
| Cửu Vĩ | Hiếm | +24,3 | +23,1 | Cả hai |
| Băng Phách | Hiếm | +23,6 | +22,8 | Cả hai |
| Hắc Diệu | Hiếm | +23,6 | +22,8 | Cả hai |
| Xuyên Sơn | Hiếm | +23,3 | +22,8 | Cả hai |
| Bão Tuyết | Hiếm | +22,9 | +19,7 | Chiêu |
| Địa Chấn | Hiếm | +21,6 | +20,9 | Cả hai |
| Thủy Tiên | Hiếm | +22,0 | +20,0 | Cả hai |
| Vũ Anh | Hiếm | +18,2 | +22,1 | Nội tại |
| Hắc Hỏa | Hiếm | +19,9 | +19,6 | Cả hai |
| Hắc Lôi | Hiếm | +22,7 | +14,6 | Chiêu |
| Thạch Anh | Hiếm | +17,6 | +18,7 | Cả hai |
| Mật Vương | Hiếm | +13,0 | +15,3 | Cả hai |
| Thái Dương | Hiếm | +12,2 | +11,7 | Cả hai |
| Độc Đằng | Thường | +21,2 | +22,7 | Cả hai |
| Nhiệt Tuyền | Thường | +19,2 | +18,3 | Cả hai |
| Kim Ngân | Thường | +17,4 | +17,8 | Cả hai |
| Hàn Triều | Thường | +17,0 | +18,2 | Cả hai |
| Trúc Lâm | Thường | +17,8 | +16,2 | Cả hai |
| San Hô | Thường | +14,6 | +18,7 | Nội tại |
| Hồng Liên | Thường | +17,5 | +15,5 | Cả hai |
| Dung Nham | Thường | +16,3 | +16,1 | Cả hai |
| Lục Bình | Thường | +15,2 | +16,5 | Cả hai |
| Kẹo Bông | Thường | +14,1 | +16,3 | Cả hai |
| Bạo Vũ | Thường | +18,1 | +12,1 | Chiêu |
| Cổ Thụ | Thường | +14,3 | +15,2 | Cả hai |
| Dạ Quang | Thường | +15,2 | +12,9 | Cả hai |
| Yên Hà | Thường | +9,9 | +13,9 | Nội tại |
| Diều Giấy | Thường | +11,3 | +12,4 | Cả hai |
| Hàn Nguyệt | Cơ bản | +25,6 | +26,2 | Cả hai |
| Thương Hải | Cơ bản | +21,2 | +18,8 | Cả hai |
| Thanh Diệp | Cơ bản | +20,1 | +19,4 | Cả hai |
| Xích Diễm | Cơ bản | +20,0 | +18,4 | Cả hai |
| Thạch Sơn | Cơ bản | +17,4 | +17,5 | Cả hai |
| Lôi Vân | Cơ bản | +17,6 | +16,8 | Cả hai |
| Kim Quang | Cơ bản | +14,9 | +15,0 | Cả hai |
| Dạ Ảnh | Cơ bản | +12,2 | +13,2 | Cả hai |

Ít lợi nhất: Thái Dương, Diều Giấy, Dạ Ảnh. Nhiều lợi nhất: Hàn Nguyệt, Ngọc Đao, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 42,5% | 41,6% (Kim Quang) | 43,2% (Thanh Diệp) |
| Thường | 46,0% | 43,9% (Hàn Triều) | 47,4% (Bạo Vũ) |
| Hiếm | 49,1% | 47,8% (Trân Châu) | 51,0% (Xuyên Sơn) |
| Sử thi | 52,5% | 50,7% (Lưu Ly) | 53,9% (Lưu Sa) |
| Huyền thoại | 55,2% | 52,9% (Tơ Ảnh) | 56,4% (Lạc Hồng) |
| Thần thoại | 59,4% | 56,8% (Lôi Vương) | 61,9% (Tinh Hà) |

R² = 0,9979.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 19 | 8 | 0 | 0 |
| **3★, 7 điểm** | 100 | 81 | – | 28 | 3 | 1 |
| **5★, 7 điểm** | 100 | 92 | 72 | – | 11 | 2 |
| **+, 8 điểm** | 100 | 100 | 97 | 89 | – | 22 |
| **++, 9 điểm** | 100 | 100 | 99 | 98 | 78 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 36% | 63% | 83% | 99% | 100% |
| Ác mộng I, đảo 4 | 0% | 28% | 62% | 76% | 97% | 100% |
| Ác mộng I, đảo 7 | 0% | 24% | 64% | 83% | 98% | 100% |
| Ác mộng II, đảo 1 | 0% | 18% | 44% | 65% | 97% | 100% |
| Ác mộng II, đảo 4 | 1% | 21% | 40% | 60% | 92% | 99% |
| Ác mộng II, đảo 7 | 0% | 15% | 30% | 57% | 95% | 100% |
| Ác mộng III, đảo 1 | 0% | 1% | 5% | 13% | 61% | 79% |
| Ác mộng III, đảo 4 | 0% | 0% | 5% | 12% | 54% | 85% |
| Ác mộng III, đảo 7 | 0% | 1% | 6% | 13% | 56% | 86% |
| Cự Long nổi cuồng | 5% | 8% | 10% | 10% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 28% | 32% | 35% | 44% | 50% |
| Tháp, tầng leo tới trong một lượt | 21 | 26 | 28 | 29 | 31 | 34 |
| Trùm đảo 1, đội 3 con cùng cấp | 90% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 91% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 87% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 85% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 78% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 86% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 80% | 100% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +6,0 | Hộ Vệ | +7,6 |
| Kiếm Hào | Cuồng Kiếm | +7,8 | Thủ Kiếm | +7,9 |
| Cổ Thụ | Rễ Trói | +6,3 | Tán Che | +7,7 |
| Thiên Túc | Huyết Túc | +8,4 | Tinh Hộ | +8,4 |
| Lạc Hồng | Trống Trận | +6,8 | Trống Hội | +8,9 |
| Hỏa Phụng | Lửa Thiêng | +8,0 | Niết Bàn | +8,4 |
| Cửu Vĩ | Hồ Yêu | +7,6 | Hồ Tiên | +8,7 |
| Thang Vân | Mùa Vàng | +8,0 | Mùa Nước | +7,2 |
| Mặc Vũ | Cuồng Thảo | +8,6 | Thủy Mặc | +8,1 |
| Lục Dực | Thiên Phạt | +7,1 | Thiên Hộ | +4,4 |
| Lân Vũ | Lôi Kỵ | +9,3 | Cam Lộ | +9,2 |
| Lưỡng Nghi | Viêm Chủ | +6,8 | Hàn Chủ | +6,8 |
| Cổ Sương | Tuyết Lở | +7,7 | Cổ Sơn | +7,2 |
| Lưu Sa | Hỏa Châm | +6,1 | Sa Vương | +7,8 |
| Nguyệt Giải | Huyết Nguyệt | +7,4 | Minh Nguyệt | +6,5 |
| Thiên Cơ | Diệt Tinh | +7,5 | Thiên Thành | +7,3 |
| Thiết Giáp | Vạn Kiếm | +8,6 | Thiên Thuẫn | +9,5 |
| Lôi Vương | Cuồng Lôi | +8,1 | Tĩnh Lôi | +9,4 |
| Tơ Ảnh | Liệp Ảnh | +6,5 | Thiên Tằm | +8,3 |
| Huyễn Thuật | Phá Giới | +9,2 | Vĩnh Hằng | +7,6 |
