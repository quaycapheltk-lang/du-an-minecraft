# Bản Tin Làng: tạo bảng đếm. Game tự cộng vào các bảng bt_r_*, mỗi lần đúng bằng số thật vừa xảy ra.
# Tổng trong ngày: bt_di (cm đi, chạy, đi khom) | bt_dau (sát thương, 10 = 1 máu)
#                  bt_chet | bt_ha (sinh vật đã hạ, tính cả bò gà) | bt_ruong (lần mở rương)
scoreboard objectives add luatcam.bt_bien dummy
scoreboard objectives add luatcam.bt_r_bo minecraft.custom:minecraft.walk_one_cm
scoreboard objectives add luatcam.bt_r_chay minecraft.custom:minecraft.sprint_one_cm
scoreboard objectives add luatcam.bt_r_khom minecraft.custom:minecraft.crouch_one_cm
scoreboard objectives add luatcam.bt_r_dau minecraft.custom:minecraft.damage_taken
scoreboard objectives add luatcam.bt_r_chet deathCount
scoreboard objectives add luatcam.bt_r_ha minecraft.custom:minecraft.mob_kills
scoreboard objectives add luatcam.bt_r_ruong minecraft.custom:minecraft.open_chest
scoreboard objectives add luatcam.bt_di dummy
scoreboard objectives add luatcam.bt_dau dummy
scoreboard objectives add luatcam.bt_chet dummy
scoreboard objectives add luatcam.bt_ha dummy
scoreboard objectives add luatcam.bt_ruong dummy
scoreboard players set #san luatcam.bt_bien 1
scoreboard players set #10 luatcam.bt_bien 10
scoreboard players set #100 luatcam.bt_bien 100
