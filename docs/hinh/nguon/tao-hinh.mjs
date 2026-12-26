// Tạo toàn bộ ảnh của README (bìa, thẻ chương, thẻ kiểm lại, ảnh chia sẻ).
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
// Số mục còn lại đếm từ CAN-KIEM-LAI.md nên luôn khớp
const CON_LAI = (fs.readFileSync(path.join(GOC, 'CAN-KIEM-LAI.md'), 'utf8').match(/^- \[ \]/gm) || []).length;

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

const the = (rong, svg, xoay, ten, moTa, mau, cx) => `<div style="position:relative;width:${rong}px;height:150px;background:${GIAY};border-radius:12px;overflow:hidden">
<svg width="${rong}" height="150" style="position:absolute;inset:0">${nen(cx, 75, mau)}</svg>
<div style="position:relative;height:150px;display:flex;align-items:center;gap:18px;padding:0 18px 0 16px"><div style="width:162px;flex:none;transform:rotate(${xoay}deg)">${svg}</div>
<div style="display:flex;flex-direction:column;gap:5px"><span style="font-size:27px;font-weight:700;line-height:1.1">${ten}</span><span style="font-size:20px;font-weight:500;line-height:1.2;color:#33483f">${moTa}</span></div></div></div>`;

const ANH = [['bia', 1000, 560, BIA]];
CHUONG.forEach(([k, mau, g, d, x, ten, mt], i) => ANH.push([`chuong-${i + 1}`, 420, 150,
  the(420, dau(k, mau, `CHƯƠNG ${i + 1}`, g, d), x, ten, mt, i % 2 ? '#f3dccb' : '#c9e5da', 97)]));
ANH.push(['kiem-lai', 852, 150, the(852, dau('rect', DO, 'CẦN KIỂM LẠI', `${CON_LAI} MỤC`, 'CAN-KIEM-LAI.md'), -4,
  'Những chỗ cần kiểm lại', 'Một số lab có kết quả chưa khớp hoặc chưa có ảnh kiểm chứng.', '#f3dccb', 97)]);
ANH.push(['chia-se', 1280, 640, `<div style="width:1280px;height:640px;background:${XANH_DAM};display:flex;align-items:center;justify-content:center"><div style="zoom:1.13">${BIA}</div></div>`]);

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
