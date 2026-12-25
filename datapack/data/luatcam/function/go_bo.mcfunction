# Lệnh cho chủ phòng: xóa mọi bảng điểm của gói trước khi gỡ khỏi thế giới.
scoreboard objectives remove luatcam.bien
scoreboard objectives remove luatcam.loi
scoreboard objectives remove luatcam.nhay
scoreboard objectives remove luatcam.chay
scoreboard objectives remove luatcam.danh
scoreboard objectives remove luatcam.an
scoreboard objectives remove luatcam.cui
scoreboard objectives remove luatcam.ruong
scoreboard objectives remove luatcam.bay
scoreboard objectives remove luatcam.thung
scoreboard objectives remove luatcam.chet
scoreboard objectives remove luatcam.cau_gio
scoreboard objectives remove luatcam.nghi
scoreboard objectives remove luatcam.mien
scoreboard objectives remove luatcam.gio
scoreboard objectives remove luatcam.roi
function luatcam:ban_tin/go_bo
tellraw @s {text:"[Luật Cấm] Đã xóa bảng điểm. Giờ có thể xóa thư mục datapack.",color:"gray"}
