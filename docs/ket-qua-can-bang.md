# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,7% | 42,3% (Hàn Nguyệt) | 43,1% (Dạ Ảnh) |
| Thường | ×1,05 | 15 | 46,2% | 45,8% (Nhiệt Tuyền) | 46,8% (Kẹo Bông) |
| Hiếm | ×1,10 | 15 | 50,0% | 49,1% (Xuyên Sơn) | 50,8% (Băng Phách) |
| Sử thi | ×1,15 | 14 | 53,3% | 52,4% (Nhật Thực) | 53,7% (Cực Quang) |
| Huyền thoại | ×1,20 | 7 | 56,9% | 56,5% (Mặc Vũ) | 57,7% (Thiên Túc) |
| Thần thoại | ×1,25 | 2 | 60,6% | 60,3% (Tinh Hà) | 60,9% (Lục Dực) |

Mỗi bậc hiếm hơn thêm trung bình **3,56 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9998 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,35 điểm; lệch nhất là Nhật Thực, -1,0 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 43% | 45% | 48% | 50% | 54% | 55% | 62% | 69% |
| Thường | 48% | 50% | 52% | 55% | 56% | 58% | 64% | 69% |
| Hiếm | 50% | 54% | 55% | 58% | 61% | 64% | 71% | 78% |
| Sử thi | 54% | 56% | 60% | 62% | 65% | 66% | 74% | 81% |
| Huyền thoại | 55% | 60% | 61% | 65% | 66% | 69% | 75% | 81% |
| Thần thoại | 59% | 63% | 65% | 68% | 71% | 74% | 82% | 88% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 50,7% | 49,4% | 49,5% | 52,3% |
| Đấu sĩ | 49,4% | 50,8% | 50,1% | 46,2% |
| Sát thủ | 50,2% | 50,1% | 49,2% | 48,1% |
| Pháp sư | 49,8% | 49,9% | 50,6% | 49,5% |
| Khống chế | 49,9% | 50,0% | 50,4% | 49,1% |
| Hỗ trợ | 46,6% | 52,3% | 50,6% | 46,7% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 15 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 88 | 13 | 72 | 6 | 0 | 45 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 100 | 76 | 6 | 97 | 50 | 0 |
| **Hiếm 0★** | 85 | 12 | 0 | – | 2 | 23 | 0 | 0 | 28 | 0 | 0 |
| **Hiếm 5★** | 100 | 87 | 9 | 98 | – | 93 | 23 | 0 | 89 | 28 | 0 |
| **Sử thi 0★** | 94 | 28 | 0 | 77 | 7 | – | 2 | 0 | 33 | 1 | 0 |
| **Sử thi 5★** | 100 | 95 | 24 | 100 | 77 | 98 | – | 2 | 95 | 34 | 1 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 96 | 33 |
| **Huyền thoại 0★** | 100 | 56 | 3 | 72 | 11 | 67 | 5 | 0 | – | 2 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 50 | 100 | 72 | 99 | 66 | 4 | 98 | – | 2 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 99 | 67 | 100 | 98 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+14,5**, dồn nội tại (2/5) **+14,9**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thần thoại | +20,1 | +17,8 | Cả hai |
| Lục Dực | Thần thoại | +19,8 | +11,6 | Chiêu |
| Thiên Túc | Huyền thoại | +27,9 | +11,8 | Chiêu |
| Lạc Hồng | Huyền thoại | +17,2 | +20,8 | Nội tại |
| Lưỡng Nghi | Huyền thoại | +15,8 | +19,6 | Nội tại |
| Thang Vân | Huyền thoại | +12,2 | +19,5 | Nội tại |
| Hỏa Phụng | Huyền thoại | +11,9 | +18,3 | Nội tại |
| Lân Vũ | Huyền thoại | +9,4 | +16,5 | Nội tại |
| Mặc Vũ | Huyền thoại | +13,4 | +9,8 | Chiêu |
| Mộng Điệp | Sử thi | +26,5 | +18,0 | Chiêu |
| Nhật Thực | Sử thi | +21,3 | +19,4 | Cả hai |
| Thiên Hỏa | Sử thi | +21,2 | +16,6 | Chiêu |
| Lôi Thần | Sử thi | +19,2 | +14,2 | Chiêu |
| Vá Mộng | Sử thi | +13,4 | +18,6 | Nội tại |
| Cực Quang | Sử thi | +16,5 | +15,0 | Cả hai |
| Hải Uyên | Sử thi | +19,6 | +10,5 | Chiêu |
| Lưu Ly | Sử thi | +13,1 | +16,0 | Cả hai |
| Ngọc Đao | Sử thi | +10,7 | +14,9 | Nội tại |
| Kiếm Hào | Sử thi | +7,2 | +17,0 | Nội tại |
| Cổ Sương | Sử thi | +9,5 | +12,5 | Nội tại |
| Hoàng Kim | Sử thi | +14,8 | +5,9 | Chiêu |
| Sơn Quân | Sử thi | +5,6 | +15,0 | Nội tại |
| Lưu Sa | Sử thi | +6,2 | +11,4 | Nội tại |
| Cửu Vĩ | Hiếm | +17,6 | +20,6 | Nội tại |
| Hắc Diệu | Hiếm | +19,2 | +15,8 | Chiêu |
| Băng Phách | Hiếm | +15,2 | +18,3 | Nội tại |
| Mật Vương | Hiếm | +14,8 | +18,2 | Nội tại |
| Thủy Tiên | Hiếm | +12,1 | +20,2 | Nội tại |
| Bão Tuyết | Hiếm | +18,0 | +13,2 | Chiêu |
| Hải Nguyệt | Hiếm | +13,6 | +16,6 | Cả hai |
| Thái Dương | Hiếm | +20,0 | +7,6 | Chiêu |
| Vũ Anh | Hiếm | +8,2 | +17,9 | Nội tại |
| Hắc Hỏa | Hiếm | +12,8 | +12,0 | Cả hai |
| Trân Châu | Hiếm | +15,2 | +8,3 | Chiêu |
| Thạch Anh | Hiếm | +10,6 | +12,2 | Cả hai |
| Xuyên Sơn | Hiếm | +7,6 | +13,4 | Nội tại |
| Hắc Lôi | Hiếm | +15,8 | +4,7 | Chiêu |
| Địa Chấn | Hiếm | +8,1 | +8,7 | Cả hai |
| Diều Giấy | Thường | +22,2 | +15,5 | Chiêu |
| Bạo Vũ | Thường | +19,0 | +18,7 | Cả hai |
| Kẹo Bông | Thường | +15,5 | +21,6 | Nội tại |
| Lục Bình | Thường | +12,0 | +22,4 | Nội tại |
| Yên Hà | Thường | +19,3 | +13,4 | Chiêu |
| Hồng Liên | Thường | +16,7 | +16,0 | Cả hai |
| Kim Ngân | Thường | +14,7 | +18,0 | Nội tại |
| Dạ Quang | Thường | +14,2 | +17,4 | Nội tại |
| Dung Nham | Thường | +12,4 | +13,4 | Cả hai |
| San Hô | Thường | +9,3 | +16,3 | Nội tại |
| Nhiệt Tuyền | Thường | +15,0 | +10,4 | Chiêu |
| Trúc Lâm | Thường | +11,2 | +14,1 | Cả hai |
| Độc Đằng | Thường | +12,4 | +12,5 | Cả hai |
| Hàn Triều | Thường | +10,9 | +12,0 | Cả hai |
| Cổ Thụ | Thường | +6,6 | +8,1 | Cả hai |
| Kim Quang | Cơ bản | +16,1 | +22,8 | Nội tại |
| Thanh Diệp | Cơ bản | +19,8 | +18,8 | Cả hai |
| Xích Diễm | Cơ bản | +13,7 | +15,0 | Cả hai |
| Hàn Nguyệt | Cơ bản | +15,3 | +13,1 | Cả hai |
| Thương Hải | Cơ bản | +16,2 | +12,0 | Chiêu |
| Dạ Ảnh | Cơ bản | +10,6 | +13,8 | Nội tại |
| Thạch Sơn | Cơ bản | +8,8 | +13,5 | Nội tại |
| Lôi Vân | Cơ bản | +10,0 | +8,7 | Cả hai |

Ít lợi nhất: Cổ Thụ, Địa Chấn, Lôi Vân. Nhiều lợi nhất: Kim Quang, Mộng Điệp, Thiên Túc.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 44,6% | 38,5% (Hàn Nguyệt) | 51,6% (Dạ Ảnh) |
| Thường | 49,1% | 43,4% (Độc Đằng) | 59,7% (Diều Giấy) |
| Hiếm | 47,7% | 40,4% (Trân Châu) | 56,0% (Thái Dương) |
| Sử thi | 51,4% | 42,5% (Lưu Sa) | 56,9% (Mộng Điệp) |
| Huyền thoại | 56,8% | 47,2% (Mặc Vũ) | 71,5% (Thiên Túc) |
| Thần thoại | 62,2% | 57,5% (Lục Dực) | 66,8% (Tinh Hà) |

R² = 0,9014.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 5★ | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 3 | 0 | 0 | 0 |
| **5★** | 97 | – | 5 | 0 | 0 |
| **5★, 7 điểm** | 100 | 95 | – | 12 | 3 |
| **+, 8 điểm** | 100 | 100 | 88 | – | 27 |
| **++, 9 điểm** | 100 | 100 | 97 | 73 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 5★ | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 5% | 48% | 92% | 97% |
| Ác mộng I, đảo 4 | 1% | 8% | 60% | 94% | 98% |
| Ác mộng I, đảo 7 | 0% | 7% | 61% | 96% | 99% |
| Ác mộng II, đảo 1 | 0% | 0% | 20% | 75% | 90% |
| Ác mộng II, đảo 4 | 0% | 2% | 27% | 72% | 89% |
| Ác mộng II, đảo 7 | 0% | 0% | 20% | 65% | 92% |
| Ác mộng III, đảo 1 | 0% | 0% | 4% | 30% | 57% |
| Ác mộng III, đảo 4 | 0% | 0% | 3% | 25% | 52% |
| Ác mộng III, đảo 7 | 0% | 0% | 2% | 15% | 48% |
| Cự Long nổi cuồng | 6% | 7% | 10% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 23% | 30% | 38% | 43% |
| Tháp, tầng leo tới trong một lượt | 20 | 24 | 28 | 30 | 32 |
| Trùm đảo 1, đội cùng cấp | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội cùng cấp | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội cùng cấp | 81% | 99% | 100% | 100% | 100% |
| Trùm đảo 7, đội cùng cấp | 88% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội cùng cấp | 85% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +1,6 | Hộ Vệ | +6,6 |
| Kiếm Hào | Cuồng Kiếm | +6,7 | Thủ Kiếm | +8,2 |
| Cổ Thụ | Rễ Trói | +2,7 | Tán Che | +16,7 |
| Lạc Hồng | Trống Trận | −5,8 | Trống Hội | +7,0 |
| Hỏa Phụng | Lửa Thiêng | +14,7 | Niết Bàn | +10,3 |
| Cửu Vĩ | Hồ Yêu | +9,5 | Hồ Tiên | +4,2 |
| Thang Vân | Mùa Vàng | −0,6 | Mùa Nước | +6,3 |
| Mặc Vũ | Cuồng Thảo | +7,1 | Thủy Mặc | +3,2 |
| Lục Dực | Thiên Phạt | +4,8 | Thiên Hộ | +5,1 |
| Lân Vũ | Lôi Kỵ | +6,8 | Cam Lộ | +5,0 |
| Lưỡng Nghi | Viêm Chủ | +6,6 | Hàn Chủ | +3,7 |
| Cổ Sương | Tuyết Lở | +7,6 | Cổ Sơn | +5,9 |
| Lưu Sa | Hỏa Châm | +7,4 | Sa Vương | +7,0 |
