// Kiểm luật cơ bản, tổng kết và lệnh chủ phòng.
import { buoiThu } from './may-chu.mjs'

await buoiThu(async ({ an, binh, kiem, co, vao, diem, datLuat, nhay, lenh, doi, cho, nhatKy }) => {
  await datLuat(1)
  await nhay(an)
  kiem('cấm nhảy: nhảy một cái là một lỗi', await diem('An') === 1, await diem('An'))
  await nhay(an)
  kiem('trong 3 giây nghỉ không tính thêm', await diem('An') === 1)
  kiem('cả nhóm được báo tên', co(binh, 'An vừa nhảy'))
  kiem('người đứng yên không bị tính', await diem('Binh') === 0)

  // Game đếm nhầm cả cú bật lên không phải do người chơi bấm nhảy. Trước hết chứng minh có chuyện đó,
  // rồi kiểm rằng vừa trúng đòn thì không bị bắt oan. Người chơi giả tự tạo cú bật giống lúc bị đánh.
  const hat = async () => { binh.entity.velocity.y = 0.4; await cho(1000) }
  await datLuat(1); await hat()
  kiem('đối chứng: bật lên mà không trúng đòn thì game tính là nhảy', await diem('Binh') === 1, await diem('Binh'))
  await datLuat(1)
  lenh('execute at Binh run summon zombie ~1 ~ ~ {NoAI:1b,Tags:["thu"]}'); await cho(300)
  lenh('damage Binh 1 minecraft:mob_attack by @e[tag=thu,limit=1]'); await cho(100); await hat()
  kiem('trúng đòn bật lên thì không bị bắt oan', await diem('Binh') === 0, await diem('Binh'))
  lenh('kill @e[tag=thu]')

  await datLuat(2)
  await nhay(binh)
  an.setControlState('forward', true); await cho(1200)
  kiem('cấm chạy: đi bộ không bị tính', await diem('An') === 0)
  an.setControlState('sprint', true); await cho(1200); an.clearControlStates()
  kiem('cấm chạy: chạy nước rút là một lỗi', await diem('An') === 1, await diem('An'))
  kiem('luật khác thì nhảy thoải mái', await diem('Binh') === 0)

  await datLuat(3)
  const danh = async loai => {
    lenh(`execute at An run summon ${loai} ~1.5 ~ ~ {NoAI:1b,Tags:["thu"]}`)
    const e = await doi(() => an.nearestEntity(x => x.name === loai), 'thấy ' + loai)
    await cho(300); an.attack(e); await cho(500); lenh('kill @e[tag=thu]'); await cho(300)
  }
  await danh('cow')
  kiem('cấm đánh quái: đánh bò không bị tính', await diem('An') === 0)
  // Dùng husk vì zombie cháy nắng có lúc miễn sát thương, làm phép thử lúc đạt lúc không.
  await danh('husk')
  kiem('cấm đánh quái: đánh husk là một lỗi', await diem('An') === 1, await diem('An'))

  await datLuat(1)
  lenh('gamemode creative An'); await cho(300); await nhay(an)
  lenh('gamemode survival An'); await cho(300)
  kiem('chế độ sáng tạo không bị tính', await diem('An') === 0)

  // Tổng kết và sang ngày.
  await datLuat(1)
  lenh('scoreboard players set An luatcam.loi 4'); lenh('scoreboard players set Binh luatcam.loi 1'); await cho(200)
  binh.chatLog.length = 0
  lenh('time add 24000'); await cho(800)
  kiem('sang ngày: gọi đúng Kẻ Phá Luật', co(binh, 'Kẻ Phá Luật: An (4 lỗi)'))
  kiem('sang ngày: gọi đúng Công Dân Gương Mẫu', co(binh, 'Công Dân Gương Mẫu: Binh (1 lỗi)'))
  kiem('sang ngày: điểm về 0', await diem('An') === 0 && await diem('Binh') === 0)
  kiem('sang ngày: đổi sang luật khác', await diem('#luat', 'luatcam.bien') !== 1)
  await datLuat(1)
  lenh('scoreboard players set @a luatcam.loi 2'); await cho(200); binh.chatLog.length = 0
  lenh('function luatcam:doi_luat'); await cho(500)
  kiem('hòa điểm: báo hòa, không ai được khen', co(binh, 'như nhau: 2 lỗi') && !co(binh, 'Gương Mẫu:'))
  binh.chatLog.length = 0
  lenh('function luatcam:doi_luat'); await cho(500)
  kiem('không ai phạm: khen cả nhóm', co(binh, 'Không ai phạm'))

  const daBoc = new Set(); let trung = 0; let truoc = await diem('#luat', 'luatcam.bien')
  for (let i = 0; i < 60; i++) {
    lenh('function luatcam:doi_luat'); const l = await diem('#luat', 'luatcam.bien')
    if (l === truoc) trung++
    daBoc.add(l); truoc = l
  }
  kiem('60 lần bốc: đủ 8 luật, không trùng liền nhau', [...daBoc].sort().join() === '1,2,3,4,5,6,7,8' && trung === 0, `${[...daBoc].sort()}; trùng ${trung}`)

  // Thoát ra vào lại vẫn giữ điểm. Người mới vào không cướp danh hiệu.
  await datLuat(1); lenh('scoreboard players set An luatcam.loi 3'); lenh('scoreboard players set Binh luatcam.loi 1'); await cho(200)
  an.quit(); await cho(800)
  const an2 = await vao('An'); await cho(800)
  kiem('vào lại: giữ điểm và được nhắc luật', await diem('An') === 3 && co(an2, 'Hôm nay cấm nhảy'))
  await vao('Chi'); await cho(500); lenh('scoreboard players set #dai luatcam.bien 2000')
  lenh('scoreboard players set An luatcam.gio 2000'); lenh('scoreboard players set Binh luatcam.gio 2000'); await cho(200)
  binh.chatLog.length = 0; lenh('function luatcam:doi_luat'); await cho(500)
  kiem('người vừa vào không giành Gương Mẫu', co(binh, 'Gương Mẫu: Binh') && !co(binh, 'Gương Mẫu: Chi'))

  // Tắt, bật, nạp lại, gỡ bỏ.
  await datLuat(1); lenh('function luatcam:tat'); await cho(200); await nhay(binh)
  kiem('tắt: không tính lỗi', await diem('Binh') === 0)
  lenh('function luatcam:bat'); await cho(300)
  kiem('bật lại: có 5 giây chuẩn bị', await diem('#an_han', 'luatcam.bien') > 0)
  lenh('scoreboard players set An luatcam.loi 5'); lenh('reload'); await cho(2500)
  kiem('/reload giữ nguyên điểm', await diem('An') === 5)
  lenh('function luatcam:go_bo'); await cho(500)
  const tu = nhatKy().length; lenh('scoreboard objectives list'); await cho(300)
  kiem('gỡ bỏ: sạch bảng điểm', !nhatKy().slice(tu).includes('Lỗi hôm nay') && !nhatKy().slice(tu).includes('luatcam'))
})
