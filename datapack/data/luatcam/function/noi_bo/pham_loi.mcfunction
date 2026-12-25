scoreboard players add @s luatcam.loi 1
# Nghỉ 3 giây rồi mới tính lỗi tiếp, để chat không bị trôi.
scoreboard players set @s luatcam.nghi 60
function luatcam:noi_bo/xoa_dem
function luatcam:loi_thoai/pham_loi
execute at @s run playsound minecraft:entity.villager.no master @s
