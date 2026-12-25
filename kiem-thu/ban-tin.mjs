// Kiểm Bản Tin Làng: số thật do người chơi giả tạo ra, hòa, không ai có điểm, sáng tạo, sang ngày.
import { buoiThu } from './may-chu.mjs'

const DAU = '=== Bản Tin Làng ==='
// Các dòng của bản tin trong chat, từ tiêu đề tới lời nhắc luật mới. Không có bản tin thì trả về null.
function docTin (chat) {
  const dau = chat.indexOf(DAU)
  if (dau < 0) return null
  const sau = chat.slice(dau + 1)
  const het = sau.findIndex(d => d.startsWith('[Luật Cấm]'))
  return het < 0 ? sau : sau.slice(0, het)
}
// Thứ tự tên khi hòa do game quyết định, nên xếp tên lại rồi mới so nguyên dòng.
const chuan = d => d.replace(/^(.*?: )(.*)(, \D+ \d+ .*)$/, (_, a, ten, c) => a + ten.split(', ').sort().join(', ') + c)
const khop = (tin, mong) => tin !== null && JSON.stringify(tin.map(chuan)) === JSON.stringify(mong.map(chuan))

await buoiThu(async ({ an, binh, kiem, vao, diem, datLuat, lenh, doi, cho, nhatKy }) => {
  const sangNgay = async () => {
    binh.chatLog.length = 0
    lenh('time add 24000')
    await doi(() => binh.chatLog.some(d => d.startsWith('[Luật Cấm] Hôm nay')), 'sang ngày')
    await cho(200)
    return docTin(binh.chatLog)
  }
  // Bắt đầu một ngày trống. Tên bảng ở đây là phần sau "luatcam.bt_r_".
  const ngayTrong = async () => { await sangNgay(); await datLuat(1) }
  const dat = (ten, bang, so) => lenh(`scoreboard players set ${ten} luatcam.bt_r_${bang} ${so}`)
  const dong = tin => tin === null ? 'không có bản tin' : tin.join(' | ')

  // Quái và thú tự sinh sẽ đánh người chơi giả hoặc bị nhầm với con vật thử, làm lệch số.
  lenh('gamerule minecraft:spawn_mobs false'); lenh('kill @e[type=!player]'); await cho(300)
  kiem('phép thử: đã tắt sinh vật tự sinh', /spawn_mobs is now set to: false/.test(nhatKy()))

  // Số thật, không đặt điểm bằng lệnh.
  await ngayTrong()
  lenh('tp An 0 -60 0 0 0'); await cho(500)
  const goc = an.entity.position.clone()
  an.setControlState('forward', true); await cho(2000)
  an.setControlState('sprint', true); await cho(1500)
  an.clearControlStates(); await cho(500)
  const met = an.entity.position.distanceTo(goc)
  lenh('tp Binh 3000 -60 0'); await cho(500); lenh('tp Binh 5 -60 0'); await cho(800)
  // Nửa máu, vì husk có sẵn giáp nên cú đấm tay không chưa đủ 1 máu.
  for (const loai of ['husk', 'cow']) {
    lenh(`execute at An run summon ${loai} ~1.5 ~ ~ {NoAI:1b,Health:0.5f,Tags:["thu"]}`)
    const e = await doi(() => an.nearestEntity(x => x.name === loai), 'thấy ' + loai)
    await cho(700); an.attack(e); await cho(1200)
  }
  lenh('execute at An run setblock ~ ~ ~2 chest'); await cho(500)
  const ruong = await doi(() => an.findBlock({ matching: b => b.name === 'chest', maxDistance: 5 }), 'thấy rương')
  for (let i = 0; i < 2; i++) { const r = await an.openContainer(ruong); await cho(200); r.close(); await cho(200) }
  lenh('damage Binh 3 minecraft:generic'); await cho(1000)
  lenh('damage Binh 4 minecraft:generic'); await cho(1000)
  lenh('kill Binh'); await cho(1500)
  let tin = await sangNgay()
  const docMet = Number(tin?.[0]?.match(/^Đôi Chân Không Mỏi: An, cuốc bộ (\d+) mét$/)?.[1])
  kiem('đi bộ: khớp quãng đường đo từ tọa độ, dịch chuyển không tính', met > 10 && Math.abs(docMet - met) <= 1.5, `đọc ${docMet}, đo ${met.toFixed(1)}`)
  const that = ['Tay Săn Cừ Khôi: An, hạ 2 sinh vật', 'Thủ Kho Tò Mò: An, mở rương 2 lần', 'Bao Cát Của Làng: Binh, lãnh đòn 7 máu', 'Khách Quen Điểm Hồi Sinh: Binh, nằm xuống 1 lần']
  kiem('bốn hạng mục còn lại: đúng tên, đúng số thật', khop(tin?.slice(1) ?? null, that), dong(tin))
  const thuTu = binh.chatLog.findIndex(d => d.includes('Tổng kết Luật Cấm'))
  kiem('bản tin nằm sau tổng kết lỗi', thuTu >= 0 && thuTu < binh.chatLog.indexOf(DAU))

  // Ngày kế tiếp không ai làm gì: không có dòng nào, kể cả tiêu đề. Cũng chứng minh số cũ đã về 0.
  tin = await sangNgay()
  kiem('không ai có điểm: không đăng gì, số hôm trước đã về 0', tin === null, dong(tin))

  // Hòa, bỏ dòng trống, và phép so phải bắt được dòng sai.
  await ngayTrong()
  dat('An', 'ha', 3); dat('Binh', 'ha', 3); dat('Binh', 'chet', 2); dat('An', 'chet', 1); dat('An', 'bo', 99); dat('An', 'dau', 9)
  tin = await sangNgay()
  const dung = ['Tay Săn Cừ Khôi: An, Binh, hạ 3 sinh vật', 'Khách Quen Điểm Hồi Sinh: Binh, nằm xuống 2 lần']
  kiem('hòa thì nêu cả hai; chưa đủ 1 mét, 1 máu thì bỏ dòng', khop(tin, dung), dong(tin))
  const sai = {
    'sai số': [dung[0].replace('3', '4'), dung[1]],
    'sai người': [dung[0], dung[1].replace('Binh', 'An')],
    'thiếu người hòa': [dung[0].replace('An, Binh', 'An'), dung[1]],
    'thiếu dòng': [dung[0]],
    'thừa dòng': [...dung, 'Thủ Kho Tò Mò: An, mở rương 0 lần']
  }
  const lot = Object.keys(sai).filter(k => khop(sai[k], dung))
  kiem('dòng sai bị bắt: ' + Object.keys(sai).join(', '), lot.length === 0, lot.join())
  // Chen một dòng sai thật vào chat của máy chủ, đi đúng đường mà bản tin đi.
  binh.chatLog.length = 0
  lenh(`tellraw @a "${DAU}"`); for (const d of [dung[0], dung[1].replace('2', '9')]) lenh(`tellraw @a "${d}"`)
  await cho(400)
  kiem('dòng sai gửi qua máy chủ cũng bị bắt', docTin(binh.chatLog)?.length === 2 && !khop(docTin(binh.chatLog), dung))

  // Sáng tạo: phần đếm lúc sáng tạo bị bỏ, phần sinh tồn trước đó còn nguyên.
  await ngayTrong()
  dat('An', 'bo', 500); dat('Binh', 'bo', 300); await cho(100)
  lenh('gamemode creative An'); await cho(300)
  an.setControlState('forward', true); await cho(1500); an.clearControlStates(); await cho(300)
  const lucSangTao = await diem('An', 'luatcam.bt_r_bo')
  lenh('gamemode survival An'); await cho(300)
  tin = await sangNgay()
  kiem('sáng tạo rồi quay lại: chỉ giữ số lúc sinh tồn', lucSangTao > 100 && khop(tin, ['Đôi Chân Không Mỏi: An, cuốc bộ 5 mét']), `game đếm thêm ${lucSangTao} cm; ${dong(tin)}`)

  for (const che of ['creative', 'spectator']) {
    await ngayTrong()
    dat('An', 'ha', 9); dat('Binh', 'ha', 2); lenh(`gamemode ${che} An`); await cho(200)
    tin = await sangNgay()
    kiem(`chỉ còn 1 người chơi (${che}): không đăng`, tin === null, dong(tin))
    lenh('gamemode survival An'); await cho(200)
  }
  const chi = await vao('Chi'); await cho(500); await ngayTrong()
  dat('Chi', 'ha', 9); dat('An', 'ha', 1); dat('Binh', 'ha', 2); lenh('gamemode creative Chi'); lenh('gamemode adventure Binh'); await cho(200)
  tin = await sangNgay()
  kiem('có 2 người chơi: phiêu lưu được tính, sáng tạo bị bỏ dù điểm cao', khop(tin, ['Tay Săn Cừ Khôi: Binh, hạ 2 sinh vật']), dong(tin))

  // Thoát ra vào lại và /reload giữa ngày không mất số.
  await ngayTrong()
  dat('An', 'ruong', 4); dat('Binh', 'ruong', 1); await cho(200)
  an.quit(); await cho(800); await vao('An'); lenh('reload'); await cho(2500)
  tin = await sangNgay()
  kiem('vào lại và /reload: số trong ngày còn nguyên', khop(tin, ['Thủ Kho Tò Mò: An, mở rương 4 lần']), dong(tin))

  chi.quit()
  lenh('function luatcam:go_bo'); await cho(500)
  const tu = nhatKy().length
  lenh('scoreboard objectives list'); lenh('tag Binh list'); await cho(400)
  kiem('gỡ bỏ: không còn bảng hay nhãn của bản tin', !nhatKy().slice(tu).includes('luatcam.bt_'))
})
