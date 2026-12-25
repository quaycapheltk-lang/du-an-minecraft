# Chỉ xét người đang có mặt và có điểm hôm nay. Không có ai thì bỏ qua.
execute unless entity @a[scores={luatcam.loi=0..}] run return 0
scoreboard players set #nhieu luatcam.bien 0
scoreboard players set #it luatcam.bien 2147483647
scoreboard players set #it_guong luatcam.bien 2147483647
scoreboard players operation #nhieu luatcam.bien > @a[scores={luatcam.loi=0..}] luatcam.loi
scoreboard players operation #it luatcam.bien < @a[scores={luatcam.loi=0..}] luatcam.loi
# Công Dân Gương Mẫu phải có mặt ít nhất nửa ngày, tránh người vừa vào đã thắng.
tag @a remove luatcam.du_gio
execute as @a[scores={luatcam.loi=0..}] run function luatcam:noi_bo/xet_du_gio
scoreboard players operation #it_guong luatcam.bien < @a[tag=luatcam.du_gio] luatcam.loi
tellraw @a {text:"=== Tổng kết Luật Cấm ===",color:"gold",bold:true}
execute if score #nhieu luatcam.bien matches 0 run return run tellraw @a {text:"Không ai phạm lỗi nào. Cả nhóm ngoan bất thường.",color:"green"}
execute if score #nhieu luatcam.bien = #it luatcam.bien run return run tellraw @a [{text:"Ai cũng phạm lỗi như nhau: ",color:"yellow"},{score:{name:"#nhieu",objective:"luatcam.bien"},color:"gold"},{text:" lỗi. Hôm nay không có ai gương mẫu."}]
execute as @a if score @s luatcam.loi = #nhieu luatcam.bien run tellraw @a [{text:"Kẻ Phá Luật: ",color:"red"},{selector:"@s",color:"white"},{text:" ("},{score:{name:"@s",objective:"luatcam.loi"}},{text:" lỗi)"}]
execute if score #it_guong luatcam.bien < #nhieu luatcam.bien as @a[tag=luatcam.du_gio] if score @s luatcam.loi = #it_guong luatcam.bien run tellraw @a [{text:"Công Dân Gương Mẫu: ",color:"green"},{selector:"@s",color:"white"},{text:" ("},{score:{name:"@s",objective:"luatcam.loi"}},{text:" lỗi)"}]
