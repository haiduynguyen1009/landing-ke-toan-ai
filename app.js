(function () {
  'use strict';
  var CFG = window.LP_CONFIG || {}, INDS = window.LP_INDUSTRIES || [];
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var params = new URLSearchParams(location.search);
  var meta = function (n) { var m = document.querySelector('meta[name="' + n + '"]'); return m ? m.content : ''; };
  var ROOT = meta('lp-root') || './', PAGE_K = meta('lp-industry') || CFG.defaultIndustry || 'sme';
  function indUrl(k) { /* giữ nv, utm khi đổi ngành */
    var q = new URLSearchParams(params); q.delete('nganh');
    var qs = q.toString();
    return ROOT + (k === 'sme' ? '' : k + '/') + (qs ? '?' + qs : '');
  }
  /* link cũ dạng ?nganh=... chuyển sang đường dẫn riêng của ngành */
  var oldK = params.get('nganh');
  if (oldK && oldK !== PAGE_K && INDS.some(function (i) { return i.k === oldK; })) { location.replace(indUrl(oldK) + location.hash); return; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var first = function (s) { return s.split(',')[0].trim(); };
  var vnd = function (n) { return Math.round(n).toLocaleString('vi-VN'); };
  var num1 = function (n) { return n.toLocaleString('vi-VN', { maximumFractionDigits: 1 }); };

  /* số minh họa cố định theo ngành */
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  function amt(r, lo, hi) { return Math.round((lo + r() * (hi - lo)) / 50000) * 50000; }

  /* tài khoản ghi Nợ khi mua vào, tùy loại hình */
  var ACC_BUY = {};
  ['xay-dung', 'hoa-my-pham', 'thuc-pham', 'co-khi', 'thoi-trang', 'nhua-cao-su-giay', 'do-go-noi-that', 'nong-nghiep'].forEach(function (k) { ACC_BUY[k] = '152'; });
  ['giao-duc', 'logistic', 'dich-vu-chuyen-mon', 'du-lich', 'thong-tin-truyen-thong', 'khach-san'].forEach(function (k) { ACC_BUY[k] = '154'; });
  ACC_BUY['bat-dong-san'] = '641';

  /* ===== nhân viên ===== */
  var STAFF = {};
  (CFG.staff || []).forEach(function (x) {
    if (!x || !x[0]) return;
    STAFF[String(x[0]).toLowerCase().trim()] = { code: String(x[0]).toLowerCase().trim(), name: x[1], short: x[2], pro: x[3] || 'anh', phone: String(x[4] || '').replace(/\D/g, ''), email: x[5] || '' };
  });
  var nvCode = (params.get('nv') || '').toLowerCase();
  var NV = STAFF[nvCode] || STAFF[(CFG.defaultStaff || '').toLowerCase()] || null;

  function fmtPhone(p) { return p.replace(/^(\d{4})(\d{3})(\d+)$/, '$1 $2 $3'); }
  function applyStaff() {
    if (!NV || !NV.phone) {
      $$('[data-staff]').forEach(function (e) { e.hidden = true; });
      $$('[data-nostaff]').forEach(function (e) { e.hidden = false; });
      return;
    }
    $$('[data-tel]').forEach(function (a) { a.href = 'tel:' + NV.phone; });
    $$('[data-zl]').forEach(function (a) { a.href = 'https://zalo.me/' + NV.phone; });
    $$('[data-ml]').forEach(function (a) { a.href = 'mailto:' + NV.email; });
    var w = NV.name.trim().split(/\s+/);
    var map = { ph: fmtPhone(NV.phone), em: NV.email, full: NV.name, sh: NV.pro + ' ' + NV.short, ini: ((w[w.length - 2] || '').charAt(0) + w[w.length - 1].charAt(0)).toUpperCase() };
    $$('[data-nv]').forEach(function (e) { e.textContent = map[e.getAttribute('data-nv')] || ''; });
    if (!NV.email) $$('[data-ml]').forEach(function (a) { a.closest('li').hidden = true; });
  }

  /* ===== ngành ===== */
  var IND, R;
  function findInd(k) { for (var i = 0; i < INDS.length; i++) if (INDS[i].k === k) return INDS[i]; return null; }

  function setIndustry(k) {
    IND = findInd(k) || findInd(CFG.defaultIndustry) || INDS[0];
    R = rng(INDS.indexOf(IND) * 7919 + 17);
    var root = document.documentElement.style;
    root.setProperty('--acc', IND.acc);
    var txt = { ic: IND.ic, lb: IND.lb, h1: IND.h1, lead: IND.lead, co: IND.co, mo: IND.mo, kh: IND.kh, dt: IND.dt, nccCap: cap(IND.ncc) };
    $$('[data-i]').forEach(function (e) { e.textContent = txt[e.getAttribute('data-i')] || ''; });
    $('#pains').innerHTML = IND.pains.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    $('#fts').innerHTML = IND.ft.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    $('#heroChecks').innerHTML = ['Hóa đơn ' + first(IND.mo) + ' từ meInvoice tự vào sổ', 'Công nợ ' + IND.kh + ' đối chiếu tự động', 'Lãi lỗ ' + IND.dt + ' xem ngay trên điện thoại'].map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    $$('#indList a').forEach(function (b) { b.setAttribute('aria-current', b.dataset.k === IND.k); });
    heroLedger(); renderFlow(); renderAsks(); resetChat(); resetEco();
  }

  /* ===== sổ nhật ký ở hero ===== */
  var heroTimers = [];
  function heroLedger() {
    heroTimers.forEach(clearTimeout); heroTimers = [];
    var body = $('#heroRows'), stamp = $('#heroStamp');
    body.innerHTML = ''; stamp.hidden = true;
    var buy = amt(R, 2e7, 12e7), sell = amt(R, 3e7, 15e7), acc = ACC_BUY[IND.k] || '156';
    var rows = [
      ['Mua ' + first(IND.mo) + ' theo hóa đơn từ meInvoice', acc, '331', buy],
      ['Thuế GTGT được khấu trừ', '1331', '331', buy * 0.1],
      ['Doanh thu ' + first(IND.kh), '131', '511', sell],
      ['Thu tiền ' + first(IND.kh) + ' qua ngân hàng', '1121', '131', sell * 0.6]
    ];
    rows.forEach(function (r, i) {
      var add = function () {
        body.insertAdjacentHTML('beforeend', '<tr><td>' + esc(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="num">' + vnd(r[3]) + '</td><td><span class="who-tag who-ava">AVA lập</span></td></tr>');
      };
      if (reduce) add(); else heroTimers.push(setTimeout(add, 500 + i * 650));
    });
    if (reduce) stamp.hidden = false; else heroTimers.push(setTimeout(function () { stamp.hidden = false; }, 500 + rows.length * 650 + 300));
  }

  /* ===== máy tính ===== */
  function calc() {
    var inv = +$('#rInv').value, bank = +$('#rBank').value, debt = +$('#rDebt').value;
    $('#oInv').textContent = vnd(inv); $('#oBank').textContent = vnd(bank); $('#oDebt').textContent = vnd(debt);
    var man = (inv * 5 + bank * 1.5 + debt * 12) / 60, ava = (inv * 1 + bank * 0.25 + debt * 2.25) / 60;
    var save = Math.round(man) - Math.round(ava);
    $('#cSave').textContent = vnd(save);
    $('#cDays').textContent = num1(save / 8);
    $('#cMan').textContent = vnd(Math.round(man)) + ' giờ';
    $('#cAva').textContent = vnd(Math.round(ava)) + ' giờ';
    $('#bAva').style.width = Math.max(4, ava / man * 100) + '%';
  }

  /* ===== quy trình ===== */
  var flowKey = 'mua', flowTimers = [];
  function flows() {
    var acc = ACC_BUY[IND.k] || '156', b = amt(R, 3e7, 9e7), s = amt(R, 4e7, 12e7), kh = first(IND.kh), ncc = first(IND.ncc);
    return {
      mua: {
        steps: [['a', 'Nhận hóa đơn đầu vào từ meInvoice: ' + IND.mo], ['a', 'Kiểm tra tình trạng mã số thuế của ' + IND.ncc], ['a', 'Gợi ý tài khoản, hạch toán theo lịch sử'], ['k', 'Kế toán kiểm tra chứng từ, duyệt ghi sổ'], ['a', 'Nhắc hạn thanh toán ' + ncc], ['k', 'Kế toán lập lệnh chi, gửi ngân hàng điện tử'], ['a', 'Sinh chứng từ chi tiền từ sao kê']],
        book: { 2: ['Mua ' + first(IND.mo), 'Nợ ' + acc + ' / Có 331', b], 3: ['Thuế GTGT đầu vào', 'Nợ 1331 / Có 331', b * 0.1], 6: ['Chi trả ' + ncc, 'Nợ 331 / Có 1121', b * 1.1] }
      },
      ban: {
        steps: [['a', 'Lấy hóa đơn đầu ra đã phát hành, ghi doanh thu ' + IND.dt], ['k', 'Kế toán kiểm tra chiết khấu, điều khoản với ' + kh], ['a', 'Ghi nhận tiền về từ biến động số dư'], ['a', 'Đối chiếu công nợ ' + IND.kh], ['a', 'Soạn email nhắc khoản nợ quá hạn'], ['k', 'Kế toán xem nội dung, duyệt gửi']],
        book: { 0: ['Doanh thu ' + kh, 'Nợ 131 / Có 511', s], 1: ['Thuế GTGT đầu ra', 'Nợ 131 / Có 33311', s * 0.1], 2: ['Thu tiền ' + kh, 'Nợ 1121 / Có 131', s * 0.7] }
      },
      nh: {
        steps: [['a', 'Tải sao kê từ ngân hàng điện tử'], ['a', 'Khớp từng giao dịch với chứng từ đã có'], ['a', 'Sinh chứng từ thu, chi cho giao dịch chưa hạch toán'], ['k', 'Kế toán xem các dòng chưa khớp, duyệt ghi sổ'], ['a', 'Cập nhật dự báo dòng tiền']],
        book: { 2: ['Thu tiền ' + kh + ' theo sao kê', 'Nợ 1121 / Có 131', s * 0.4], 3: ['Phí dịch vụ ngân hàng', 'Nợ 6422 / Có 1121', 165000] }
      }
    };
  }
  var FL;
  function renderFlow() {
    flowTimers.forEach(clearTimeout); flowTimers = [];
    FL = flows()[flowKey];
    var tabs = { mua: 'Mua ' + first(IND.mo), ban: 'Bán cho ' + first(IND.kh), nh: 'Ngân hàng' };
    $$('#procTabs button').forEach(function (b) { b.textContent = tabs[b.dataset.flow]; b.setAttribute('aria-selected', b.dataset.flow === flowKey); });
    $('#procSteps').innerHTML = FL.steps.map(function (s) {
      return '<li class="' + (s[0] === 'k' ? 'kt' : '') + '"><span class="who-tag ' + (s[0] === 'k' ? 'who-kt">Kế toán' : 'who-ava">AVA') + '</span><span>' + esc(s[1]) + '</span></li>';
    }).join('');
    $('#procBook').innerHTML = '';
    var nAva = FL.steps.filter(function (s) { return s[0] === 'a'; }).length;
    $('#procCount').textContent = '0/' + nAva;
    $('#procRun').textContent = 'Chạy quy trình';
  }
  function runFlow() {
    renderFlow();
    var items = $$('#procSteps li'), done = 0, nAva = FL.steps.filter(function (s) { return s[0] === 'a'; }).length;
    FL.steps.forEach(function (s, i) {
      var go = function () {
        items[i].classList.add('done');
        if (s[0] === 'a') $('#procCount').textContent = (++done) + '/' + nAva;
        var b = FL.book[i];
        if (b) $('#procBook').insertAdjacentHTML('beforeend', '<tr><td>' + esc(b[0]) + '</td><td>' + b[1] + '</td><td class="num">' + vnd(b[2]) + '</td></tr>');
        if (i === FL.steps.length - 1) $('#procRun').textContent = 'Chạy lại quy trình';
      };
      if (reduce) go(); else flowTimers.push(setTimeout(go, 350 + i * 700));
    });
  }

  /* ===== tính năng theo phân hệ ===== */
  var MODS = [
    ['Kết nối trực tiếp 17 ngân hàng phổ biến', 'Mỗi ngân hàng hỗ trợ nhóm tính năng khác nhau.', ['Lập lệnh chi ngay trên phần mềm, gửi sang ngân hàng', 'Tra cứu số dư, lịch sử giao dịch không cần mở ứng dụng ngân hàng', 'Nhận biến động số dư khi khách hàng thanh toán', 'Hạch toán từ sao kê, đối chiếu ngân hàng, dự báo dòng tiền']],
    ['Hóa đơn điện tử đi thẳng vào sổ', 'Kết nối sẵn với MISA meInvoice.', ['Nhận hóa đơn đầu vào dạng XML, kiểm tra tính hợp lệ', 'Kiểm tra tình trạng hoạt động của người bán theo mã số thuế', 'Phát hành hóa đơn đầu ra ngay trên chứng từ bán hàng', 'AVA hạch toán hóa đơn, kế toán duyệt trước khi ghi sổ']],
    ['Kê khai và nộp thuế không rời phần mềm', 'Kết nối sẵn với MISA mTax.', ['Lập tờ khai từ số liệu đã hạch toán', 'Nộp tờ khai, nộp thuế điện tử ngay trên phần mềm', 'Ra lệnh cho AVA lập tờ khai bằng câu chat', 'Tra cứu hàng hóa được giảm thuế']],
    ['Hơn 200 báo cáo, Giám đốc tự xem được', 'Xem trên máy tính hoặc điện thoại.', ['Báo cáo tài chính theo chế độ kế toán hiện hành', 'Báo cáo quản trị: doanh thu, chi phí, lãi lỗ ' + '{dt}', 'AVA phân tích số liệu, chỉ ra xu hướng và rủi ro', 'Gửi báo cáo định kỳ cho lãnh đạo']],
    ['Dữ liệu từ bán hàng, phê duyệt tự về kế toán', 'Kết nối hơn 80 phần mềm quản trị, bán hàng.', ['Đề nghị thanh toán duyệt trên AMIS Quy trình chuyển thành chứng từ', 'Đơn hàng từ phần mềm bán hàng chuyển sang ghi doanh thu', 'Hóa đơn, ngân hàng, thuế điện tử dùng chung một dữ liệu', 'Không phải nhập cùng một số liệu hai lần']]
  ];
  function renderMod(i) {
    var m = MODS[i];
    $$('#modTabs button').forEach(function (b) { b.setAttribute('aria-selected', +b.dataset.mod === i); });
    $('#modBody').innerHTML = '<div><h3>' + esc(m[0]) + '</h3><p>' + esc(m[1]) + '</p></div><ul>' + m[2].map(function (x) { return '<li>' + esc(x.replace('{dt}', IND.dt)) + '</li>'; }).join('') + '</ul>';
  }

  /* ===== chat ===== */
  function asks() {
    var kh = first(IND.kh), r = rng(INDS.indexOf(IND) * 31 + 5);
    var rev = amt(r, 12e8, 60e8), gpm = 0.18 + r() * 0.16, gp = rev * gpm;
    var d1 = amt(r, 9e7, 22e7), d2 = amt(r, 5e7, 9e7), d3 = amt(r, 2e7, 5e7);
    var cash = amt(r, 6e8, 25e8), cin = amt(r, 4e8, 12e8), cout = amt(r, 3e8, 10e8);
    var nInv = 20 + Math.floor(r() * 60), nTx = 180 + Math.floor(r() * 300), nMiss = 3 + Math.floor(r() * 6), nSup = 15 + Math.floor(r() * 40);
    var row = function (a, b, c) { return '<tr><td>' + a + '</td><td' + (c ? ' class="' + c + '"' : '') + '>' + b + '</td></tr>'; };
    var tr = function (n) { return num1(n / 1e6) + ' triệu'; };
    return {
      gd: [
        ['Lãi lỗ ' + IND.dt + ' tháng này thế nào?', 'Kết quả tháng này của ' + esc(IND.co) + ':<table>' + row('Doanh thu', tr(rev)) + row('Giá vốn', tr(rev - gp)) + row('Lãi gộp', tr(gp) + ' (' + num1(gpm * 100) + '%)') + '</table>Em đã tách sẵn số liệu ' + esc(IND.dt) + ', anh/chị mở báo cáo để xem từng dòng.'],
        [cap(kh) + ' nào đang nợ quá hạn nhiều nhất?', 'Ba khoản quá hạn lớn nhất:<table>' + row(cap(kh) + ' A', vnd(d1) + ' ₫, 41 ngày', 'warn') + row(cap(kh) + ' B', vnd(d2) + ' ₫, 33 ngày', 'warn') + row(cap(kh) + ' C', vnd(d3) + ' ₫, 19 ngày') + '</table>Em soạn sẵn email nhắc nợ cho cả ba, kế toán xem lại rồi gửi.'],
        ['Dòng tiền 30 ngày tới ra sao?', 'Dự báo 30 ngày tới:<table>' + row('Số dư hiện tại', tr(cash)) + row('Dự kiến thu', '+' + tr(cin)) + row('Dự kiến chi', '−' + tr(cout)) + row('Số dư cuối kỳ', tr(cash + cin - cout)) + '</table>Khoản chi lớn nhất là thanh toán cho ' + esc(first(IND.ncc)) + '.']
      ],
      kt: [
        ['Hạch toán hóa đơn ' + first(IND.mo) + ' mới nhận', 'Em đã lấy ' + nInv + ' hóa đơn ' + esc(IND.mo) + ' từ meInvoice và lập chứng từ cho ' + (nInv - 2) + ' hóa đơn. Còn 2 hóa đơn cần anh/chị xem: một hóa đơn sai thuế suất so với lần mua trước, một hóa đơn có mặt hàng chưa có trong danh mục.'],
        ['Đối chiếu sao kê ngân hàng tháng này', 'Sao kê tháng này có ' + nTx + ' giao dịch:<table>' + row('Đã khớp với chứng từ', nTx - nMiss - 12) + row('Em sinh chứng từ mới', 12) + row('Chưa khớp, cần xem', nMiss, 'warn') + '</table>Chứng từ mới đang chờ anh/chị duyệt ghi sổ.'],
        ['Kiểm tra ' + first(IND.ncc) + ' có rủi ro về thuế', 'Em đã kiểm tra mã số thuế của ' + nSup + ' ' + esc(first(IND.ncc)) + ' có hóa đơn trong kỳ. Có 1 đơn vị <span class="warn"><b>ngừng hoạt động</b></span> trước ngày xuất hóa đơn, tổng giá trị ' + vnd(d3) + ' ₫. Anh/chị nên xem lại trước khi kê khai khấu trừ.']
      ]
    };
  }
  var ASK, chatTimer;
  function renderAsks() {
    ASK = asks();
    ['gd', 'kt'].forEach(function (g) {
      $(g === 'gd' ? '#askGD' : '#askKT').innerHTML = ASK[g].map(function (q, i) { return '<button type="button" data-g="' + g + '" data-q="' + i + '">' + esc(q[0]) + '</button>'; }).join('');
    });
  }
  function bubble(cls, html) { var log = $('#chatLog'); log.insertAdjacentHTML('beforeend', '<div class="msg ' + cls + '">' + html + '</div>'); log.scrollTop = log.scrollHeight; return log.lastChild; }
  function resetChat() {
    clearTimeout(chatTimer);
    $('#chatLog').innerHTML = '';
    bubble('ava', 'Chào anh/chị, em là Trợ lý AI MISA AVA. Em đang mở sổ sách mẫu của ' + esc(IND.co) + '. Anh/chị bấm một câu bên cạnh để thử.');
  }
  function ask(btn) {
    var q = ASK[btn.dataset.g][+btn.dataset.q];
    $$('.asks button').forEach(function (b) { b.classList.toggle('on', b === btn); });
    clearTimeout(chatTimer);
    $$('#chatLog .pending').forEach(function (e) { e.remove(); });
    bubble('me', esc(q[0]));
    if (reduce) { bubble('ava', q[1]); return; }
    var t = bubble('ava pending', '<span class="typing"><i></i><i></i><i></i></span>');
    chatTimer = setTimeout(function () { t.classList.remove('pending'); t.innerHTML = q[1]; $('#chatLog').scrollTop = 1e6; }, 900);
  }

  /* ===== phê duyệt ===== */
  var ecoAmt;
  function resetEco() {
    ecoAmt = amt(rng(INDS.indexOf(IND) * 13 + 3), 8e6, 4e7);
    $('#reqTitle').textContent = 'Đề nghị thanh toán ' + first(IND.mo) + ' cho ' + first(IND.ncc);
    $('#reqAmt').textContent = vnd(ecoAmt);
    $('#reqSt').textContent = 'Chờ Giám đốc duyệt'; $('#reqSt').className = 'req-st';
    $('#reqOk').hidden = false; $('#reqReset').hidden = true;
    $('#ecoS2').className = ''; $('#ecoS3').className = '';
    $('#ecoBook').innerHTML = '';
  }
  function approve() {
    $('#reqSt').textContent = 'Đã duyệt'; $('#reqSt').className = 'req-st ok';
    $('#reqOk').hidden = true; $('#reqReset').hidden = false;
    $('#ecoS2').className = 'on';
    setTimeout(function () {
      $('#ecoS3').className = 'on';
      $('#ecoBook').innerHTML = '<tr><td>UNC00288</td><td>Thanh toán ' + esc(first(IND.mo)) + ' cho ' + esc(first(IND.ncc)) + '</td><td>Nợ 331 / Có 1121</td><td class="num">' + vnd(ecoAmt) + '</td></tr>';
    }, reduce ? 0 : 600);
  }

  /* ===== form ===== */
  function submitLead(e) {
    e.preventDefault();
    var f = e.target, err = $('#formErr'), ok = $('#formOk'), btn = $('button[type=submit]', f);
    err.hidden = true; ok.hidden = true;
    var d = {}; new FormData(f).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (!d.name) { err.textContent = 'Anh/chị điền giúp họ và tên.'; err.hidden = false; f.name.focus(); return; }
    if (!/^[0-9+ .]{9,15}$/.test(d.phone)) { err.textContent = 'Số điện thoại chưa đúng, anh/chị kiểm tra lại giúp.'; err.hidden = false; f.phone.focus(); return; }
    d.nganh = IND.lb; d.nv = NV ? NV.code : (nvCode || '');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) { d[k] = params.get(k) || ''; });
    d.time = new Date().toISOString(); d.page = location.origin + location.pathname;
    var thanks = function () { f.reset(); ok.textContent = 'Đã nhận đăng ký. ' + (NV ? cap(NV.pro) + ' ' + NV.short : 'Chuyên viên MISA') + ' sẽ gọi lại cho anh/chị trong giờ làm việc.'; ok.hidden = false; };

    if (CFG.formEndpoint) {
      btn.disabled = true; btn.textContent = 'Đang gửi…';
      fetch(CFG.formEndpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
        .then(thanks)
        .catch(function () { err.textContent = 'Chưa gửi được do lỗi mạng. Anh/chị thử lại hoặc nhắn Zalo giúp.'; err.hidden = false; })
        .then(function () { btn.disabled = false; btn.textContent = 'Đăng ký demo'; });
    } else if (NV && NV.email) {
      var body = ['Họ tên: ' + d.name, 'Điện thoại: ' + d.phone, 'Công ty: ' + d.company, 'Lĩnh vực: ' + d.nganh].join('\n');
      location.href = 'mailto:' + NV.email + '?subject=' + encodeURIComponent('Đăng ký demo AMIS Kế toán - ' + d.name) + '&body=' + encodeURIComponent(body);
      ok.textContent = 'Ứng dụng email vừa mở với nội dung điền sẵn, anh/chị bấm Gửi để hoàn tất.'; ok.hidden = false;
    } else {
      err.textContent = 'Form chưa được nối nơi nhận (formEndpoint trong config.js còn trống).'; err.hidden = false;
    }
  }

  /* ===== khởi động ===== */
  var dlg = $('#indDlg');
  $('#indList').innerHTML = INDS.map(function (i) { return '<a href="' + indUrl(i.k) + '" data-k="' + i.k + '"><span aria-hidden="true">' + i.ic + '</span>' + esc(i.lb) + '</a>'; }).join('');
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-ind],[data-close-ind],.asks button,#procTabs button,#modTabs button,#demoTabs button');
    if (!t) { if (e.target === dlg) dlg.close(); return; }
    if (t.matches('[data-open-ind]')) dlg.showModal();
    else if (t.matches('[data-close-ind]')) dlg.close();
    else if (t.matches('.asks button')) ask(t);
    else if (t.matches('#procTabs button')) { flowKey = t.dataset.flow; runFlow(); }
    else if (t.matches('#modTabs button')) renderMod(+t.dataset.mod);
    else if (t.matches('#demoTabs button')) {
      $$('#demoTabs button').forEach(function (b) { b.setAttribute('aria-selected', b === t); });
      $$('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t.dataset.demo; });
    }
  });
  ['rInv', 'rBank', 'rDebt'].forEach(function (id) { $('#' + id).addEventListener('input', calc); });
  $('#procRun').addEventListener('click', runFlow);
  $('#reqOk').addEventListener('click', approve);
  $('#reqReset').addEventListener('click', resetEco);
  $('#leadForm').addEventListener('submit', submitLead);

  applyStaff();
  setIndustry(PAGE_K);
  renderMod(0);
  calc();

  /* chạy quy trình lần đầu khi cuộn tới */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); runFlow(); } }, { threshold: 0.35 });
    io.observe($('#demo .proc'));
  }
})();
