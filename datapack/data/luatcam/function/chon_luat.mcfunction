# Lệnh cho chủ phòng: /function luatcam:chon_luat {so:4}
# 1 nhảy, 2 chạy, 3 đánh quái, 4 ăn uống, 5 cúi người, 6 mở rương, 7 xuống nước, 8 chết
execute unless score #bat luatcam.bien matches 1 run return run tellraw @s {text:"[Luật Cấm] Trò chơi đang tắt, bật bằng /function luatcam:bat",color:"gray"}
$scoreboard players set #yeu_cau luatcam.bien $(so)
execute unless score #yeu_cau luatcam.bien matches 1..8 run return run tellraw @s {text:"[Luật Cấm] Chọn số từ 1 đến 8.",color:"gray"}
function luatcam:noi_bo/ngay_moi
