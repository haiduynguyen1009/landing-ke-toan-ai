#!/usr/bin/env node
/* Sinh trang riêng cho từng ngành (/duoc-pham/, /xay-dung/...) từ index.html,
   kèm thẻ Open Graph để link dán vào Zalo, Facebook hiện ảnh và tiêu đề theo ngành.
   Chạy:  node build.js         (sau khi sửa index.html hoặc data.js)
          node build.js --og    (thêm: chụp lại ảnh xem trước og/<ngành>.png, cần Google Chrome) */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SITE = 'https://haiduynguyen1009.github.io/landing-ke-toan-ai/';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = __dirname;
global.window = {};
require('./data.js');
const INDS = window.LP_INDUSTRIES;
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const cut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)) + '…';

/* mã phiên bản theo nội dung file, để trình duyệt không ghép HTML mới với JS, CSS cũ */
const FILES = ["styles.css", "config.js", "data.js", "app.js"];
const VER = require("crypto").createHash("md5").update(FILES.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("")).digest("hex").slice(0, 8);

const tpl = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
if (!/<!--META-->[\s\S]*<!--\/META-->/.test(tpl)) throw new Error('index.html thiếu khối <!--META-->');

function page(ind, sub) {
  const url = SITE + (sub ? ind.k + '/' : '');
  const title = `Phần mềm kế toán AI cho ngành ${ind.lb} | MISA AMIS Kế toán`;
  const desc = cut(ind.lead, 170);
  const meta = `<!--META-->
<title>${attr(title)}</title>
<meta name="description" content="${attr(desc)}">
<meta name="lp-industry" content="${ind.k}">
<meta name="lp-root" content="${sub ? '../' : './'}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MISA AMIS Kế toán">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${attr(ind.h1)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:image" content="${SITE}og/${ind.k}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!--/META-->`;
  let html = tpl.replace(/<!--META-->[\s\S]*<!--\/META-->/, () => meta);
  html = html.replace(/(href|src)="(styles\.css|config\.js|data\.js|app\.js)(\?v=\w+)?"/g, `$1="$2?v=${VER}"`);
  if (sub) html = html.replace(/(href|src)="(styles\.css|config\.js|data\.js|app\.js|assets\/)/g, '$1="../$2');
  return html;
}

for (const ind of INDS) {
  if (ind.k === 'sme') { fs.writeFileSync(path.join(dir, 'index.html'), page(ind, false)); continue; }
  fs.mkdirSync(path.join(dir, ind.k), { recursive: true });
  fs.writeFileSync(path.join(dir, ind.k, 'index.html'), page(ind, true));
}
console.log('Đã sinh ' + INDS.length + ' trang.');

if (process.argv.includes('--og')) {
  fs.mkdirSync(path.join(dir, 'og'), { recursive: true });
  for (const ind of INDS) {
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=5000',
      '--screenshot=' + path.join(dir, 'og', ind.k + '.png'), 'file://' + path.join(dir, 'og.html') + '?k=' + ind.k], { stdio: 'ignore' });
  }
  console.log('Đã chụp ' + INDS.length + ' ảnh xem trước.');
}
