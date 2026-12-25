# Chạy khi thế giới mở hoặc /reload. Tạo lại bảng đã có thì game bỏ qua, điểm cũ còn nguyên.
# bien: biến chung | loi: lỗi hôm nay | nghi: khoảng nghỉ giữa hai lần tính lỗi
# mien: vừa trúng đòn nên chưa tính nhảy | gio: số tick có mặt | roi: đã thoát game
scoreboard objectives add luatcam.bien dummy
scoreboard objectives add luatcam.loi dummy {text:"Lỗi hôm nay",color:"gold"}
scoreboard objectives add luatcam.nhay minecraft.custom:minecraft.jump
scoreboard objectives add luatcam.chay minecraft.custom:minecraft.sprint_one_cm
scoreboard objectives add luatcam.danh dummy
scoreboard objectives add luatcam.nghi dummy
scoreboard objectives add luatcam.mien dummy
scoreboard objectives add luatcam.gio dummy
scoreboard objectives add luatcam.roi minecraft.custom:minecraft.leave_game
# Bộ đếm cho luật 4 đến 8
scoreboard objectives add luatcam.an dummy
scoreboard objectives add luatcam.cui minecraft.custom:minecraft.sneak_time
scoreboard objectives add luatcam.ruong minecraft.custom:minecraft.open_chest
scoreboard objectives add luatcam.bay minecraft.custom:minecraft.trigger_trapped_chest
scoreboard objectives add luatcam.thung minecraft.custom:minecraft.open_barrel
scoreboard objectives add luatcam.chet deathCount
# Người chơi tự ném Cầu Gió để bật lên thì không tính là nhảy
scoreboard objectives add luatcam.cau_gio minecraft.used:minecraft.wind_charge
scoreboard players set #so_luat luatcam.bien 8
# Lần cài đầu tiên: bật sẵn.
execute unless score #bat luatcam.bien matches 0.. run scoreboard players set #bat luatcam.bien 1
function luatcam:ban_tin/nap
