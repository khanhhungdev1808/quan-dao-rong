# Kết quả cân bằng

Tệp này do `node cong-cu/gia-lap.js` tự ghi, đừng sửa tay. Hai bên đều do máy đánh, rồng cấp 20, đội mẫu đủ vai (1 đỡ đòn, 2 cận chiến, 1 pháp sư, 1 khống chế, 1 hỗ trợ).

## 1. Đường sức mạnh theo độ hiếm

120.000 trận, mọi rồng 0 sao. Tỉ lệ thắng của đội có con rồng đó, so với các con cùng vai; 50% là ngang mức chung.

| Độ hiếm | Nền | Số rồng | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | ×1,00 | 8 | 42,6% | 41,4% (Kim Quang) | 43,1% (Xích Diễm) |
| Thường | ×1,05 | 15 | 46,2% | 45,3% (Nhiệt Tuyền) | 47,0% (Lục Bình) |
| Hiếm | ×1,10 | 15 | 49,6% | 48,8% (Băng Phách) | 50,2% (Bão Tuyết) |
| Sử thi | ×1,15 | 14 | 53,3% | 52,4% (Lưu Sa) | 54,2% (Sơn Quân) |
| Huyền thoại | ×1,20 | 8 | 56,7% | 56,0% (Hỏa Phụng) | 57,4% (Nguyệt Giải) |
| Thần thoại | ×1,25 | 2 | 60,5% | 60,2% (Tinh Hà) | 60,8% (Lục Dực) |

Mỗi bậc hiếm hơn thêm trung bình **3,54 điểm phần trăm** thắng. Độ thẳng của đường: R² = 0,9997 (1 là thẳng tuyệt đối). Từng con lệch khỏi đường trung bình 0,48 điểm; lệch nhất là Kim Quang, -1,3 điểm. Sai số của phép đo khoảng ±0,7 điểm.

## 2. Độ hiếm × sao × bậc

Một con ở nấc đó, năm đồng đội và đối thủ đều 0 sao. 6000 trận mỗi ô.

| Độ hiếm | 0★ | 1★ | 2★ | 3★ | 4★ | 5★ | + | ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Cơ bản | 42% | 44% | 48% | 50% | 53% | 54% | 63% | 71% |
| Thường | 46% | 47% | 51% | 55% | 55% | 57% | 63% | 70% |
| Hiếm | 50% | 52% | 56% | 58% | 60% | 64% | 70% | 78% |
| Sử thi | 54% | 56% | 59% | 62% | 65% | 66% | 74% | 80% |
| Huyền thoại | 57% | 58% | 62% | 63% | 67% | 69% | 76% | 81% |
| Thần thoại | 59% | 63% | 65% | 69% | 71% | 74% | 81% | 87% |

## 3. Vai trò

60.000 trận giữa các đội xếp tùy ý, không cần đủ vai. Ô là tỉ lệ thắng khi đội có chừng ấy con thuộc vai đó.

| Vai | Không có | 1 con | 2 con | Từ 3 con |
| --- | ---: | ---: | ---: | ---: |
| Đỡ đòn | 49,6% | 49,0% | 50,8% | 56,2% |
| Đấu sĩ | 49,6% | 50,9% | 49,4% | 44,8% |
| Sát thủ | 50,2% | 50,0% | 49,7% | 47,7% |
| Pháp sư | 50,3% | 50,2% | 50,0% | 47,7% |
| Khống chế | 50,5% | 50,3% | 49,2% | 48,5% |
| Hỗ trợ | 46,3% | 52,4% | 50,5% | 46,9% |

## 4. Cả đội gặp cả đội

Hàng đánh cột, ô là tỉ lệ thắng của hàng. Cả sáu con cùng độ hiếm và cùng nấc. 3000 trận mỗi ô. Thần thoại chưa đủ rồng để lập đội nên không có ở đây.

|  | Cơ bản 0★ | Cơ bản 5★ | Cơ bản ++ | Hiếm 0★ | Hiếm 5★ | Sử thi 0★ | Sử thi 5★ | Sử thi ++ | Huyền thoại 0★ | Huyền thoại 5★ | Huyền thoại ++ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Cơ bản 0★** | – | 0 | 0 | 14 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| **Cơ bản 5★** | 100 | – | 0 | 89 | 14 | 72 | 5 | 0 | 12 | 0 | 0 |
| **Cơ bản ++** | 100 | 100 | – | 100 | 91 | 99 | 75 | 6 | 93 | 17 | 0 |
| **Hiếm 0★** | 86 | 11 | 0 | – | 2 | 24 | 0 | 0 | 25 | 0 | 0 |
| **Hiếm 5★** | 100 | 86 | 9 | 98 | – | 92 | 22 | 0 | 90 | 24 | 0 |
| **Sử thi 0★** | 94 | 28 | 1 | 76 | 8 | – | 3 | 0 | 29 | 0 | 0 |
| **Sử thi 5★** | 100 | 95 | 25 | 100 | 78 | 97 | – | 2 | 97 | 27 | 0 |
| **Sử thi ++** | 100 | 100 | 94 | 100 | 100 | 100 | 98 | – | 100 | 98 | 30 |
| **Huyền thoại 0★** | 100 | 89 | 7 | 75 | 10 | 71 | 3 | 0 | – | 1 | 0 |
| **Huyền thoại 5★** | 100 | 100 | 83 | 100 | 76 | 100 | 73 | 2 | 99 | – | 0 |
| **Huyền thoại ++** | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 70 | 100 | 100 | – |

## 5. Tinh thông

Một con học 7 điểm, cả trận còn lại chưa học. Cùng đội, cùng đối thủ, cùng hạt ngẫu nhiên. Cột là số điểm phần trăm thắng tăng thêm.

Trung bình: dồn Chiêu (5/2) **+19,7**, dồn nội tại (2/5) **+19,3**.

| Rồng | Độ hiếm | Dồn Chiêu | Dồn nội tại | Hướng nên học |
| --- | ---: | ---: | ---: | ---: |
| Lục Dực | Thần thoại | +24,5 | +21,9 | Cả hai |
| Tinh Hà | Thần thoại | +17,3 | +12,9 | Chiêu |
| Mặc Vũ | Huyền thoại | +24,7 | +23,3 | Cả hai |
| Lưỡng Nghi | Huyền thoại | +23,1 | +22,0 | Cả hai |
| Lân Vũ | Huyền thoại | +20,1 | +20,0 | Cả hai |
| Thang Vân | Huyền thoại | +19,7 | +19,4 | Cả hai |
| Hỏa Phụng | Huyền thoại | +19,9 | +18,8 | Cả hai |
| Lạc Hồng | Huyền thoại | +16,1 | +18,5 | Cả hai |
| Nguyệt Giải | Huyền thoại | +17,0 | +16,4 | Cả hai |
| Thiên Túc | Huyền thoại | +12,0 | +13,9 | Cả hai |
| Lưu Sa | Sử thi | +27,2 | +28,5 | Cả hai |
| Ngọc Đao | Sử thi | +27,6 | +26,4 | Cả hai |
| Nhật Thực | Sử thi | +24,0 | +24,6 | Cả hai |
| Mộng Điệp | Sử thi | +23,2 | +23,9 | Cả hai |
| Cực Quang | Sử thi | +22,9 | +22,7 | Cả hai |
| Thiên Hỏa | Sử thi | +22,6 | +21,6 | Cả hai |
| Sơn Quân | Sử thi | +21,0 | +23,3 | Cả hai |
| Lôi Thần | Sử thi | +23,6 | +18,9 | Chiêu |
| Kiếm Hào | Sử thi | +19,9 | +21,0 | Cả hai |
| Cổ Sương | Sử thi | +19,4 | +20,1 | Cả hai |
| Hoàng Kim | Sử thi | +19,2 | +16,6 | Cả hai |
| Lưu Ly | Sử thi | +17,6 | +17,4 | Cả hai |
| Vá Mộng | Sử thi | +15,7 | +18,6 | Cả hai |
| Hải Uyên | Sử thi | +19,1 | +9,7 | Chiêu |
| Hải Nguyệt | Hiếm | +28,2 | +30,7 | Cả hai |
| Hắc Diệu | Hiếm | +24,8 | +25,6 | Cả hai |
| Cửu Vĩ | Hiếm | +24,0 | +24,2 | Cả hai |
| Trân Châu | Hiếm | +24,4 | +22,9 | Cả hai |
| Xuyên Sơn | Hiếm | +22,8 | +23,4 | Cả hai |
| Thủy Tiên | Hiếm | +22,6 | +21,4 | Cả hai |
| Băng Phách | Hiếm | +21,8 | +21,2 | Cả hai |
| Địa Chấn | Hiếm | +21,9 | +20,7 | Cả hai |
| Bão Tuyết | Hiếm | +22,3 | +20,1 | Cả hai |
| Vũ Anh | Hiếm | +19,0 | +21,7 | Cả hai |
| Thạch Anh | Hiếm | +18,4 | +20,2 | Cả hai |
| Hắc Lôi | Hiếm | +24,1 | +14,5 | Chiêu |
| Hắc Hỏa | Hiếm | +19,6 | +18,4 | Cả hai |
| Mật Vương | Hiếm | +17,7 | +16,4 | Cả hai |
| Thái Dương | Hiếm | +12,1 | +10,9 | Cả hai |
| Độc Đằng | Thường | +22,0 | +23,2 | Cả hai |
| Hàn Triều | Thường | +21,4 | +22,2 | Cả hai |
| Nhiệt Tuyền | Thường | +20,2 | +19,8 | Cả hai |
| Kim Ngân | Thường | +19,6 | +19,6 | Cả hai |
| Dung Nham | Thường | +18,2 | +18,0 | Cả hai |
| San Hô | Thường | +16,4 | +18,9 | Cả hai |
| Trúc Lâm | Thường | +17,6 | +16,8 | Cả hai |
| Hồng Liên | Thường | +17,4 | +16,1 | Cả hai |
| Lục Bình | Thường | +15,8 | +17,6 | Cả hai |
| Kẹo Bông | Thường | +15,8 | +17,6 | Cả hai |
| Cổ Thụ | Thường | +14,1 | +15,5 | Cả hai |
| Bạo Vũ | Thường | +17,0 | +12,2 | Chiêu |
| Dạ Quang | Thường | +12,8 | +12,6 | Cả hai |
| Yên Hà | Thường | +10,8 | +13,4 | Cả hai |
| Diều Giấy | Thường | +11,0 | +11,5 | Cả hai |
| Hàn Nguyệt | Cơ bản | +25,8 | +27,1 | Cả hai |
| Thanh Diệp | Cơ bản | +20,9 | +19,8 | Cả hai |
| Thương Hải | Cơ bản | +19,5 | +18,4 | Cả hai |
| Xích Diễm | Cơ bản | +19,3 | +17,4 | Cả hai |
| Lôi Vân | Cơ bản | +18,9 | +17,1 | Cả hai |
| Thạch Sơn | Cơ bản | +17,4 | +18,3 | Cả hai |
| Kim Quang | Cơ bản | +14,8 | +16,7 | Cả hai |
| Dạ Ảnh | Cơ bản | +12,1 | +14,6 | Cả hai |

Ít lợi nhất: Diều Giấy, Thái Dương, Dạ Quang. Nhiều lợi nhất: Ngọc Đao, Lưu Sa, Hải Nguyệt.

## 6. Khi mọi rồng đều tối đa

5 sao, bậc ++, Tinh thông 5/4. 80.000 trận. Kiểm tra đường độ hiếm còn thẳng ở cuối game không.

| Độ hiếm | Trung bình | Thấp nhất | Cao nhất |
| --- | ---: | ---: | ---: |
| Cơ bản | 43,1% | 41,9% (Kim Quang) | 44,0% (Thương Hải) |
| Thường | 46,3% | 45,1% (Hàn Triều) | 47,4% (Cổ Thụ) |
| Hiếm | 49,4% | 48,5% (Trân Châu) | 50,1% (Thạch Anh) |
| Sử thi | 53,2% | 52,5% (Mộng Điệp) | 54,4% (Lôi Thần) |
| Huyền thoại | 56,4% | 54,9% (Nguyệt Giải) | 57,2% (Mặc Vũ) |
| Thần thoại | 61,3% | 60,5% (Lục Dực) | 62,1% (Tinh Hà) |

R² = 0,9948.

## 7. Đầu tư gặp đầu tư

Hai đội ngẫu nhiên, khác nhau mức nâng cấp. 3000 trận mỗi ô, hàng đánh cột.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **0★** | – | 1 | 0 | 0 | 0 | 0 |
| **0★, 7 điểm** | 99 | – | 18 | 7 | 0 | 0 |
| **3★, 7 điểm** | 100 | 82 | – | 29 | 3 | 0 |
| **5★, 7 điểm** | 100 | 93 | 71 | – | 9 | 1 |
| **+, 8 điểm** | 100 | 100 | 97 | 91 | – | 21 |
| **++, 9 điểm** | 100 | 100 | 100 | 99 | 79 | – |

## 8. Độ khó đấu máy

300 trận mỗi ô, đội ngẫu nhiên, để máy tự đánh. Người chơi chọn đội khắc hệ sẽ thắng nhiều hơn.

|  | 0★ | 0★, 7 điểm | 3★, 7 điểm | 5★, 7 điểm | +, 8 điểm | ++, 9 điểm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ác mộng I, đảo 1 | 0% | 35% | 59% | 76% | 98% | 100% |
| Ác mộng I, đảo 4 | 0% | 29% | 56% | 75% | 97% | 100% |
| Ác mộng I, đảo 7 | 0% | 23% | 57% | 77% | 99% | 100% |
| Ác mộng II, đảo 1 | 0% | 16% | 37% | 61% | 94% | 100% |
| Ác mộng II, đảo 4 | 0% | 14% | 34% | 52% | 92% | 99% |
| Ác mộng II, đảo 7 | 0% | 12% | 35% | 47% | 91% | 98% |
| Ác mộng III, đảo 1 | 0% | 1% | 4% | 13% | 52% | 82% |
| Ác mộng III, đảo 4 | 0% | 0% | 4% | 9% | 45% | 73% |
| Ác mộng III, đảo 7 | 0% | 2% | 6% | 10% | 48% | 84% |
| Cự Long nổi cuồng | 5% | 8% | 10% | 10% | 14% | 16% |
| Cự Long, phần máu bào mỗi lượt | 18% | 27% | 31% | 34% | 43% | 48% |
| Tháp, tầng leo tới trong một lượt | 20 | 27 | 28 | 29 | 32 | 33 |
| Trùm đảo 1, đội 3 con cùng cấp | 93% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 2, đội 4 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 3, đội 5 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 4, đội 6 con cùng cấp | 89% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 5, đội 6 con cùng cấp | 85% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 6, đội 6 con cùng cấp | 82% | 99% | 100% | 100% | 100% | 100% |
| Trùm đảo 7, đội 6 con cùng cấp | 79% | 100% | 100% | 100% | 100% | 100% |
| Trùm đảo 8, đội 6 con cùng cấp | 73% | 100% | 100% | 100% | 100% | 100% |

## 9. Thức tỉnh

Số điểm phần trăm thắng tăng thêm của mỗi nhánh.

| Rồng | Nhánh một |  | Nhánh hai |  |
| --- | ---: | ---: | ---: | ---: |
| Tinh Hà | Thiên Thể | +7,6 | Hộ Vệ | +9,8 |
| Kiếm Hào | Cuồng Kiếm | +6,6 | Thủ Kiếm | +7,0 |
| Cổ Thụ | Rễ Trói | +6,2 | Tán Che | +8,0 |
| Thiên Túc | Huyết Túc | +7,7 | Thiết Giáp | +6,4 |
| Lạc Hồng | Trống Trận | +3,9 | Trống Hội | +7,0 |
| Hỏa Phụng | Lửa Thiêng | +9,1 | Niết Bàn | +6,7 |
| Cửu Vĩ | Hồ Yêu | +7,0 | Hồ Tiên | +6,0 |
| Thang Vân | Mùa Vàng | +9,1 | Mùa Nước | +8,8 |
| Mặc Vũ | Cuồng Thảo | +6,8 | Thủy Mặc | +8,2 |
| Lục Dực | Thiên Phạt | +7,2 | Thiên Hộ | +5,7 |
| Lân Vũ | Lôi Kỵ | +8,7 | Cam Lộ | +9,2 |
| Lưỡng Nghi | Viêm Chủ | +8,9 | Hàn Chủ | +9,2 |
| Cổ Sương | Tuyết Lở | +9,1 | Cổ Sơn | +9,8 |
| Lưu Sa | Hỏa Châm | +5,7 | Sa Vương | +6,2 |
| Nguyệt Giải | Huyết Nguyệt | +8,0 | Minh Nguyệt | +9,8 |
