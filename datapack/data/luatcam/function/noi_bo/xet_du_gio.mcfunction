scoreboard players operation #gap_doi luatcam.bien = @s luatcam.gio
scoreboard players operation #gap_doi luatcam.bien += @s luatcam.gio
execute if score #gap_doi luatcam.bien >= #dai luatcam.bien run tag @s add luatcam.du_gio
