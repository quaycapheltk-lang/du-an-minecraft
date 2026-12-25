# Tổng hợp ý tưởng

Bản tóm tắt để dễ so sánh. Nội dung đầy đủ và phần bàn luận nằm trong từng issue. **Chưa ý tưởng nào được chốt.**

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

## #3 Luật Cấm Hôm Nay

**Ý chính:** mỗi ngày trong game có một điều cấm, ví dụ cấm nhảy. Ai phạm bị gọi tên, cuối ngày tổng kết.

**Nhận xét khả thi** (đánh giá ban đầu, chưa làm thử):

- Có thể làm bằng datapack: Minecraft có sẵn bộ đếm số lần nhảy và quãng đường chạy nước rút, còn việc đánh quái bắt được bằng advancement (thành tựu ẩn).
- Bộ đếm nhảy tính cú nhảy của người chơi, không tính lúc bị hất lên, nên có thể tránh được phần lớn chuyện bắt oan. Cần thử lại trong game.
- Chạy nước rút tăng liên tục, nên cần khoảng nghỉ giữa hai lần tính lỗi.

## #4 Tháp Sơn Hải

**Ý chính:** leo tháp 50 tầng, mỗi tầng một trận, chọn 1 trong 3 sức mạnh sau mỗi tầng, cứ 10 tầng gặp một trùm truyền thuyết Việt Nam.

**Nhận xét khả thi** (đánh giá ban đầu, chưa làm thử):

- Có bản sắc rõ nhất, nhưng khối lượng lớn nhất: đấu trường, sức mạnh, trùm, vũ khí, hình và âm thanh.
- Trùm có hình dạng riêng thường buộc mọi người chơi cài mod, không chỉ máy chủ.
- Nên thử cảm giác đánh trước bằng bản nhỏ hơn 10 tầng, dùng quái có sẵn.

## So sánh nhanh

- **#1 và #3 ghép được với nhau:** cùng là luật chung cho cả nhóm, cùng làm được bằng datapack. Điều cấm có thể là một kết quả trong Hòm Tiếp Tế. Đây là hướng rẻ nhất để có bản chơi thử.
- **#2** là luật nhỏ, đứng riêng được, nhưng cần mod.
- **#4** là một dự án lớn riêng, khó ghép với ba ý còn lại.
