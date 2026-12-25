#!/usr/bin/env python3
"""Sinh các tệp trong function/loi_thoai từ loi-thoai.json. Chạy lại sau khi sửa lời."""
import json
from pathlib import Path

goc = Path(__file__).resolve().parent
ra = goc.parent / "datapack/data/luatcam/function/loi_thoai"
ra.mkdir(parents=True, exist_ok=True)
d = json.loads((goc / "loi-thoai.json").read_text(encoding="utf-8"))
SO_LUAT = 8
assert list(d) == [str(i) for i in range(1, SO_LUAT + 1)], "phải có đủ luật 1 đến 8"
q = lambda s: json.dumps(s, ensure_ascii=False)
dau = "# Tệp tự sinh, sửa lời trong cong-cu/loi-thoai.json\n"
nhan = '{text:"[Luật Cấm] ",color:"red"}'
luat = lambda i: f"execute if score #luat luatcam.bien matches {i}"
ten, bao, pham = dau, dau, dau + "execute store result score #cau luatcam.bien run random value 1..3\n"
for i, x in d.items():
    assert len(x["pham"]) == 3, f"luật {i} phải có 3 câu"
    ten += f'{luat(i)} run title @a subtitle {{text:{q(x["ten"])},color:"yellow"}}\n'
    bao += f'{luat(i)} run tellraw @s [{nhan},{{text:{q(x["cong_bo"])},color:"yellow"}}]\n'
    for n, cau in enumerate(x["pham"], 1):
        pham += (f'{luat(i)} if score #cau luatcam.bien matches {n} run tellraw @a [{nhan},{{selector:"@s",color:"white"}},'
                 f'{{text:{q(" " + cau + " Lỗi hôm nay: ")},color:"gray"}},{{score:{{name:"@s",objective:"luatcam.loi"}},color:"gold"}}]\n')
for f, nd in (("ten_luat", ten), ("cong_bo", bao), ("pham_loi", pham)):
    (ra / f"{f}.mcfunction").write_text(nd, encoding="utf-8")
