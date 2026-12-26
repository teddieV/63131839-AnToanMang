// Tạo hai ảnh động của README: bia-dong.webp (gói tin qua cửa) và so-mang.webp (quay trang Sổ mạng thật).
//   npm i --no-save playwright ; pip install pillow
//   node docs/hinh/nguon/tao-dong.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const RA = path.join(DAY, '..');
const TAM = fs.mkdtempSync(path.join(os.tmpdir(), 'dong-'));
const XANH = '#14352c', GIAY = '#eaf4ee', LUC = '#0b5d4a', DO = '#b3261e';
const PHONG = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Share+Tech+Mono&display=swap">';

const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});

function ghep(ten, khung, rong) {
  const ds = path.join(TAM, `${ten}.json`);
  fs.writeFileSync(ds, JSON.stringify(khung));
  execFileSync('python', ['-I', '-c', `
import json,sys
from PIL import Image
k=json.load(open(sys.argv[1]))
def mo(p):
    i=Image.open(p).convert('RGB'); w=int(sys.argv[3])
    return i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
a=[mo(p) for p,_ in k]
a[0].save(sys.argv[2],save_all=True,append_images=a[1:],duration=[d for _,d in k],loop=0,quality=80,method=4)
`, ds, path.join(RA, `${ten}.webp`), String(rong)]);
  console.log('đã tạo', `${ten}.webp`, Math.round(fs.statSync(path.join(RA, `${ten}.webp`)).size / 1024), 'KB');
}

// ---------- Bìa: gói tin cầm hộ chiếu đi qua từng cửa ----------
// Số liệu lấy từ Lab 3.0: PC3 ping web server được (ACL 101 dòng 40), ping vào INSIDE bị chặn (dòng 10)
const veGoi = (id, mieng) => `<g id="${id}"><rect x="-52" y="-36" width="104" height="72" rx="7" fill="#fff" stroke="${XANH}" stroke-width="5"/>
<path d="M-49 -32L0 4L49 -32" fill="none" stroke="${XANH}" stroke-width="5" stroke-linejoin="round"/>
<circle cx="-20" cy="10" r="4.5" fill="${XANH}"/><circle cx="20" cy="10" r="4.5" fill="${XANH}"/>
<path id="${mieng}" d="M-9 23H9" fill="none" stroke="${XANH}" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(38,6) rotate(10)"><rect width="30" height="40" rx="3" fill="${XANH}"/><circle cx="15" cy="16" r="7" fill="none" stroke="#d9b45a" stroke-width="2"/><path d="M7 30H23" stroke="#d9b45a" stroke-width="2"/></g></g>`;
const cua = (x, ten, mang, id) => `<g transform="translate(${x},0)"><text y="136" text-anchor="middle" font-size="36" font-weight="800">${ten}</text><text y="160" text-anchor="middle" font-size="19" font-weight="500" fill="#41574f">${mang}</text>
<rect x="-9" y="250" width="18" height="110" rx="4" fill="#c7e2d5"/><rect id="${id}" x="-9" y="250" width="18" height="110" rx="4" fill="${XANH}"/></g>`;
const dau = (id, x, y, mau, chu, phu) => `<g id="${id}" data-x="${x}" data-y="${y}" opacity="0"><ellipse rx="112" ry="56" fill="${GIAY}" fill-opacity=".88" stroke="${mau}" stroke-width="7"/><ellipse rx="101" ry="46" fill="none" stroke="${mau}" stroke-width="2"/><text y="9" text-anchor="middle" font-size="52" font-weight="800" fill="${mau}">${chu}</text><text y="34" text-anchor="middle" font-size="19" font-weight="700" fill="${mau}">${phu}</text></g>`;

const bia = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="580" viewBox="0 0 1000 580" font-family="Barlow Condensed" fill="${XANH}">
<rect width="1000" height="580" rx="18" fill="${XANH}"/><rect x="18" y="18" width="964" height="544" rx="12" fill="${GIAY}"/>
<text x="46" y="94" font-size="72" font-weight="800">AN TOÀN MẠNG</text>
<text x="954" y="62" text-anchor="end" font-size="23" font-weight="700">Học phần NEC355</text>
<text x="954" y="90" text-anchor="end" font-size="21" font-weight="500" fill="#41574f">Trần Văn Việt Anh</text>
<path d="M60 305H940" stroke="${XANH}" stroke-width="3" stroke-dasharray="2 13" stroke-linecap="round"/>
<text x="135" y="136" text-anchor="middle" font-size="36" font-weight="800">OUTSIDE</text><text x="135" y="160" text-anchor="middle" font-size="19" font-weight="500" fill="#41574f">192.168.122.0/24</text>
${cua(430, 'DMZ', '172.16.1.0/24', 'c1')}${cua(790, 'INSIDE', '192.168.1.0/24', 'c2')}
${veGoi('goi1', 'mieng1')}${veGoi('goi2', 'mieng2')}
${dau('d1', 430, 214, LUC, 'PERMIT', 'ACL 101, dòng 40')}${dau('d2', 790, 214, DO, 'DENY', 'ACL 101, dòng 10')}
<rect x="18" y="462" width="964" height="100" fill="#fff"/>
<text id="loi" x="46" y="508" font-size="31" font-weight="700"></text>
<text id="ma" x="46" y="540" font-size="22" font-family="Share Tech Mono" fill="#41574f"></text></svg>`;

const VE = () => {
  const XANH = '#14352c', LUC = '#0b5d4a', DO = '#b3261e';
  const $ = (i) => document.getElementById(i);
  const kep = (v) => Math.max(0, Math.min(1, v));
  const em = (v) => (v < .5 ? 2 * v * v : 1 - (-2 * v + 2) ** 2 / 2);
  const di = (t, t0, t1, a, z) => a + (z - a) * em(kep((t - t0) / (t1 - t0)));
  const dong = (id, t, t0) => {
    const e = $(id), k = kep((t - t0) / .22);
    e.setAttribute('opacity', t < t0 ? 0 : kep(k * 2));
    e.setAttribute('transform', `translate(${e.dataset.x},${e.dataset.y}) rotate(-9) scale(${(2.2 - 1.2 * k * k) * .8})`);
  };
  const cuoi = (v) => v * v * (3 - 2 * v);
  window.ve = (t) => {
    // gói thứ nhất: qua cửa DMZ rồi dừng ở web server
    const x1 = t < 1.4 ? di(t, .3, 1.4, 135, 345) : di(t, 2.0, 2.7, 345, 515);
    $('goi1').setAttribute('transform', `translate(${x1},305)`);
    $('mieng1').setAttribute('d', t >= 1.65 ? 'M-11 20Q0 30 11 20' : 'M-9 23H9');
    // gói thứ hai: xuất phát từ OUTSIDE, đi vòng dưới cửa DMZ
    let x = di(t, 3.2, 5.0, 135, 718), y = 305, rung = 0, nghieng = 0;
    y += 103 * cuoi(kep((x - 220) / 125)) * (1 - cuoi(kep((x - 600) / 105)));
    if (t > 5.2 && t < 5.4) rung = Math.sin(t * 60) * 5;
    if (t >= 5.6) {
      const k = kep((t - 5.6) / .6);
      x = di(t, 5.6, 6.2, 718, 640); y -= 45 * Math.sin(Math.PI * k); nghieng = -24 * Math.sin(Math.PI * k);
    }
    $('goi2').setAttribute('transform', `translate(${x + rung},${y}) rotate(${nghieng})`);
    $('goi2').setAttribute('opacity', kep((t - 2.8) / .3));
    $('mieng2').setAttribute('d', t >= 5.2 ? 'M-11 26Q0 17 11 26' : 'M-9 23H9');
    dong('d1', t, 1.55);
    dong('d2', t, 5.15);
    // cửa DMZ mở cho gói thứ nhất rồi đóng lại
    const mo = kep((t - 1.8) / .3) * (1 - kep((t - 2.75) / .3));
    $('c1').setAttribute('height', 110 * (1 - .82 * mo));
    const buoc = t < 1.55 ? ['Gói tin từ Internet muốn vào mạng.', 'PC3 192.168.122.33  →  web server 172.16.1.200  ·  ICMP', XANH]
      : t < 2.8 ? ['Cửa DMZ: cho qua.', 'permit icmp any host 172.16.1.200', LUC]
      : t < 5.15 ? ['Gói thứ hai xin vào máy nội bộ.', 'PC3 192.168.122.33  →  PC1 192.168.1.10  ·  ICMP', XANH]
      : ['Cửa INSIDE: chặn. Gói tin bật lại.', 'deny ip any 192.168.1.0 0.0.0.255', DO];
    $('loi').textContent = buoc[0]; $('loi').setAttribute('fill', buoc[2]); $('ma').textContent = buoc[1];
  };
};

{
  const p = await b.newPage({ viewport: { width: 1000, height: 580 }, deviceScaleFactor: 1.6 });
  await p.setContent(`<!doctype html><meta charset="utf-8">${PHONG}<style>body{margin:0}svg{display:block}</style>${bia}`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(VE);
  const khung = [];
  const chup = async (t, ms) => {
    await p.evaluate((v) => window.ve(v), t);
    const f = path.join(TAM, `b${khung.length}.png`);
    await p.screenshot({ path: f });
    khung.push([f, ms]);
  };
  const HET = 6.7, FPS = 15;
  await chup(HET, 900); // khung đầu là cảnh cuối, để ảnh tĩnh cũng đọc được
  for (let i = 0; i < HET * FPS; i++) await chup(i / FPS, Math.round(1000 / FPS));
  await chup(HET, 700);
  ghep('bia-dong', khung, 1200);
  await p.close();
}

// ---------- Sổ mạng: quay trang thật ----------
{
  const p = await b.newPage({ viewport: { width: 1100, height: 760 }, colorScheme: 'light' });
  const trang = pathToFileURL(path.join(RA, '..', 'index.html')).href;
  const khung = [];
  for (const buoc of [6, 7]) {
    await p.goto('about:blank');
    await p.goto(`${trang}#buoc-${buoc}`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(900);
    const nut = p.locator('button[data-t]');
    console.log('bước', buoc, await nut.allTextContents());
    await p.evaluate(() => {
      const v = document.querySelector('button[data-t]').closest('section');
      window.scrollTo(0, v.getBoundingClientRect().top + window.scrollY - 70);
    });
    const vung = await p.locator('main').boundingBox();
    const clip = { x: vung.x, y: vung.y, width: vung.width, height: Math.min(vung.height, 760 - vung.y) };
    const chup = async (ms) => {
      const f = path.join(TAM, `s${khung.length}.png`);
      await p.screenshot({ path: f, clip });
      khung.push([f, ms]);
    };
    await chup(900);
    for (let i = 0; i < Math.min(2, await nut.count()); i++) {
      await nut.nth(i).click();
      const t0 = Date.now();
      let truoc = t0;
      // quay tới khi trang báo xong kết quả
      let xong = 0;
      while (Date.now() - t0 < 15000 && xong < 3) {
        await p.waitForTimeout(40);
        const f = path.join(TAM, `s${khung.length}.png`);
        await p.screenshot({ path: f, clip });
        if (!(await p.locator('main').innerText()).includes('Đang gửi')) xong++;
        const nay = Date.now();
        khung.push([f, nay - truoc]);
        truoc = nay;
      }
      khung.at(-1)[1] = 2000;
      console.log('  nút', i, Date.now() - t0, 'ms, xong:', xong === 3);
    }
  }
  ghep('so-mang', khung, 900);
  await p.close();
}
await b.close();
fs.rmSync(TAM, { recursive: true, force: true });
