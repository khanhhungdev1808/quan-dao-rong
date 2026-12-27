# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,4% | 41,0% (Kim Quang) | 43,5% (Xích Diễm) |
| Thường | ×1,05 | 15 | 46,1% | 45,2% (Kim Ngân) | 47,1% (Lục Bình) |
| Hiếm | ×1,10 | 15 | 49,4% | 48,2% (Trân Châu) | 50,7% (Bão Tuyết) |
| Sử thi | ×1,15 | 14 | 53,2% | 52,3% (Lôi Thần) | 54,2% (Kiếm Hào) |
| Huyền thoại | ×1,20 | 8 | 56,4% | 55,6% (Lân Vũ) | 57,1% (Thang Vân) |
| Thần thoại | ×1,25 | 3 | 60,7% | 60,3% (Lục Dực) | 61,1% (Thiên Cơ) |

Mỗi bậc hiếm hơn thêm trung bình **3,57 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9987 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,66 điểm; lệch nhất là Kim Quang, -1,4 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 44% | 46% | 47% | 50% | 53% | 54% | 63% | 70% |
| Thường | 46% | 49% | 51% | 53% | 54% | 57% | 62% | 69% |
| Hiếm | 49% | 52% | 55% | 58% | 59% | 63% | 71% | 77% |
| Sử thi | 54% | 56% | 59% | 62% | 64% | 66% | 73% | 80% |
| Huyền thoại | 56% | 59% | 62% | 63% | 66% | 69% | 74% | 80% |
| Thần thoại | 59% | 63% | 65% | 69% | 70% | 73% | 82% | 88% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 49,7% | 49,1% | 50,8% | 55,2% |
| Đấu sĩ | 48,9% | 50,8% | 51,1% | 46,6% |
| Sát thủ | 50,4% | 50,0% | 48,6% | 48,0% |
| Pháp sư | 50,5% | 50,1% | 49,6% | 48,6% |
| Khống chế | 50,4% | 50,2% | 49,6% | 48,4% |
| Hỗ trợ | 47,3% | 51,9% | 50,8% | 46,4% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 14 | 0 | 7 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 88 | 14 | 71 | 6 | 0 | 12 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 90 | 100 | 76 | 6 | 92 | 17 | 0 |
| **Hiếm 0★** | 86 | 12 | 0 | – | 1 | 23 | 0 | 0 | 25 | 0 | 0 |
| **Hiếm 5★** | 100 | 86 | 10 | 99 | – | 92 | 24 | 0 | 90 | 25 | 0 |
| **Sử thi 0★** | 93 | 29 | 0 | 77 | 8 | – | 3 | 0 | 29 | 0 | 0 |
| **Sử thi 5★** | 100 | 94 | 24 | 100 | 76 | 97 | – | 2 | 96 | 28 | 0 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 98 | 32 |
| **Huyền thoại 0★** | 100 | 88 | 8 | 75 | 10 | 71 | 4 | 0 | – | 0 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 83 | 100 | 75 | 100 | 72 | 2 | 100 | – | 0 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 69 | 100 | 100 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,6**, dồn nội tại (2/5) **+19,3**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +24,6 | +22,8 | Cả hai |
| Thiên Cơ | Thần thoại | +18,5 | +20,5 | Cả hai |
| Tinh Hà | Thần thoại | +16,6 | +9,9 | Chiêu |
| Mặc Vũ | Huyền thoại | +24,5 | +24,1 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +24,0 | +23,2 | Cả hai |
| Hỏa Phụng | Huyền thoại | +21,0 | +21,7 | Cả hai |
| Lân Vũ | Huyền thoại | +21,7 | +20,3 | Cả hai |
| Thang Vân | Huyền thoại | +18,9 | +21,4 | Cả hai |
| Nguyệt Giải | Huyền thoại | +18,3 | +17,6 | Cả hai |
| Lạc Hồng | Huyền thoại | +15,3 | +20,3 | Nội tại |
| Thiên Túc | Huyền thoại | +11,8 | +15,6 | Nội tại |
| Ngọc Đao | Sử thi | +28,7 | +27,5 | Cả hai |
| Lưu Sa | Sử thi | +25,2 | +26,6 | Cả hai |
| Nhật Thực | Sử thi | +23,6 | +24,7 | Cả hai |
| Mộng Điệp | Sử thi | +21,8 | +22,8 | Cả hai |
| Sơn Quân | Sử thi | +21,9 | +22,6 | Cả hai |
| Cực Quang | Sử thi | +22,2 | +21,8 | Cả hai |
| Thiên Hỏa | Sử thi | +22,2 | +21,2 | Cả hai |
| Kiếm Hào | Sử thi | +21,1 | +20,9 | Cả hai |
| Lôi Thần | Sử thi | +20,9 | +17,9 | Chiêu |
| Vá Mộng | Sử thi | +18,2 | +20,4 | Cả hai |
| Cổ Sương | Sử thi | +18,7 | +18,2 | Cả hai |
| Hoàng Kim | Sử thi | +19,2 | +15,6 | Chiêu |
| Lưu Ly | Sử thi | +15,4 | +16,9 | Cả hai |
| Hải Uyên | Sử thi | +19,6 | +10,8 | Chiêu |
| Hải Nguyệt | Hiếm | +27,3 | +29,0 | Cả hai |
| Hắc Diệu | Hiếm | +24,5 | +24,2 | Cả hai |
| Cửu Vĩ | Hiếm | +24,0 | +23,9 | Cả hai |
| Trân Châu | Hiếm | +25,0 | +22,5 | Cả hai |
| Băng Phách | Hiếm | +24,5 | +22,5 | Cả hai |
| Xuyên Sơn | Hiếm | +22,2 | +22,9 | Cả hai |
| Địa Chấn | Hiếm | +22,4 | +21,7 | Cả hai |
| Thủy Tiên | Hiếm | +21,7 | +21,8 | Cả hai |
| Bão Tuyết | Hiếm | +21,8 | +18,3 | Chiêu |
| Vũ Anh | Hiếm | +19,7 | +20,2 | Cả hai |
| Hắc Lôi | Hiếm | +23,2 | +14,5 | Chiêu |
| Hắc Hỏa | Hiếm | +18,3 | +18,9 | Cả hai |
| Thạch Anh | Hiếm | +18,0 | +19,0 | Cả hai |
| Mật Vương | Hiếm | +14,1 | +15,5 | Cả hai |
| Thái Dương | Hiếm | +12,5 | +11,1 | Cả hai |
| Độc Đằng | Thường | +22,5 | +23,2 | Cả hai |
| Nhiệt Tuyền | Thường | +20,0 | +19,0 | Cả hai |
| Hàn Triều | Thường | +19,4 | +19,0 | Cả hai |
| Kim Ngân | Thường | +19,2 | +19,2 | Cả hai |
| San Hô | Thường | +15,6 | +20,0 | Nội tại |
| Dung Nham | Thường | +17,8 | +17,0 | Cả hai |
| Trúc Lâm | Thường | +17,4 | +17,1 | Cả hai |
| Hồng Liên | Thường | +17,0 | +17,0 | Cả hai |
| Kẹo Bông | Thường | +15,8 | +17,4 | Cả hai |
| Cổ Thụ | Thường | +15,7 | +16,8 | Cả hai |
| Lục Bình | Thường | +15,5 | +16,1 | Cả hai |
| Bạo Vũ | Thường | +17,8 | +13,1 | Chiêu |
| Dạ Quang | Thường | +14,6 | +12,8 | Cả hai |
| Yên Hà | Thường | +11,0 | +14,2 | Nội tại |
| Diều Giấy | Thường | +11,2 | +12,9 | Cả hai |
| Hàn Nguyệt | Cơ bản | +26,6 | +27,1 | Cả hai |
| Thương Hải | Cơ bản | +21,4 | +19,5 | Cả hai |
| Thanh Diệp | Cơ bản | +21,0 | +19,4 | Cả hai |
| Xích Diễm | Cơ bản | +19,1 | +17,6 | Cả hai |
| Thạch Sơn | Cơ bản | +17,5 | +17,8 | Cả hai |
| Lôi Vân | Cơ bản | +16,7 | +16,6 | Cả hai |
| Kim Quang | Cơ bản | +16,5 | +16,0 | Cả hai |
| Dạ Ảnh | Cơ bản | +11,5 | +16,4 | Nội tại |

Ít lợi nhất: Thái Dương, Diều Giấy, Yên Hà. Nhiều lợi nhất: Hàn Nguyệt, Ngọc Đao, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 43,0% | 42,5% (Thương Hải) | 43,6% (Thanh Diệp) |
| Thường | 45,9% | 45,0% (Diều Giấy) | 46,9% (Cổ Thụ) |
| Hiếm | 49,3% | 48,2% (Trân Châu) | 50,7% (Bão Tuyết) |
| Sử thi | 53,2% | 52,3% (Thiên Hỏa) | 54,4% (Sơn Quân) |
| Huyền thoại | 56,5% | 55,4% (Hỏa Phụng) | 57,2% (Thang Vân) |
| Thần thoại | 60,6% | 59,8% (Thiên Cơ) | 61,9% (Tinh Hà) |

R² = 0,9975.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 20 | 7 | 0 | 0 |
| **3★, 7 điểm** | 100 | 80 | – | 29 | 3 | 0 |
| **5★, 7 điểm** | 100 | 93 | 71 | – | 9 | 2 |
| **+, 8 điểm** | 100 | 100 | 97 | 91 | – | 20 |
| **++, 9 điểm** | 100 | 100 | 100 | 98 | 80 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 36% | 64% | 77% | 98% | 100% |
| Ác mộng I, đảo 4 | 1% | 31% | 63% | 73% | 98% | 100% |
| Ác mộng I, đảo 7 | 0% | 28% | 57% | 79% | 98% | 100% |
| Ác mộng II, đảo 1 | 0% | 15% | 39% | 59% | 91% | 100% |
| Ác mộng II, đảo 4 | 1% | 15% | 36% | 61% | 95% | 96% |
| Ác mộng II, đảo 7 | 0% | 12% | 29% | 53% | 93% | 99% |
| Ác mộng III, đảo 1 | 0% | 0% | 5% | 14% | 55% | 77% |
| Ác mộng III, đảo 4 | 0% | 2% | 3% | 8% | 50% | 77% |
| Ác mộng III, đảo 7 | 0% | 2% | 7% | 15% | 50% | 82% |
| Cự Long nổi cuồng | 5% | 8% | 10% | 10% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 27% | 31% | 35% | 43% | 49% |
| Tháp, tầng leo tới trong một lượt | 21 | 26 | 29 | 29 | 32 | 34 |
| Trùm đảo 1, đội 3 con cùng cấp | 95% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 90% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 78% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 82% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 78% | 100% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +6,5 | Hộ Vệ | +7,8 |
| Kiếm Hào | Cuồng Kiếm | +7,0 | Thủ Kiếm | +6,8 |
| Cổ Thụ | Rễ Trói | +7,0 | Tán Che | +9,2 |
| Thiên Túc | Huyết Túc | +6,6 | Thiết Giáp | +4,3 |
| Lạc Hồng | Trống Trận | +6,2 | Trống Hội | +6,6 |
| Hỏa Phụng | Lửa Thiêng | +9,0 | Niết Bàn | +7,0 |
| Cửu Vĩ | Hồ Yêu | +8,1 | Hồ Tiên | +7,2 |
| Thang Vân | Mùa Vàng | +8,0 | Mùa Nước | +7,1 |
| Mặc Vũ | Cuồng Thảo | +6,6 | Thủy Mặc | +8,5 |
| Lục Dực | Thiên Phạt | +7,6 | Thiên Hộ | +6,4 |
| Lân Vũ | Lôi Kỵ | +8,0 | Cam Lộ | +6,5 |
| Lưỡng Nghi | Viêm Chủ | +7,8 | Hàn Chủ | +8,4 |
| Cổ Sương | Tuyết Lở | +8,6 | Cổ Sơn | +8,5 |
| Lưu Sa | Hỏa Châm | +7,6 | Sa Vương | +8,2 |
| Nguyệt Giải | Huyết Nguyệt | +8,1 | Minh Nguyệt | +7,7 |
| Thiên Cơ | Diệt Tinh | +10,7 | Thiên Thành | +10,2 |
