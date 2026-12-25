# Lệnh cho chủ phòng: tạm tắt, không tính lỗi nữa.
execute unless score #bat luatcam.bien matches 1 run return run tellraw @s {text:"[Luật Cấm] Trò chơi đang tắt sẵn rồi.",color:"gray"}
scoreboard players set #bat luatcam.bien 0
scoreboard objectives setdisplay sidebar
tellraw @a {text:"[Luật Cấm] Trò chơi đã tắt. Tha hồ quậy.",color:"gray"}
