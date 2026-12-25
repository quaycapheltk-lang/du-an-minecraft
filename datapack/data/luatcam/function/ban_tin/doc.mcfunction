# Cuối ngày, gọi sau tong_ket và trước bat_dau_ngay. Chỉ xét người đang có mặt.
# Cần ít nhất 2 người chơi sinh tồn hoặc phiêu lưu.
tag @a remove luatcam.bt_dan
tag @a[gamemode=!creative,gamemode=!spectator] add luatcam.bt_dan
execute store result score #nguoi luatcam.bt_bien if entity @a[tag=luatcam.bt_dan]
execute unless score #nguoi luatcam.bt_bien matches 2.. run return 0
execute as @a[tag=luatcam.bt_dan] run function luatcam:ban_tin/gom
# Đổi sang mét và máu trước khi so, để hai người hiện cùng một số thì được tính là hòa.
execute as @a[tag=luatcam.bt_dan] run scoreboard players operation @s luatcam.bt_di /= #100 luatcam.bt_bien
execute as @a[tag=luatcam.bt_dan] run scoreboard players operation @s luatcam.bt_dau /= #10 luatcam.bt_bien
scoreboard players set #tieu_de luatcam.bt_bien 0
function luatcam:ban_tin/hang_muc {bang:"luatcam.bt_di",ten:"Đôi Chân Không Mỏi",truoc:"cuốc bộ",sau:"mét"}
function luatcam:ban_tin/hang_muc {bang:"luatcam.bt_ha",ten:"Tay Săn Cừ Khôi",truoc:"hạ",sau:"sinh vật"}
function luatcam:ban_tin/hang_muc {bang:"luatcam.bt_ruong",ten:"Thủ Kho Tò Mò",truoc:"mở rương",sau:"lần"}
function luatcam:ban_tin/hang_muc {bang:"luatcam.bt_dau",ten:"Bao Cát Của Làng",truoc:"lãnh đòn",sau:"máu"}
function luatcam:ban_tin/hang_muc {bang:"luatcam.bt_chet",ten:"Khách Quen Điểm Hồi Sinh",truoc:"nằm xuống",sau:"lần"}
