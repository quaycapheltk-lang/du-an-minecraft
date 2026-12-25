execute store result score #ngay luatcam.bien run time query day
# Lần đầu bốc 1 trong 3. Những lần sau cộng thêm 1 hoặc 2 rồi quay vòng, nên không trùng luật vừa rồi.
execute unless score #luat luatcam.bien matches 1..3 store result score #luat luatcam.bien run random value 1..3
execute store result score #boc luatcam.bien run random value 0..1
scoreboard players operation #luat luatcam.bien += #boc luatcam.bien
scoreboard players operation #luat luatcam.bien %= #3 luatcam.bien
scoreboard players add #luat luatcam.bien 1
# 5 giây đầu chưa tính lỗi để mọi người kịp đọc.
scoreboard players set #an_han luatcam.bien 100
scoreboard players set #dai luatcam.bien 0
scoreboard players reset * luatcam.loi
scoreboard players reset * luatcam.gio
scoreboard players set @a[gamemode=!creative,gamemode=!spectator] luatcam.loi 0
scoreboard objectives setdisplay sidebar luatcam.loi
title @a times 10 70 20
title @a title {text:"LUẬT CẤM HÔM NAY",color:"red",bold:true}
execute if score #luat luatcam.bien matches 1 run title @a subtitle {text:"Cấm nhảy",color:"yellow"}
execute if score #luat luatcam.bien matches 2 run title @a subtitle {text:"Cấm chạy nước rút",color:"yellow"}
execute if score #luat luatcam.bien matches 3 run title @a subtitle {text:"Cấm đánh quái",color:"yellow"}
execute as @a at @s run playsound minecraft:block.bell.use master @s
execute as @a run function luatcam:noi_bo/doc_luat
function luatcam:ban_tin/dat_lai
