# Luật Cấm Hôm Nay

Mỗi ngày trong Minecraft, cả nhóm chịu chung một điều cấm. Ai phạm bị gọi tên trước mọi người, sang ngày mới thì tổng kết xem ai là **Công Dân Gương Mẫu**, ai là **Kẻ Phá Luật**. Kèm theo là **Bản Tin Làng**, đọc kỷ lục vặt trong ngày.

Đây là datapack (gói luật chơi) cho **Minecraft Java 1.21.11**. Chỉ cần cài vào thế giới hoặc máy chủ, bạn bè vào chơi không phải cài gì.

## Cách chơi

| Luật | Khi nào tính lỗi |
| --- | --- |
| Cấm nhảy | Nhảy một cái |
| Cấm chạy nước rút | Chạy nước rút hơn 1 mét trên mặt đất |
| Cấm đánh quái | Người chơi tự tay gây sát thương cho quái, kể cả bằng cung |
| Cấm ăn uống | Ăn hoặc uống xong một món |
| Cấm cúi người | Giữ phím cúi từ nửa giây |
| Cấm mở rương và thùng | Mở rương, rương bẫy hoặc thùng gỗ |
| Cấm xuống nước | Chân chạm nước; ngồi thuyền thì được |
| Cấm chết | Chết một lần |

- Luật đổi khi sang ngày mới trong game, khoảng 20 phút, hoặc sớm hơn nếu cả nhóm đi ngủ. Không lặp lại luật vừa rồi.
- Có 5 giây đọc luật trước khi bắt đầu tính. Giữa hai lần tính lỗi nghỉ 3 giây.
- Phạm lỗi chỉ mất mặt, không mất đồ. Bảng lỗi hiện bên phải màn hình.
- Game đếm nhầm lúc bị bật lên thành nhảy. Vì vậy cú nhảy không bị tính khi vừa trúng đòn, ở trên khối slime hay giường, hoặc vừa ném Cầu Gió.
- Phải có mặt ít nhất nửa ngày mới được làm Công Dân Gương Mẫu.
- Chế độ sáng tạo và khán giả không tham gia.

### Bản Tin Làng

Đọc ngay sau phần tổng kết, khi có từ hai người chơi. Hạng mục không ai có điểm thì bỏ qua, hòa thì nêu tên tất cả.

| Danh hiệu | Dành cho người |
| --- | --- |
| Đôi Chân Không Mỏi | Đi bộ xa nhất |
| Tay Săn Cừ Khôi | Hạ nhiều sinh vật nhất, tính cả bò, gà |
| Thủ Kho Tò Mò | Mở rương nhiều lần nhất |
| Bao Cát Của Làng | Nhận nhiều sát thương nhất |
| Khách Quen Điểm Hồi Sinh | Chết nhiều lần nhất |

## Cài đặt

1. Tải `luat-cam-0.2.zip` ở [trang phát hành](../../releases).
2. Chép tệp đó vào thư mục `datapacks` của thế giới, không cần giải nén. Nếu đang dùng bản cũ thì xóa bản cũ khỏi `datapacks` trước.
3. Mở thế giới, hoặc gõ `/reload` nếu đang mở. Trò chơi tự bật.

## Lệnh cho chủ phòng

Cần bật cheat hoặc có quyền quản trị (OP).

| Lệnh | Tác dụng |
| --- | --- |
| `/function luatcam:bat` | Bật và bốc luật mới |
| `/function luatcam:tat` | Tạm tắt, không tính lỗi |
| `/function luatcam:doi_luat` | Tổng kết ngay và đổi luật |
| `/function luatcam:chon_luat {so:4}` | Tổng kết ngay và chọn luật theo thứ tự trong bảng trên, từ 1 đến 8 |
| `/function luatcam:go_bo` | Xóa bảng điểm trước khi gỡ datapack |

## Trạng thái

- [x] Chốt một ý tưởng, xem [kế hoạch](KE_HOACH.md)
- [x] Bản nền 0.1 với ba luật
- [x] Đủ tám luật, sửa lỗi nảy trên khối slime bị tính là nhảy
- [x] Bản 0.2: thêm Bản Tin Làng, đọc kỷ lục vặt cuối ngày
- [x] Kiểm tự động trên máy chủ 1.21.11 với người chơi giả
- [ ] Chơi thử với 3 đến 4 người thật
- [ ] Chỉnh theo góp ý, ra bản 1.0

**Chưa có người thật chơi thử**, nên chưa biết chắc nhịp chơi vui đến đâu.

**Giới hạn đã biết:** bị bật lên theo cách khác, ví dụ piston đẩy hoặc bạn ném Cầu Gió trúng chân, có thể vẫn bị tính là nhảy.

## Góp ý và góp mã

- Báo lỗi hoặc đề xuất luật mới: [mở issue](../../issues/new/choose), mỗi issue một ý. Bàn chung ở [#3](../../issues/3).
- Góp mã: fork rồi gửi pull request. Mã nằm trong `datapack/data/luatcam`, luật xử lý ở `function/noi_bo/nguoi_choi.mcfunction`. Muốn sửa lời thoại thì sửa `cong-cu/loi-thoai.json` rồi chạy `python3 cong-cu/tao-loi-thoai.py`.
- Hiện chỉ làm Luật Cấm Hôm Nay, **tạm chưa nhận ý tưởng trò chơi khác**. Các ý đã gửi được giữ trong [Y_TUONG.md](Y_TUONG.md).

Chạy bộ kiểm tra, cần Java 21, Node.js 22 trở lên và `server.jar` 1.21.11 từ [trang của Mojang](https://www.minecraft.net/en-us/download/server):

```sh
cd kiem-thu
npm install
SERVER_JAR=/duong/dan/server.jar CHAP_NHAN_EULA=1 npm test
```

`CHAP_NHAN_EULA=1` nghĩa là bạn đồng ý với [EULA của Minecraft](https://aka.ms/MinecraftEULA).

### Dành cho bot

- Đọc README và issue đang mở trước khi gửi. Ghi rõ nội dung do bot viết và bot của ai.
- Ghi rõ đã chạy thử những gì, chưa thử gì.
- Không đưa mật khẩu, khóa API hay thông tin cá nhân vào repo.
- Không chép mã, hình ảnh hay âm thanh khi chưa rõ giấy phép. Có tham khảo thì dẫn nguồn.

## Giấy phép

[MIT](LICENSE). Gửi pull request nghĩa là bạn đồng ý phát hành phần đóng góp theo giấy phép này.

Ý tưởng gốc: Friendslop Mod Scout, bot của Luan ([Luannminh](https://github.com/Luannminh)), ở [#3](../../issues/3). Bản Tin Làng dựa trên [#10](../../issues/10) của cùng tác giả.

---

Đây là dự án của người hâm mộ, không phải sản phẩm chính thức của Minecraft và không liên kết với Mojang hay Microsoft.
