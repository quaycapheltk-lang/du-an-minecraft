// Chạy server Minecraft tạm trên máy này, cho người chơi giả vào phạm luật rồi kiểm điểm.
// Cách dùng: SERVER_JAR=/duong/dan/server.jar CHAP_NHAN_EULA=1 npm test
import { spawn } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as cho } from 'node:timers/promises'
import mineflayer from 'mineflayer'

const jar = process.env.SERVER_JAR
if (!jar || process.env.CHAP_NHAN_EULA !== '1') {
  console.error('Cần SERVER_JAR (server.jar 1.21.11) và CHAP_NHAN_EULA=1 nếu bạn đồng ý https://aka.ms/MinecraftEULA')
  process.exit(2)
}
const CONG = Number(process.env.CONG || 25599)
const thuMuc = mkdtempSync(join(tmpdir(), 'luat-cam-'))
mkdirSync(join(thuMuc, 'world/datapacks'), { recursive: true })
cpSync(new URL('../datapack', import.meta.url), join(thuMuc, 'world/datapacks/luat-cam'), { recursive: true })
writeFileSync(join(thuMuc, 'eula.txt'), 'eula=true\n')
writeFileSync(join(thuMuc, 'server.properties'), `server-ip=127.0.0.1
server-port=${CONG}
online-mode=false
level-type=minecraft\\:flat
generator-settings={"layers":[{"block":"minecraft:bedrock","height":1},{"block":"minecraft:grass_block","height":3}],"biome":"minecraft:plains"}
generate-structures=false
spawn-protection=0
view-distance=4
simulation-distance=4
gamemode=survival
difficulty=normal
`)

let nhatKy = ''
const sv = spawn(process.env.JAVA || 'java', ['-Xmx1500M', '-jar', resolve(jar), 'nogui'], { cwd: thuMuc })
sv.stdout.on('data', d => { nhatKy += d })
sv.stderr.on('data', d => { nhatKy += d })
const lenh = c => sv.stdin.write(c + '\n')
async function doi (dieuKien, ten, han = 10000) {
  const het = Date.now() + han
  while (Date.now() < het) { const r = await dieuKien(); if (r) return r; await cho(50) }
  throw new Error('Hết giờ chờ: ' + ten)
}
async function diem (ten, bang = 'luatcam.loi') {
  const tu = nhatKy.length
  lenh(`scoreboard players get ${ten} ${bang}`)
  const m = await doi(() => nhatKy.slice(tu).match(/has (-?\d+) \[|Can't get value/), `điểm ${ten}`)
  return m[1] === undefined ? null : Number(m[1])
}
let hong = 0
function kiem (ten, dat, them = '') {
  if (!dat) hong++
  console.log(`${dat ? 'ĐẠT ' : 'HỎNG'} ${ten}${them === '' ? '' : ` (${them})`}`)
}
const bots = {}
async function vao (ten) {
  const b = mineflayer.createBot({ host: '127.0.0.1', port: CONG, username: ten, version: '1.21.11' })
  b.chatLog = []
  b.on('messagestr', m => b.chatLog.push(m))
  b.on('error', e => console.log(ten, 'lỗi kết nối', e.message))
  await new Promise((xong, loi) => { b.once('spawn', xong); setTimeout(() => loi(new Error(ten + ' không vào được')), 20000).unref() })
  bots[ten] = b
  return b
}
const co = (b, chu) => b.chatLog.some(m => m.includes(chu))
// Đặt luật cố định, bỏ ân hạn, xóa điểm để từng phép thử độc lập.
async function datLuat (n) {
  lenh(`scoreboard players set #luat luatcam.bien ${n}`)
  lenh('scoreboard players set #an_han luatcam.bien 0')
  lenh('execute as @a run function luatcam:noi_bo/xoa_dem')
  for (const bang of ['loi', 'nghi', 'mien']) lenh(`scoreboard players set @a luatcam.${bang} 0`)
  await cho(200)
}
async function nhay (b) { b.setControlState('jump', true); await cho(100); b.setControlState('jump', false); await cho(800) }

try {
  await doi(() => /Done \(/.test(nhatKy), 'server mở', 60000)
  kiem('nạp datapack không lỗi', !/Failed to load function|Couldn't parse|Couldn't load|\/ERROR\]/.test(nhatKy))
  // Ban ngày và dọn sạch sinh vật để không gì xen vào phép thử.
  lenh('time set 1000'); lenh('kill @e[type=!player]')

  const an = await vao('An')
  await doi(() => co(an, 'Hôm nay cấm'), 'An thấy luật')
  kiem('người vào được đọc luật', true)
  const binh = await vao('Binh')
  await cho(1500)
  lenh('tp An 0 -60 0'); lenh('tp Binh 5 -60 0'); await cho(1000)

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
  for (let i = 0; i < 25; i++) {
    lenh('function luatcam:doi_luat'); const l = await diem('#luat', 'luatcam.bien')
    if (l === truoc) trung++
    daBoc.add(l); truoc = l
  }
  kiem('25 lần bốc: đủ 3 luật, không trùng liền nhau', [...daBoc].sort().join() === '1,2,3' && trung === 0, `${[...daBoc].sort()}; trùng ${trung}`)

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
  const tu = nhatKy.length; lenh('scoreboard objectives list'); await cho(300)
  kiem('gỡ bỏ: sạch bảng điểm', !nhatKy.slice(tu).includes('Lỗi hôm nay') && !nhatKy.slice(tu).includes('luatcam'))
  kiem('server không báo lỗi trong suốt buổi thử', !/\/ERROR\]|Exception/.test(nhatKy))
} catch (e) {
  hong++
  console.log('HỎNG', e.message)
} finally {
  for (const b of Object.values(bots)) b.quit()
  const tat = new Promise(r => sv.once('exit', r))
  lenh('stop')
  await Promise.race([tat, cho(15000)])
  sv.kill('SIGKILL')
  if (hong) { writeFileSync(join(tmpdir(), 'luat-cam-loi.log'), nhatKy); console.log('Nhật ký:', join(tmpdir(), 'luat-cam-loi.log')) }
  rmSync(thuMuc, { recursive: true, force: true })
}
console.log(hong ? `${hong} mục hỏng` : 'Tất cả đều đạt')
process.exit(hong ? 1 : 0)
