# Tiếng chiêu của rồng

Mỗi rồng có một tệp `am/c-<tên>.mp3`, gồm cả đoạn lấy đà lẫn cú nổ. Cú nổ nằm đúng giây ghi ở `RIENG` trong `am.js` (1,95 giây, riêng Thiết Giáp và Tơ Ảnh 1,75 giây). Trận chạy 2x, 3x thì game bỏ bớt đoạn đầu để cú nổ vẫn khớp hình.

- Chưa nạp kịp thì game dùng tiếng chung của hệ như trước.
- Chỉ giữ trong bộ nhớ tiếng của những rồng đang ở trong trận.
- Công thức trộn từng con: `cong-cu/tieng-chieu.txt`. `@` là canh đỉnh tiếng, `>` là canh đầu tiếng, số sau đó là giây so với cú nổ, rồi tới độ to (dB), `x` là tốc độ phát. Dấu `*` là chiêu hỗ trợ, tiếng nhẹ hơn.

Nguồn: ElevenLabs Sound Effects (gói miễn phí, không dùng để kinh doanh, có ghi nguồn trong Cài đặt), và các kho CC0: gói npm `game-sound-effects` (Kenney, OpenGameArt, Freesound), `sfx-brain-kit` (Wyzowl).
