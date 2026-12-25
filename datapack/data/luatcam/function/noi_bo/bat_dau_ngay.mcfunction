execute store result score #ngay luatcam.bien run time query day
# Lần đầu bốc 1 trong 8. Những lần sau cộng thêm 1 đến 7 rồi quay vòng, nên không trùng luật vừa rồi.
execute unless score #luat luatcam.bien matches 1..8 store result score #luat luatcam.bien run random value 1..8
execute store result score #boc luatcam.bien run random value 0..6
scoreboard players operation #luat luatcam.bien += #boc luatcam.bien
scoreboard players operation #luat luatcam.bien %= #so_luat luatcam.bien
scoreboard players add #luat luatcam.bien 1
# Chủ phòng chỉ định bằng lệnh chon_luat thì dùng luật đó.
execute if score #yeu_cau luatcam.bien matches 1..8 run scoreboard players operation #luat luatcam.bien = #yeu_cau luatcam.bien
scoreboard players reset #yeu_cau luatcam.bien
# 5 giây đầu chưa tính lỗi để mọi người kịp đọc.
scoreboard players set #an_han luatcam.bien 100
scoreboard players set #dai luatcam.bien 0
scoreboard players reset * luatcam.loi
scoreboard players reset * luatcam.gio
scoreboard players set @a[gamemode=!creative,gamemode=!spectator] luatcam.loi 0
scoreboard objectives setdisplay sidebar luatcam.loi
title @a times 10 70 20
title @a title {text:"LUẬT CẤM HÔM NAY",color:"red",bold:true}
function luatcam:loi_thoai/ten_luat
execute as @a at @s run playsound minecraft:block.bell.use master @s
execute as @a run function luatcam:loi_thoai/cong_bo
function luatcam:ban_tin/dat_lai
