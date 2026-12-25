// Chạy server Minecraft tạm trên máy này, cho người chơi giả vào phạm luật rồi kiểm điểm.
// Phần dùng chung cho mọi tệp kiểm. Mỗi tệp gọi: await buoiThu(async t => { ... })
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
const CONG = Number(process.env.CONG || 20000 + process.pid % 20000)
const thuMuc = mkdtempSync(join(tmpdir(), 'luat-cam-'))
mkdirSync(join(thuMuc, 'world/datapacks'), { recursive: true })
// Đặt DATAPACK=/duong/dan/goi.zip để kiểm tệp đóng gói thay cho thư mục mã.
if (process.env.DATAPACK) cpSync(resolve(process.env.DATAPACK), join(thuMuc, 'world/datapacks/luat-cam.zip'))
else cpSync(new URL('../datapack', import.meta.url), join(thuMuc, 'world/datapacks/luat-cam'), { recursive: true })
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


export async function buoiThu (kichBan) {
  let an, binh
  try {
    await doi(() => /Done \(/.test(nhatKy), 'server mở', 60000)
    kiem('nạp datapack không lỗi', !/Failed to load function|Couldn't parse|Couldn't load|\/ERROR\]/.test(nhatKy))
    // Ban ngày và dọn sạch sinh vật để không gì xen vào phép thử.
    lenh('time set 1000'); lenh('kill @e[type=!player]')

    an = await vao('An')
    await doi(() => co(an, 'Hôm nay cấm'), 'An thấy luật')
    kiem('người vào được đọc luật', true)
    binh = await vao('Binh')
    await cho(1500)
    lenh('tp An 0 -60 0'); lenh('tp Binh 5 -60 0'); await cho(1000)
    await kichBan({ an, binh, bots, kiem, co, vao, diem, datLuat, nhay, lenh, doi, cho, nhatKy: () => nhatKy })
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
    if (hong) { const f = join(tmpdir(), `luat-cam-loi-${process.pid}.log`); writeFileSync(f, nhatKy); console.log('Nhật ký:', f) }
    rmSync(thuMuc, { recursive: true, force: true })
  }
  console.log(hong ? `${hong} mục hỏng` : 'Tất cả đều đạt')
  process.exit(hong ? 1 : 0)
}
