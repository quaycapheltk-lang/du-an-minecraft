# Lệnh cho chủ phòng: tổng kết ngay và đổi sang luật khác.
execute unless score #bat luatcam.bien matches 1 run return run tellraw @s {text:"[Luật Cấm] Trò chơi đang tắt, bật bằng /function luatcam:bat",color:"gray"}
function luatcam:noi_bo/ngay_moi
