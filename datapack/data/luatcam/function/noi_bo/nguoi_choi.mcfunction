# Chạy với từng người, mỗi tick. Sáng tạo và khán giả đứng ngoài cuộc chơi.
execute if entity @s[gamemode=creative] run return run function luatcam:noi_bo/xoa_dem
execute if entity @s[gamemode=spectator] run return run function luatcam:noi_bo/xoa_dem
# Người mới vào hoặc vừa vào lại: đọc luật cho họ và cho 5 giây chuẩn bị.
execute unless score @s luatcam.loi matches 0.. run function luatcam:noi_bo/chao
execute if score @s luatcam.roi matches 1.. run function luatcam:noi_bo/chao
scoreboard players add @s luatcam.gio 1
# Game đếm nhầm mọi cú bật khỏi mặt đất thành nhảy. Bỏ qua khi vừa trúng đòn (đặt ở da_trung_don),
# khi ở sát trên khối nảy (slime, giường) và khi vừa ném Cầu Gió.
execute at @s if block ~ ~-0.3 ~ #luatcam:nay run scoreboard players set @s luatcam.mien 10
execute at @s if block ~ ~-1.3 ~ #luatcam:nay run scoreboard players set @s luatcam.mien 10
execute if score @s luatcam.cau_gio matches 1.. run scoreboard players set @s luatcam.mien 40
scoreboard players set @s luatcam.cau_gio 0
execute if score @s luatcam.mien matches 1.. run scoreboard players set @s luatcam.nhay 0
execute if score @s luatcam.mien matches 1.. run scoreboard players remove @s luatcam.mien 1
execute if score @s luatcam.nghi matches 1.. run scoreboard players remove @s luatcam.nghi 1
execute if score #an_han luatcam.bien matches 1.. run return run function luatcam:noi_bo/xoa_dem
execute if score @s luatcam.nghi matches 1.. run return run function luatcam:noi_bo/xoa_dem
# Chạy nước rút phải hơn 1 mét (100 cm) mới tính, để không bắt oan cú lỡ tay.
execute if score #luat luatcam.bien matches 1 if score @s luatcam.nhay matches 1.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 2 if score @s luatcam.chay matches 100.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 3 if score @s luatcam.danh matches 1.. run return run function luatcam:noi_bo/pham_loi
# Cúi nửa giây mới tính. Đi thuyền hay cưỡi thú qua nước thì không sao.
execute if score #luat luatcam.bien matches 4 if score @s luatcam.an matches 1.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 5 if score @s luatcam.cui matches 10.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 6 if score @s luatcam.ruong matches 1.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 6 if score @s luatcam.bay matches 1.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 6 if score @s luatcam.thung matches 1.. run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 7 unless predicate luatcam:dang_ngoi at @s if block ~ ~ ~ minecraft:water run return run function luatcam:noi_bo/pham_loi
execute if score #luat luatcam.bien matches 8 if score @s luatcam.chet matches 1.. run return run function luatcam:noi_bo/pham_loi
