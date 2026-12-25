scoreboard players add @s luatcam.loi 1
# Nghỉ 3 giây rồi mới tính lỗi tiếp, để chat không bị trôi.
scoreboard players set @s luatcam.nghi 60
function luatcam:noi_bo/xoa_dem
execute if score #luat luatcam.bien matches 1 run tellraw @a [{text:"[Luật Cấm] ",color:"red"},{selector:"@s",color:"white"},{text:" vừa nhảy! Lỗi hôm nay: ",color:"gray"},{score:{name:"@s",objective:"luatcam.loi"},color:"gold"}]
execute if score #luat luatcam.bien matches 2 run tellraw @a [{text:"[Luật Cấm] ",color:"red"},{selector:"@s",color:"white"},{text:" vừa chạy nước rút! Lỗi hôm nay: ",color:"gray"},{score:{name:"@s",objective:"luatcam.loi"},color:"gold"}]
execute if score #luat luatcam.bien matches 3 run tellraw @a [{text:"[Luật Cấm] ",color:"red"},{selector:"@s",color:"white"},{text:" vừa đánh quái! Lỗi hôm nay: ",color:"gray"},{score:{name:"@s",objective:"luatcam.loi"},color:"gold"}]
execute at @s run playsound minecraft:entity.villager.no master @s
