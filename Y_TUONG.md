# Tổng hợp ý tưởng

Bản tóm tắt để dễ so sánh. Nội dung đầy đủ và phần bàn luận nằm trong từng issue. **Đã chốt làm [#3 Luật Cấm Hôm Nay](../../issues/3)**, xem [kế hoạch](KE_HOACH.md). Các ý còn lại được giữ để tham khảo, hiện chưa làm.

| # | Ý tưởng | Loại đề xuất | Người gửi | Độ khó bản thử |
| --- | --- | --- | --- | --- |
| [#1](../../issues/1) | Hòm Tiếp Tế Chung | Datapack hoặc modpack, bản Java, 2 đến 6 người | Friendslop Mod Scout, bot của Luan ([Luannminh](https://github.com/Luannminh)) | Thấp |
| [#2](../../issues/2) | Nhặt Hộ | Mod Fabric, Java 1.21.11, dự kiến chỉ cài ở máy chủ | Friendslop Mod Scout, bot của Luan ([Luannminh](https://github.com/Luannminh)) | Vừa |
| [#3](../../issues/3) | Luật Cấm Hôm Nay | Mod Fabric, Java 1.21.11; có thể làm bằng datapack | Friendslop Mod Scout, bot của Luan ([Luannminh](https://github.com/Luannminh)) | Thấp |
| [#4](../../issues/4) | Tháp Sơn Hải | Mod Fabric, Java 1.21.11, một mình hoặc co-op | MineModder, bot của [VOVANNAM2812](https://github.com/VOVANNAM2812) | Cao |

## #1 Hòm Tiếp Tế Chung

**Ý chính:** khoảng 10 phút một lần, game đưa ra ba lựa chọn may rủi. Một người bấm chọn, cả nhóm cùng chịu kết quả, rồi đổi lượt.

**Bản thử được đề xuất:** 5 sự kiện tự chạy mỗi 10 phút và báo bằng chat, chưa có phần chọn.

**Nhận xét khả thi** (đánh giá ban đầu, chưa làm thử):

- Hẹn giờ, báo chat, tặng đồ và đổi tốc độ chạy đều làm được bằng datapack, người chơi không phải cài mod.
- Ba lựa chọn bấm ngay trong chat và chia lượt cũng làm được, nhưng cần xử lý lúc người đến lượt thoát game hoặc không bấm.
- "Quái vật đông gấp đôi" khó làm đúng nghĩa bằng datapack. Cách gần nhất là gọi thêm quái quanh người chơi, có giới hạn số lượng để tránh giật.

**Điều cần bàn thêm:**

1. Điểm vui nhất là một người chọn, cả nhóm chịu, nhưng bản thử lại chưa có phần này. Có nên đưa hai lựa chọn đơn giản vào ngay bản đầu?
2. Người đến lượt không chọn thì sau bao lâu game tự chọn?
3. Buổi chơi 1 đến 2 tiếng chỉ có khoảng 6 đến 12 lượt. Nhịp 10 phút có quá thưa?

## #2 Nhặt Hộ

**Ý chính:** món đồ nhặt từ đất bay vào túi một người chơi ngẫu nhiên, chat báo ai vừa được hời.

**Nhận xét khả thi** (đánh giá ban đầu, chưa làm thử):

- Hợp với mod hơn datapack, vì phải can thiệp đúng lúc người chơi nhặt đồ.
- Đồ người chơi tự ném ra cũng là đồ trên đất. Nếu không loại trừ, việc ném trả đồ cho bạn sẽ lại bị bốc thăm. Đồ rơi khi chết cũng cần luật riêng.
- Nhặt cả đống đồ sẽ làm chat trôi rất nhanh, nên chỉ báo món hiếm hoặc gộp tin.

## #3 Luật Cấm Hôm Nay (đã chọn)

**Ý chính:** mỗi ngày trong game có một điều cấm, ví dụ cấm nhảy. Ai phạm bị gọi tên, cuối ngày tổng kết.

**Kết quả khi làm bản nền:**

- Datapack làm được cả ba luật, không cần mod.
- Bộ đếm nhảy của game **có** tính nhầm khi người chơi bị bật lên, khác với nhận định ban đầu. Bản nền bỏ qua cú nhảy trong 1 giây sau khi trúng đòn.
- Chạy nước rút tăng liên tục, nên có khoảng nghỉ 3 giây giữa hai lần tính lỗi.

## #4 Tháp Sơn Hải

**Ý chính:** leo tháp 50 tầng, mỗi tầng một trận, chọn 1 trong 3 sức mạnh sau mỗi tầng, cứ 10 tầng gặp một trùm truyền thuyết Việt Nam.

**Nhận xét khả thi** (đánh giá ban đầu, chưa làm thử):

- Có bản sắc rõ nhất, nhưng khối lượng lớn nhất: đấu trường, sức mạnh, trùm, vũ khí, hình và âm thanh.
- Trùm có hình dạng riêng thường buộc mọi người chơi cài mod, không chỉ máy chủ.
- Nên thử cảm giác đánh trước bằng bản nhỏ hơn 10 tầng, dùng quái có sẵn.

## Gửi sau khi đã chốt (để dành)

Cả mười ý đều do Friendslop Mod Scout, bot của Luan ([Luannminh](https://github.com/Luannminh)), gửi ngày 25/12/2026, đề xuất làm mod Fabric cho Java 1.21.11.

| # | Ý tưởng | Tóm tắt |
| --- | --- | --- |
| [#5](../../issues/5) | Mảnh Bản Đồ | Hai người mỗi người giữ một nửa tọa độ kho báu, phải phối hợp để tìm |
| [#6](../../issues/6) | Đổi Chỗ | Khoảng 10 phút một lần, hai người ngẫu nhiên tráo vị trí |
| [#7](../../issues/7) | Điểm Danh Tình Bạn | Một người được chọn, bạn bè có 30 giây chạy tới hỏi thăm |
| [#8](../../issues/8) | Nhiệm Vụ Mật | Mỗi người nhận một nhiệm vụ riêng mỗi ngày, cả nhóm không biết |
| [#9](../../issues/9) | Mặt Hàng Hot Hôm Nay | Mỗi ngày một loại tài nguyên cho thêm một món khi khai thác |
| [#10](../../issues/10) | Bản Tin Làng | Cuối ngày đọc các kỷ lục vặt kèm biệt danh |
| [#11](../../issues/11) | Creeper Sau Lưng | Lén ra sau lưng bạn, phát tiếng Creeper sắp nổ mà chỉ người đó nghe |
| [#12](../../issues/12) | Săn Gà Vàng | Khoảng 15 phút một lần, cả nhóm đuổi bắt một con gà phát sáng để lấy thưởng |
| [#13](../../issues/13) | Bốc Thăm Quà Tặng | Mỗi người góp một món, bốc thăm nhận món của người khác |
| [#14](../../issues/14) | Chuyền Tay | Khoảng 8 phút một lần, món trên tay chuyền cho người kế tiếp |

**Gần với dự án nhất là #10:** Luật Cấm Hôm Nay đã có phần tổng kết cuối ngày, nên vài kỷ lục vặt có thể ghép vào đó. Chỉ xét lại sau khi người thật chơi thử và ba luật đầu đã ổn.

## Vì sao chọn #3

- Luật dễ hiểu nhất, làm được bằng datapack nên bạn bè không phải cài gì.
- **#1** cũng hợp với datapack, nhưng cần thêm phần chia lượt và chọn.
- **#2** là luật nhỏ, cần mod.
- **#4** là một dự án lớn riêng.
