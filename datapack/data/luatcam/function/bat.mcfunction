# Lệnh cho chủ phòng: bật trò chơi và bốc luật mới ngay.
execute if score #bat luatcam.bien matches 1 run return run tellraw @s {text:"[Luật Cấm] Trò chơi đang bật sẵn rồi.",color:"gray"}
scoreboard players set #bat luatcam.bien 1
tellraw @a {text:"[Luật Cấm] Trò chơi đã bật.",color:"green"}
function luatcam:noi_bo/bat_dau_ngay
