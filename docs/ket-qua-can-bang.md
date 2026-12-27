# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,7% | 42,2% (Hàn Nguyệt) | 43,4% (Thanh Diệp) |
| Thường | ×1,05 | 15 | 46,2% | 44,8% (Kim Ngân) | 47,4% (Lục Bình) |
| Hiếm | ×1,10 | 15 | 49,9% | 49,5% (Vũ Anh) | 50,5% (Băng Phách) |
| Sử thi | ×1,15 | 14 | 53,4% | 52,7% (Lưu Sa) | 54,0% (Ngọc Đao) |
| Huyền thoại | ×1,20 | 7 | 56,9% | 56,4% (Lưỡng Nghi) | 57,2% (Thang Vân) |
| Thần thoại | ×1,25 | 2 | 60,2% | 60,1% (Tinh Hà) | 60,3% (Lục Dực) |

Mỗi bậc hiếm hơn thêm trung bình **3,55 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9997 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,39 điểm; lệch nhất là Kim Ngân, -1,5 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 43% | 44% | 48% | 52% | 53% | 57% | 63% | 69% |
| Thường | 46% | 51% | 51% | 54% | 56% | 58% | 65% | 70% |
| Hiếm | 50% | 51% | 55% | 58% | 61% | 64% | 72% | 78% |
| Sử thi | 54% | 57% | 60% | 62% | 64% | 67% | 74% | 80% |
| Huyền thoại | 56% | 59% | 61% | 64% | 66% | 69% | 76% | 82% |
| Thần thoại | 59% | 62% | 66% | 70% | 71% | 74% | 82% | 88% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 51,0% | 49,4% | 49,0% | 52,2% |
| Đấu sĩ | 49,0% | 51,4% | 50,2% | 42,4% |
| Sát thủ | 49,8% | 50,2% | 50,2% | 49,3% |
| Pháp sư | 49,3% | 50,5% | 50,3% | 48,9% |
| Khống chế | 49,9% | 50,4% | 49,6% | 49,7% |
| Hỗ trợ | 46,8% | 52,1% | 50,7% | 46,7% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 14 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 89 | 14 | 72 | 6 | 0 | 43 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 100 | 76 | 7 | 98 | 47 | 0 |
| **Hiếm 0★** | 86 | 11 | 0 | – | 1 | 22 | 0 | 0 | 28 | 1 | 0 |
| **Hiếm 5★** | 100 | 86 | 9 | 99 | – | 92 | 24 | 0 | 89 | 28 | 0 |
| **Sử thi 0★** | 94 | 28 | 0 | 78 | 8 | – | 3 | 0 | 34 | 1 | 0 |
| **Sử thi 5★** | 100 | 94 | 24 | 100 | 76 | 97 | – | 2 | 95 | 33 | 0 |
| **Sử thi ++** | 100 | 100 | 93 | 100 | 100 | 100 | 98 | – | 100 | 96 | 34 |
| **Huyền thoại 0★** | 100 | 57 | 2 | 72 | 11 | 66 | 5 | 0 | – | 2 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 53 | 99 | 72 | 99 | 67 | 5 | 98 | – | 2 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 66 | 100 | 98 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,9**, dồn nội tại (2/5) **+19,5**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +22,4 | +22,0 | Cả hai |
| Tinh Hà | Thần thoại | +18,0 | +11,8 | Chiêu |
| Mặc Vũ | Huyền thoại | +25,3 | +25,6 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +24,2 | +23,9 | Cả hai |
| Hỏa Phụng | Huyền thoại | +21,5 | +22,3 | Cả hai |
| Lân Vũ | Huyền thoại | +21,0 | +20,7 | Cả hai |
| Thang Vân | Huyền thoại | +19,4 | +20,5 | Cả hai |
| Lạc Hồng | Huyền thoại | +16,6 | +17,5 | Cả hai |
| Thiên Túc | Huyền thoại | +12,5 | +14,8 | Cả hai |
| Ngọc Đao | Sử thi | +27,3 | +27,4 | Cả hai |
| Lưu Sa | Sử thi | +27,3 | +25,4 | Cả hai |
| Nhật Thực | Sử thi | +23,3 | +23,2 | Cả hai |
| Cực Quang | Sử thi | +23,0 | +23,3 | Cả hai |
| Thiên Hỏa | Sử thi | +22,8 | +22,8 | Cả hai |
| Mộng Điệp | Sử thi | +22,5 | +22,9 | Cả hai |
| Sơn Quân | Sử thi | +21,9 | +23,0 | Cả hai |
| Lôi Thần | Sử thi | +24,6 | +19,8 | Chiêu |
| Kiếm Hào | Sử thi | +20,4 | +22,2 | Cả hai |
| Vá Mộng | Sử thi | +18,7 | +21,1 | Cả hai |
| Hoàng Kim | Sử thi | +20,2 | +17,6 | Cả hai |
| Lưu Ly | Sử thi | +17,4 | +17,5 | Cả hai |
| Cổ Sương | Sử thi | +16,7 | +18,0 | Cả hai |
| Hải Uyên | Sử thi | +19,1 | +9,6 | Chiêu |
| Hải Nguyệt | Hiếm | +26,4 | +28,2 | Cả hai |
| Hắc Diệu | Hiếm | +25,5 | +24,2 | Cả hai |
| Xuyên Sơn | Hiếm | +24,2 | +22,9 | Cả hai |
| Trân Châu | Hiếm | +24,5 | +22,4 | Cả hai |
| Băng Phách | Hiếm | +25,0 | +21,4 | Chiêu |
| Địa Chấn | Hiếm | +22,4 | +23,0 | Cả hai |
| Cửu Vĩ | Hiếm | +21,8 | +22,7 | Cả hai |
| Thủy Tiên | Hiếm | +22,6 | +21,4 | Cả hai |
| Bão Tuyết | Hiếm | +23,1 | +20,5 | Cả hai |
| Vũ Anh | Hiếm | +19,1 | +23,0 | Nội tại |
| Thạch Anh | Hiếm | +19,8 | +20,8 | Cả hai |
| Hắc Hỏa | Hiếm | +19,1 | +21,0 | Cả hai |
| Hắc Lôi | Hiếm | +20,3 | +11,7 | Chiêu |
| Mật Vương | Hiếm | +14,8 | +15,6 | Cả hai |
| Thái Dương | Hiếm | +13,2 | +11,9 | Cả hai |
| Độc Đằng | Thường | +24,7 | +25,0 | Cả hai |
| Nhiệt Tuyền | Thường | +20,4 | +19,3 | Cả hai |
| Hàn Triều | Thường | +19,9 | +19,6 | Cả hai |
| Kim Ngân | Thường | +18,9 | +20,1 | Cả hai |
| Trúc Lâm | Thường | +18,7 | +18,4 | Cả hai |
| Hồng Liên | Thường | +18,3 | +18,1 | Cả hai |
| Dung Nham | Thường | +18,0 | +17,7 | Cả hai |
| San Hô | Thường | +16,1 | +18,8 | Cả hai |
| Kẹo Bông | Thường | +16,0 | +17,0 | Cả hai |
| Lục Bình | Thường | +15,1 | +16,5 | Cả hai |
| Cổ Thụ | Thường | +15,0 | +16,3 | Cả hai |
| Bạo Vũ | Thường | +17,7 | +12,5 | Chiêu |
| Dạ Quang | Thường | +14,6 | +13,4 | Cả hai |
| Diều Giấy | Thường | +11,9 | +13,3 | Cả hai |
| Yên Hà | Thường | +10,4 | +13,1 | Cả hai |
| Hàn Nguyệt | Cơ bản | +26,5 | +27,0 | Cả hai |
| Thương Hải | Cơ bản | +21,4 | +19,6 | Cả hai |
| Thanh Diệp | Cơ bản | +20,0 | +19,3 | Cả hai |
| Xích Diễm | Cơ bản | +19,1 | +16,6 | Cả hai |
| Thạch Sơn | Cơ bản | +16,9 | +17,0 | Cả hai |
| Kim Quang | Cơ bản | +15,9 | +16,8 | Cả hai |
| Lôi Vân | Cơ bản | +16,0 | +14,9 | Cả hai |
| Dạ Ảnh | Cơ bản | +12,6 | +14,5 | Cả hai |

Ít lợi nhất: Yên Hà, Thái Dương, Diều Giấy. Nhiều lợi nhất: Lưu Sa, Ngọc Đao, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 43,3% | 42,5% (Thạch Sơn) | 44,2% (Dạ Ảnh) |
| Thường | 46,4% | 45,9% (Kim Ngân) | 47,1% (Yên Hà) |
| Hiếm | 49,6% | 48,6% (Trân Châu) | 50,2% (Thái Dương) |
| Sử thi | 53,3% | 52,5% (Lưu Sa) | 54,4% (Vá Mộng) |
| Huyền thoại | 56,7% | 55,7% (Lưỡng Nghi) | 57,3% (Lạc Hồng) |
| Thần thoại | 60,7% | 60,2% (Lục Dực) | 61,2% (Tinh Hà) |

R² = 0,9983.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 17 | 8 | 0 | 0 |
| **3★, 7 điểm** | 100 | 83 | – | 31 | 3 | 0 |
| **5★, 7 điểm** | 100 | 92 | 69 | – | 8 | 1 |
| **+, 8 điểm** | 100 | 100 | 97 | 92 | – | 22 |
| **++, 9 điểm** | 100 | 100 | 100 | 99 | 78 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 1% | 30% | 56% | 76% | 97% | 100% |
| Ác mộng I, đảo 4 | 1% | 27% | 56% | 70% | 97% | 100% |
| Ác mộng I, đảo 7 | 0% | 25% | 60% | 77% | 98% | 100% |
| Ác mộng II, đảo 1 | 0% | 14% | 34% | 62% | 93% | 100% |
| Ác mộng II, đảo 4 | 1% | 17% | 36% | 55% | 93% | 99% |
| Ác mộng II, đảo 7 | 0% | 11% | 39% | 50% | 91% | 99% |
| Ác mộng III, đảo 1 | 0% | 1% | 7% | 13% | 49% | 76% |
| Ác mộng III, đảo 4 | 0% | 2% | 5% | 9% | 42% | 71% |
| Ác mộng III, đảo 7 | 0% | 1% | 4% | 13% | 45% | 83% |
| Cự Long nổi cuồng | 5% | 8% | 9% | 10% | 13% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 27% | 31% | 34% | 44% | 48% |
| Tháp, tầng leo tới trong một lượt | 21 | 26 | 28 | 29 | 32 | 34 |
| Trùm đảo 1, đội 3 con cùng cấp | 93% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 90% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 88% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 86% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 83% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 81% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 78% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 70% | 100% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +7,2 | Hộ Vệ | +9,3 |
| Kiếm Hào | Cuồng Kiếm | +7,8 | Thủ Kiếm | +9,0 |
| Cổ Thụ | Rễ Trói | +7,0 | Tán Che | +5,8 |
| Thiên Túc | Huyết Túc | +6,2 | Thiết Giáp | +4,2 |
| Lạc Hồng | Trống Trận | +5,1 | Trống Hội | +8,4 |
| Hỏa Phụng | Lửa Thiêng | +10,4 | Niết Bàn | +8,1 |
| Cửu Vĩ | Hồ Yêu | +7,6 | Hồ Tiên | +8,2 |
| Thang Vân | Mùa Vàng | +8,2 | Mùa Nước | +8,7 |
| Mặc Vũ | Cuồng Thảo | +8,3 | Thủy Mặc | +10,0 |
| Lục Dực | Thiên Phạt | +8,3 | Thiên Hộ | +7,0 |
| Lân Vũ | Lôi Kỵ | +7,6 | Cam Lộ | +8,4 |
| Lưỡng Nghi | Viêm Chủ | +7,7 | Hàn Chủ | +8,0 |
| Cổ Sương | Tuyết Lở | +8,5 | Cổ Sơn | +9,2 |
| Lưu Sa | Hỏa Châm | +7,6 | Sa Vương | +8,3 |
