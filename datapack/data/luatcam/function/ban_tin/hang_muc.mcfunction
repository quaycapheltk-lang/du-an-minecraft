# Đọc một hạng mục. Tham số: bang (bảng điểm), ten (danh hiệu), truoc và sau (chữ quanh con số).
# Không ai có điểm thì bỏ dòng. Hòa thì nêu tên mọi người hòa.
scoreboard players set #cao luatcam.bt_bien 0
$scoreboard players operation #cao luatcam.bt_bien > @a[tag=luatcam.bt_dan] $(bang)
execute unless score #cao luatcam.bt_bien matches 1.. run return 0
tag @a remove luatcam.bt_nhat
$execute as @a[tag=luatcam.bt_dan] if score @s $(bang) = #cao luatcam.bt_bien run tag @s add luatcam.bt_nhat
execute if score #tieu_de luatcam.bt_bien matches 0 run tellraw @a {text:"=== Bản Tin Làng ===",color:"aqua",bold:true}
scoreboard players set #tieu_de luatcam.bt_bien 1
$tellraw @a [{text:"$(ten): ",color:"aqua"},{selector:"@a[tag=luatcam.bt_nhat]",color:"white"},{text:", $(truoc) ",color:"gray"},{score:{name:"#cao",objective:"luatcam.bt_bien"},color:"gold"},{text:" $(sau)",color:"gray"}]
