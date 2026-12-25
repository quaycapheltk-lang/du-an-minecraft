execute unless score #bat luatcam.bien matches 1 run return 0
execute unless entity @a run return 0
function luatcam:ban_tin/theo_doi
# Ngày trong game đổi (tự trôi qua hoặc cả nhóm đi ngủ) thì tổng kết và bốc luật mới.
execute store result score #hom_nay luatcam.bien run time query day
execute unless score #hom_nay luatcam.bien = #ngay luatcam.bien run function luatcam:noi_bo/ngay_moi
scoreboard players add #dai luatcam.bien 1
execute if score #an_han luatcam.bien matches 1.. run scoreboard players remove #an_han luatcam.bien 1
execute as @a run function luatcam:noi_bo/nguoi_choi
