// Kiểm luật 4 đến 8, lệnh chọn luật và các trường hợp dễ bị bắt oan khi cấm nhảy.
import { buoiThu } from './may-chu.mjs'

await buoiThu(async ({ an, binh, kiem, co, diem, datLuat, nhay, lenh, doi, cho }) => {
  const { Vec3 } = await import('vec3')
  const la = async (ten, muon) => { const d = await diem('An'); kiem(ten, d === muon, `${d}`) }
  const veCho = async () => { lenh('tp An 0.5 -60 0.5'); await cho(400) }

  await datLuat(4); await nhay(an); await la('cấm ăn: nhảy không bị tính', 0)
  lenh('give An golden_apple'); await doi(() => an.inventory.items().length, 'có táo')
  await an.equip(an.inventory.items()[0], 'hand'); await an.consume(); await cho(300)
  await la('cấm ăn: ăn một món là một lỗi', 1)

  await datLuat(5)
  an.setControlState('sneak', true); await cho(150); an.setControlState('sneak', false); await cho(400)
  await la('cấm cúi: lỡ tay chớp nhoáng không bị tính', 0)
  an.setControlState('sneak', true); await cho(900); an.setControlState('sneak', false); await cho(200)
  await la('cấm cúi: cúi gần một giây là một lỗi', 1)

  for (const [khoi, ten] of [['chest', 'rương'], ['trapped_chest', 'rương bẫy'], ['barrel', 'thùng']]) {
    await datLuat(6); await veCho()
    lenh(`setblock 2 -60 0 ${khoi}`); await cho(400)
    const w = await an.openContainer(an.blockAt(new Vec3(2, -60, 0))); await cho(300); w.close()
    await la(`cấm mở rương: mở ${ten} là một lỗi`, 1)
  }
  lenh('setblock 2 -60 0 crafting_table'); await datLuat(6); await cho(300)
  await an.activateBlock(an.blockAt(new Vec3(2, -60, 0))); await cho(300)
  if (an.currentWindow) an.closeWindow(an.currentWindow)
  await la('cấm mở rương: bàn chế tạo không bị tính', 0)
  lenh('setblock 2 -60 0 air')

  await datLuat(7); await veCho(); await la('cấm nước: đứng khô không bị tính', 0)
  lenh('setblock 0 -60 0 water'); await cho(500); await la('cấm nước: đứng trong nước là một lỗi', 1)
  lenh('execute as An at @s run summon oak_boat 0.5 -60 0.5 {Tags:["thu"]}')
  lenh('ride An mount @e[tag=thu,limit=1]'); await cho(300); await datLuat(7); await cho(300)
  await la('cấm nước: ngồi thuyền không bị tính', 0)
  lenh('ride An dismount'); lenh('kill @e[tag=thu]'); lenh('fill -8 -60 -8 8 -60 8 air replace water'); await cho(300)

  await datLuat(8); await la('cấm chết: còn sống thì chưa sao', 0)
  lenh('kill An'); await cho(1200); await la('cấm chết: chết một lần là một lỗi', 1)

  // Cấm nhảy: các cú bật không phải do bấm nhảy.
  const hat = async () => { an.entity.velocity.y = 0.5; await cho(1000) }
  await veCho(); await datLuat(1); await hat(); await la('đối chứng: bật trên cỏ bị tính', 1)
  for (const khoi of ['slime_block', 'red_bed']) {
    lenh(`setblock 0 -60 0 ${khoi}`); lenh('tp An 0.5 -59 0.5'); await cho(500)
    await datLuat(1); await hat(); await la(`nảy trên ${khoi} không bị tính`, 0)
  }
  lenh('setblock 0 -60 0 air'); await veCho()
  lenh('give An wind_charge'); await doi(() => an.inventory.items().some(i => i.name === 'wind_charge'), 'có Cầu Gió')
  await an.equip(an.inventory.items().find(i => i.name === 'wind_charge'), 'hand')
  await datLuat(1); await an.look(0, -Math.PI / 2, true); an.activateItem(); await cho(150); await hat()
  await la('ném Cầu Gió để bật không bị tính', 0)

  // Đi lên bậc thềm: chuyện xảy ra suốt nên không được bắt oan.
  lenh('fill -2 -60 3 2 -60 3 oak_slab'); lenh('fill -2 -60 4 2 -60 12 stone'); lenh('fill -2 -59 6 2 -59 6 oak_slab')
  await veCho(); await datLuat(1); await an.look(Math.PI, 0, true)
  an.setControlState('forward', true); await cho(2000); an.clearControlStates()
  kiem('phép thử có leo bậc thật', an.entity.position.y > -59.1, `y ${an.entity.position.y}`)
  await la('leo bậc thềm không bị tính là nhảy', 0)

  // Lệnh chọn luật.
  binh.chatLog.length = 0; lenh('function luatcam:chon_luat {so:6}'); await cho(400)
  kiem('chọn luật: đúng luật và được công bố', await diem('#luat', 'luatcam.bien') === 6 && co(binh, 'Hôm nay cấm mở rương'))
  lenh('function luatcam:chon_luat {so:9}'); await cho(300)
  kiem('chọn luật: số sai bị từ chối', await diem('#luat', 'luatcam.bien') === 6)
  const daBoc = new Set()
  for (let i = 0; i < 12; i++) { lenh('function luatcam:chon_luat {so:6}'); daBoc.add(await diem('#luat', 'luatcam.bien')) }
  kiem('chọn luật: lần nào cũng đúng', daBoc.size === 1 && daBoc.has(6))

  // Cả nhóm đi ngủ thì sang ngày mới và tổng kết.
  lenh('difficulty peaceful'); lenh('fill -8 -60 -8 8 -58 12 air'); await cho(300)
  for (const x of [0, 4]) { lenh(`setblock ${x} -60 0 red_bed[part=foot,facing=south]`); lenh(`setblock ${x} -60 1 red_bed[part=head,facing=south]`) }
  lenh('tp An 1.5 -60 0.5'); lenh('tp Binh 5.5 -60 0.5'); lenh('time set 14000'); await cho(1200)
  const ngay = await diem('#ngay', 'luatcam.bien'); binh.chatLog.length = 0
  await Promise.all([an.sleep(an.blockAt(new Vec3(0, -60, 0))), binh.sleep(binh.blockAt(new Vec3(4, -60, 0)))])
  await doi(() => co(binh, 'Tổng kết Luật Cấm'), 'tổng kết sau khi ngủ', 9000); await cho(300)
  kiem('cả nhóm đi ngủ: sang ngày, có tổng kết và luật mới', await diem('#ngay', 'luatcam.bien') === ngay + 1 && co(binh, 'Hôm nay cấm'))
})
