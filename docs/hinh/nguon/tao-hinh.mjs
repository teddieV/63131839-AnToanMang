// Tạo ảnh tĩnh của README (thẻ chương, bìa từng chương, chân trang, ảnh chia sẻ).
// Hai ảnh động do tao-dong.mjs tạo.
// Sửa chữ trong file này rồi chạy lại, đừng sửa thẳng file ảnh.
//   npm i --no-save playwright && npx playwright install chromium
//   node docs/hinh/nguon/tao-hinh.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const RA = path.join(DAY, '..');
const GOC = path.join(DAY, '..', '..', '..');

const XANH_DAM = '#14352c', GIAY = '#eaf4ee';
const LUC = '#0b5d4a', DO = '#b3261e', LAM = '#1d3f94', TIM = '#6a2c70';

const CHUONG = [
  ['oval', LAM, 'WIRESHARK', 'Nmap', -5, 'Wireshark, Nmap', 'Bắt gói, SYN Flood, quét lỗ hổng'],
  ['rect', LUC, 'IPTABLES', 'Standard ACL', 3, 'Firewall, ACL, iptables', 'Từ router Cisco đến Ubuntu'],
  ['hex', DO, 'DMZ', 'pfSense', -3, 'DMZ, pfSense', 'Ba vùng mạng, hai loại firewall'],
  ['cut', TIM, 'NAT', 'DMZ ba cổng', 5, 'NAT, DMZ trên Cisco', 'Static, Dynamic, PAT'],
  ['rect', LAM, 'AES', 'RSA, SHA-256', -4, 'Mật mã', 'Caesar, AES, RSA, chữ ký số'],
  ['hex', LUC, 'ACL', 'Extended ACL', 4, 'ACL nhiều phòng ban', 'Chặn một mạng, một máy, một dịch vụ'],
  ['oval', DO, 'PAT', 'Static, Dynamic', -2, 'NAT', 'Ba kiểu NAT, một topology'],
  ['cut', LAM, 'VLAN', '802.1Q, VTP', 3, 'VLAN', 'Router on a stick, Layer 3, VTP'],
];

const PHONG = process.env.PHONG_CSS ? `<style>${fs.readFileSync(process.env.PHONG_CSS, 'utf8')}</style>`
  : '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Share+Tech+Mono&display=swap">';

function hoaVan(cx, cy, R, r, k) {
  const p = [];
  for (let i = 0; i <= 720; i++) {
    const a = 2 * Math.PI * i / 720, q = R + r * Math.cos(k * a);
    p.push(`${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`);
  }
  return 'M' + p.join(' L');
}
const VONG = [[60, 40, 14], [90, 34, 18], [120, 40, 22], [155, 44, 26], [195, 40, 30], [235, 36, 34]];
const nen = (cx, cy, mau) => VONG.map(([R, r, k]) => `<path d="${hoaVan(cx, cy, R, r, k)}" fill="none" stroke="${mau}" stroke-width="1"/>`).join('');

function dau(kieu, mau, tren, giua, duoi) {
  const f = `fill="none" stroke="${mau}"`;
  const vien = {
    rect: `<rect x="8" y="22" width="204" height="116" ${f} stroke-width="6"/><rect x="17" y="31" width="186" height="98" ${f} stroke-width="2"/>`,
    oval: `<ellipse cx="110" cy="80" rx="104" ry="70" ${f} stroke-width="6"/><ellipse cx="110" cy="80" rx="94" ry="60" ${f} stroke-width="2"/>`,
    hex: `<path d="M42 10H178L214 80L178 150H42L6 80Z" ${f} stroke-width="6"/><path d="M48 20H172L203 80L172 140H48L17 80Z" ${f} stroke-width="2"/>`,
    cut: `<path d="M34 16H186L212 42V118L186 144H34L8 118V42Z" ${f} stroke-width="6"/><path d="M38 26H182L202 46V114L182 134H38L18 114V46Z" ${f} stroke-width="2"/>`,
  }[kieu];
  const co = Math.min(40, Math.floor(172 / (giua.length * 0.5)));
  return `<svg viewBox="0 0 220 160" width="100%" style="display:block">${vien}<g fill="${mau}" text-anchor="middle" font-weight="700"><text x="110" y="56" font-size="17" letter-spacing="1">${tren}</text><text x="110" y="95" font-size="${co}">${giua}</text><text x="110" y="121" font-size="17">${duoi}</text></g></svg>`;
}

const o = (a, b) => `<div style="display:flex;flex-direction:column"><span style="font-size:17px;font-weight:500;color:#41574f">${a}</span><span style="font-size:24px;font-weight:700;line-height:1.1">${b}</span></div>`;
const m = (s, n) => (s + '<'.repeat(n)).slice(0, n).replaceAll('<', '&lt;');
const datDau = (x, y, w, xoay, svg) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${xoay}deg)">${svg}</div>`;

// Số liệu trên bìa lấy từ Lab 3.0: PC3 (OUTSIDE) gọi web server trong DMZ, ACL 101 của SECURITY-GW
const BIA = `<div style="width:1000px;height:560px;background:${XANH_DAM};padding:26px">
<div style="position:relative;width:948px;height:508px;background:${GIAY};border-radius:14px;overflow:hidden">
<svg viewBox="0 0 1000 536" width="948" height="508" style="position:absolute;inset:0">${nen(250, 225, '#a5d3c4')}${nen(760, 225, '#efc6a9')}<path d="M500 0V430" stroke="${XANH_DAM}" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/></svg>
<div style="position:absolute;left:34px;top:24px;width:440px;display:flex;flex-direction:column;gap:14px">
<span style="font-size:20px;font-weight:600">Học phần NEC355</span>
<div style="display:flex;gap:22px"><svg viewBox="0 0 150 190" width="156" height="198"><rect width="150" height="190" fill="#c7e2d5"/><path d="M0 190V160Q75 128 150 160V190Z" fill="${XANH_DAM}"/><rect x="22" y="58" width="106" height="78" rx="5" fill="#fff" stroke="${XANH_DAM}" stroke-width="5"/><path d="M24 62L75 98L126 62" fill="none" stroke="${XANH_DAM}" stroke-width="5" stroke-linejoin="round"/><circle cx="56" cy="108" r="5" fill="${XANH_DAM}"/><circle cx="94" cy="108" r="5" fill="${XANH_DAM}"/><path d="M66 121H84" stroke="${XANH_DAM}" stroke-width="4" stroke-linecap="round"/></svg>
<div style="display:flex;flex-direction:column;justify-content:space-between">${o('IP nguồn', '192.168.122.33')}${o('IP đích', '172.16.1.200')}${o('Giao thức', 'TCP, cổng 80')}${o('TTL', '64')}</div></div>
<div style="font-size:78px;line-height:1.1;font-weight:800;white-space:nowrap">AN TOÀN MẠNG</div></div>
${datDau(500, 26, 250, -9, dau('oval', LUC, 'DMZ', 'PERMIT', 'ACL 101, dòng 20'))}
${datDau(676, 158, 252, 8, dau('rect', DO, 'INSIDE', 'DENY', 'ACL 101, dòng 10'))}
${datDau(484, 226, 204, 4, dau('hex', LAM, 'OUTSIDE', 'G1/0 IN', 'SECURITY-GW'))}
<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;padding:13px 34px 15px;font-family:'Share Tech Mono',monospace;font-size:27px;line-height:1.35;white-space:nowrap;overflow:hidden">${m('P<NTUTRAN<VAN<VIET<ANH<<AN<TOAN<MANG', 59)}<br>${m('NEC355<<192168122033<<172016001200<<TCP80<<TTL64', 59)}</div>
</div></div>`;

const ANH = [];

// Hai chương nổi bật (3 và 5): thẻ lớn có ảnh chụp thật
const anhLab = (f) => `data:image/png;base64,${fs.readFileSync(path.join(GOC, 'labs', f)).toString('base64')}`;
const LON = { 2: ['03-dmz-pfsense/hinh/3.2-topology.png', 'contain'], 4: ['05-mat-ma/hinh/3-verification-failure.png', 'contain'] };
CHUONG.forEach(([k, mau, g, d, x, ten, mt], i) => {
  const con = dau(k, mau, `CHƯƠNG ${i + 1}`, g, d);
  if (LON[i]) {
    const [f, kieu] = LON[i], toi = i === 4 ? '#232630' : '#fff';
    ANH.push([`chuong-${i + 1}`, 500, 440, `<div style="position:relative;width:500px;height:440px;background:${GIAY};border-radius:14px;border:3px solid ${mau};overflow:hidden">
<svg width="500" height="440" style="position:absolute;inset:0">${nen(400, 350, i % 4 ? '#c9e5da' : '#f3dccb')}</svg>
<div style="position:absolute;left:16px;top:16px;width:462px;height:262px;background:${toi};border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${anhLab(f)}" style="width:100%;height:100%;object-fit:${kieu}"></div>
<div style="position:absolute;right:14px;top:290px;width:170px;transform:rotate(${x * 2}deg);filter:drop-shadow(0 0 6px ${GIAY}) drop-shadow(0 0 6px ${GIAY})">${con}</div>
<div style="position:absolute;left:22px;bottom:22px;display:flex;flex-direction:column;gap:4px;max-width:300px"><span style="font-size:42px;font-weight:800;line-height:1.05">${ten}</span><span style="font-size:23px;font-weight:500;line-height:1.2;color:#33483f">${mt}</span></div></div>`]);
  } else {
    ANH.push([`chuong-${i + 1}`, 280, 250, `<div style="width:280px;height:250px;background:${GIAY};border-radius:12px;display:flex;flex-direction:column;align-items:center;padding:10px 8px;text-align:center">
<div style="width:190px;transform:rotate(${x}deg)">${con}</div><span style="font-size:24px;font-weight:700;line-height:1.1;margin-top:10px">${ten}</span><span style="font-size:18px;font-weight:500;line-height:1.15;color:#33483f;margin-top:4px">${mt}</span></div>`]);
  }
});

// Chân trang hộ chiếu
ANH.push(['chan-trang', 1000, 130, `<div style="width:1000px;height:130px;background:${XANH_DAM};border-radius:14px;padding:12px"><div style="position:relative;height:106px;background:#fff;border-radius:8px;overflow:hidden;font-family:'Share Tech Mono',monospace;font-size:27px;line-height:1.4;padding:16px 26px;white-space:nowrap">${m('P<NTUTRAN<VAN<VIET<ANH<<63CNTT<<NHA<TRANG', 50)}<br>${m('NEC355<<8CHUONG<<HET<HANH<TRINH', 50)}
${datDau(800, -2, 140, -10, dau('oval', LUC, 'HẾT', 'CỬA', 'NEC355'))}</div></div>`]);
ANH.push(['chia-se', 1280, 640, `<div style="width:1280px;height:640px;background:${XANH_DAM};display:flex;align-items:center;justify-content:center"><div style="zoom:1.13">${BIA}</div></div>`]);

// Bìa đầu mỗi chương: gói tin lấy từ ảnh chụp của chính chương đó
// [nguồn, đích, giao thức, dấu 1, dấu 2]; mỗi dấu: [kiểu, màu, dòng trên, chữ chính, dòng dưới]
const TRANG = [
  [['IP nguồn', '192.168.56.108'], ['IP đích', '192.168.56.109'], ['Giao thức', 'TCP, cổng 23'], ['rect', DO, 'TELNET', 'ĐỌC ĐƯỢC', 'mật khẩu chữ thường'], ['oval', LUC, 'CÁCH SỬA', 'SSH', 'mã hóa phiên']],
  [['IP nguồn', '192.168.1.10'], ['IP đích', '192.168.2.10'], ['Giao thức', 'ICMP'], ['rect', DO, 'PC1', 'DENY', 'ACL 10, dòng 10'], ['oval', LUC, 'CÒN LẠI', 'PERMIT', 'ACL 10, dòng 20']],
  [['IP nguồn', '192.168.122.33'], ['IP đích', '172.16.1.200'], ['Giao thức', 'ICMP'], ['oval', LUC, 'DMZ', 'PERMIT', 'ACL 101, dòng 40'], ['rect', DO, 'INSIDE', 'DENY', 'ACL 101, dòng 10']],
  [['Inside local', '192.168.1.10'], ['IP đích', '203.0.113.200'], ['Giao thức', 'ICMP'], ['cut', TIM, 'INSIDE GLOBAL', '.113.1', 'PAT, g1/0'], ['hex', LAM, 'NAT', 'OVERLOAD', 'phân biệt bằng cổng']],
  [['Tệp', 'contract.txt'], ['Thuật toán', 'RSA 2048'], ['Hàm băm', 'SHA-256'], ['oval', LUC, 'NGUYÊN VẸN', 'VERIFIED', 'OK'], ['rect', DO, 'BỊ SỬA', 'FAILURE', 'chữ ký không khớp']],
  [['IP nguồn', '172.16.30.33'], ['IP đích', '192.168.1.10'], ['Giao thức', 'ICMP'], ['rect', DO, 'PC-X', 'DENY', 'Standard ACL'], ['oval', LUC, 'MÁY KHÁC', 'PERMIT', 'cùng phòng']],
  [['Inside local', '192.168.1.10'], ['IP đích', '202.1.1.10'], ['Giao thức', 'ICMP'], ['cut', TIM, 'INSIDE GLOBAL', '202.1.1.1', 'PAT'], ['hex', LAM, 'CỔNG', 'g1/0', 'overload']],
  [['IP nguồn', '192.168.10.10'], ['IP đích', '192.168.20.10'], ['Giao thức', 'ICMP'], ['rect', DO, 'CHƯA CÓ ROUTER', 'KHÔNG TỚI', 'gateway'], ['oval', LUC, 'SUB-INTERFACE', 'THÔNG', 'qua R1']],
];
TRANG.forEach(([a, b, c, d1, d2], i) => {
  const [, mauCh, , , , ten, mt] = CHUONG[i];
  ANH.push([`trang-${i + 1}`, 1000, 320, `<div style="width:1000px;height:320px;background:${XANH_DAM};border-radius:16px;padding:14px">
<div style="position:relative;width:972px;height:292px;background:${GIAY};border-radius:10px;overflow:hidden">
<svg width="972" height="292" style="position:absolute;inset:0">${nen(170, 130, '#c9e5da')}${nen(800, 130, '#f3dccb')}<path d="M598 0V226" stroke="${XANH_DAM}" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/></svg>
<div style="position:absolute;left:28px;top:18px;display:flex;flex-direction:column;gap:2px">
<span style="font-size:20px;font-weight:700;color:${mauCh}">CHƯƠNG ${i + 1}</span>
<span style="font-size:52px;font-weight:800;line-height:1.1;white-space:nowrap">${ten}</span>
<span style="font-size:22px;font-weight:500;color:#33483f">${mt}</span></div>
<div style="position:absolute;left:28px;top:150px;display:flex;gap:38px">${o(...a)}${o(...b)}${o(...c)}</div>
${datDau(612, 14, 180, -8, dau(...d1))}
${datDau(774, 78, 180, 7, dau(...d2))}
<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;padding:12px 28px;font-family:'Share Tech Mono',monospace;font-size:26px;white-space:nowrap;overflow:hidden">${m(`NEC355<<CH0${i + 1}<<${b[1].replace(/[^0-9A-Za-z]/g, '').toUpperCase()}<<TRAN<VAN<VIET<ANH`, 66)}</div>
</div></div>`]);
});

// Ba điều rút ra, mỗi điều một con dấu
const RUT = [
  ['rect', DO, 'LAB 3.0', 'ACL', 'không nhớ', 'ACL không nhớ kết nối', 'Gói đi ra được, gói trả lời bị chặn.'],
  ['hex', LAM, 'LUẬT', 'THỨ TỰ', 'khớp là dừng', 'Thứ tự luật quyết định', 'ACL, iptables, pfSense đều vậy.'],
  ['oval', TIM, 'AES', 'ECB', 'lộ họa tiết', 'Sai chế độ vẫn lộ', 'Cùng AES, ảnh ECB còn nhìn ra.'],
];
ANH.push(['rut-ra', 1000, 330, `<div style="width:1000px;height:330px;display:flex;gap:14px">${RUT.map(([k, mau, a, b, c, ten, mt], i) => `<div style="flex:1;background:${GIAY};border-radius:12px;display:flex;flex-direction:column;align-items:center;padding:14px 12px;text-align:center"><div style="width:220px;transform:rotate(${[-5, 4, -3][i]}deg)">${dau(k, mau, a, b, c)}</div><span style="font-size:30px;font-weight:700;margin-top:10px">${ten}</span><span style="font-size:22px;font-weight:500;color:#33483f;line-height:1.2">${mt}</span></div>`).join('')}</div>`]);

const duongDan = process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {};
const b = await chromium.launch(duongDan);
for (const [ten, w, h, html] of ANH) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: ten === 'chia-se' ? 1 : 2 });
  await p.setContent(`<!doctype html><html lang="vi"><meta charset="utf-8">${PHONG}<style>*{box-sizing:border-box}body{margin:0;background:transparent;color:${XANH_DAM};font-family:'Barlow Condensed',sans-serif}</style>${html}`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(150);
  await p.screenshot({ path: path.join(RA, `${ten}.png`), omitBackground: true });
  await p.close();
  console.log('đã tạo', ten + '.png');
}
await b.close();
