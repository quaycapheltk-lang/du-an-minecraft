# Mỗi tick: game vẫn đếm khi sáng tạo hoặc làm khán giả, nên lúc rời cuộc chơi thì chốt số,
# lúc trở lại thì bỏ phần đếm trong thời gian đó. Bảng đã bị gỡ thì hai dòng này tự không chạy.
execute if score #san luatcam.bt_bien matches 1 as @a[gamemode=!survival,gamemode=!adventure,tag=!luatcam.bt_ngoai] run function luatcam:ban_tin/ra_ngoai
execute if score #san luatcam.bt_bien matches 1 as @a[gamemode=!creative,gamemode=!spectator,tag=luatcam.bt_ngoai] run function luatcam:ban_tin/tro_lai
