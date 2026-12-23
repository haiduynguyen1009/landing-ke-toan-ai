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
    R = indRng(IND);
    var root = document.documentElement.style;
    root.setProperty('--acc', IND.acc);
    var txt = { ic: IND.ic, lb: IND.lb, h1: IND.h1, lead: IND.lead, co: IND.co, mo: IND.mo, kh: IND.kh, dt: IND.dt, nccCap: cap(IND.ncc), kh1: first(IND.kh), ncc1: first(IND.ncc), mo1: first(IND.mo) };
    $$('[data-i]').forEach(function (e) { e.textContent = txt[e.getAttribute('data-i')] || ''; });
    $('#pains').innerHTML = IND.pains.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    $('#fts').innerHTML = IND.ft.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    FIG = figures(); renderDay(0); renderFlow(); renderAsks(); resetChat(); initNeeds();
  }

  /* ===== bút toán mẫu, dùng ở bảng chọn ngành và màn hình đầu trang ===== */
  function indRng(ind) { return rng(INDS.indexOf(ind) * 7919 + 17); }
  function ledgerRows(ind, r) {
    var buy = amt(r, 2e7, 12e7), sell = amt(r, 3e7, 15e7), acc = ACC_BUY[ind.k] || '156';
    return [
      ['Mua ' + first(ind.mo) + ' theo hóa đơn từ meInvoice', acc, '331', buy],
      ['Thuế GTGT được khấu trừ', '1331', '331', buy * 0.1],
      ['Doanh thu ' + first(ind.kh), '131', '511', sell],
      ['Thu tiền ' + first(ind.kh) + ' qua ngân hàng', '1121', '131', sell * 0.6]
    ];
  }
  /* ===== một ngày của phòng kế toán =====
     Phần tử có data-at="ms" được gắn class "on" sau chừng ấy thời gian: .w là chữ lúc chờ, .f là chữ khi xong */
  var FIG, dayI = 0, dayTimers = [], dayAuto = !reduce, daySeen = false, DAY_MS = 7500;
  var DAY_SIDE = [1, 3, 4, 7];
  function st(at, wait, fin, cls) { return '<span class="d-st ' + (cls || 'ok') + '" data-at="' + at + '"><span class="w">' + wait + '</span><span class="f">' + fin + '</span></span>'; }
  function dRow(a, b, n, s) { return '<li><span><b>' + esc(a) + '</b><small>' + esc(b) + '</small></span><span class="num">' + n + '</span>' + s + '</li>'; }
  function avaSay(at, t) { return '<p class="d-ava" data-at="' + at + '"><b>AVA</b><span>' + t + '</span></p>'; }
  function scenes() {
    var L = ledgerRows(IND, indRng(IND)), r = rng(INDS.indexOf(IND) * 13 + 3);
    var acc = ACC_BUY[IND.k] || '156', mo = IND.mo.split(',').map(function (s) { return s.trim(); }), ncc = cap(first(IND.ncc)), kh = cap(first(IND.kh));
    var item = function (i) { return cap(mo[i % mo.length]); };
    var book = 'Nợ ' + acc + ' / Có 331', eco = amt(r, 8e6, 4e7), inA = amt(r, 1e7, 6e7), inB = amt(r, 6e6, 3e7);
    var tr = function (n) { return num1(n / 1e6) + ' triệu'; };
    var bars = [46, 58, 51, 67, 74, 88];
    return [
      '<h3>Hóa đơn đầu vào sáng nay</h3><ul class="d-list">' +
        dRow(ncc + ' A', item(0), vnd(L[0][3]), st(900, 'AVA đang đọc', book)) +
        dRow(ncc + ' B', item(1), vnd(inA), st(1700, 'AVA đang đọc', book)) +
        dRow(ncc + ' C', item(2), vnd(inB), st(2500, 'AVA đang đọc', book)) +
        dRow(ncc + ' D', item(3), vnd(eco), st(3300, 'AVA đang đọc', 'Thuế suất khác lần trước', 'ask')) +
      '</ul>' + avaSay(4100, 'Em đã lập chứng từ cho 3 hóa đơn. Còn 1 hóa đơn lệch thuế suất, anh/chị xem giúp em trước khi ghi sổ.'),

      '<h3>Sao kê ngân hàng</h3><ul class="d-list">' +
        dRow(kh + ' chuyển khoản', 'Tiền về', '+' + vnd(L[3][3]), st(900, 'Đang tìm chứng từ', 'Khớp công nợ phải thu')) +
        dRow('Chi trả ' + first(IND.ncc), 'Tiền đi', '−' + vnd(inA), st(1700, 'Đang tìm chứng từ', 'Khớp lệnh chi')) +
        dRow('Phí dịch vụ ngân hàng', 'Tiền đi', '−165.000', st(2500, 'Đang tìm chứng từ', 'AVA lập chứng từ mới', 'new')) +
        dRow('Chuyển khoản không ghi nội dung', 'Tiền về', '+' + vnd(inB), st(3300, 'Đang tìm chứng từ', 'Chờ kế toán xác nhận', 'ask')) +
      '</ul>' + avaSay(4100, 'Ba giao dịch đã có chứng từ. Khoản tiền về không ghi nội dung em để riêng, chưa hạch toán.'),

      '<h3>Đề nghị thanh toán</h3><div class="d-two"><div class="phone"><div class="phone-top">AMIS Quy trình<small>Chờ Giám đốc duyệt</small></div><div class="req"><b>Thanh toán ' + esc(first(IND.mo)) + ' cho ' + esc(first(IND.ncc)) + '</b><small>Phòng Mua hàng</small><p class="req-amt">' + vnd(eco) + ' ₫</p><button class="btn btn-acc" type="button" id="reqOk" data-at="3000"><span class="w">Duyệt</span><span class="f">Đã duyệt</span></button></div></div>' +
        '<ul class="d-list">' + dRow('Ủy nhiệm chi UNC00288', 'Nợ 331 / Có 1121', vnd(eco), st(3800, 'Chờ duyệt', 'AVA đã lập', 'new')) + dRow('Lệnh chuyển tiền', 'Ngân hàng điện tử', vnd(eco), st(4400, 'Chờ duyệt', 'Chờ kế toán gửi', 'ask')) + '</ul></div>' +
        avaSay(5000, 'Giám đốc vừa duyệt. Em đã lập ủy nhiệm chi, kế toán kiểm tra rồi gửi ngân hàng.'),

      '<h3>Kết quả tháng này</h3><dl class="d-kpi"><div><dt>Doanh thu</dt><dd>' + tr(FIG.rev) + '</dd></div><div><dt>Lãi gộp</dt><dd>' + tr(FIG.gp) + '</dd></div><div><dt>Nợ quá hạn</dt><dd class="warn">' + tr(FIG.d1 + FIG.d2 + FIG.d3) + '</dd></div></dl>' +
        '<div class="d-bars" data-at="500" aria-hidden="true">' + bars.map(function (b, i) { return '<span><i style="height:' + b + '%"></i>' + (i === 5 ? 'Tháng này' : 'T-' + (5 - i)) + '</span>'; }).join('') + '</div>' +
        avaSay(2400, 'Lãi gộp ' + num1(FIG.gpm * 100) + '%. Số liệu ' + esc(IND.dt) + ' đã sẵn, nợ quá hạn nằm ở ba khách, em soạn sẵn email nhắc nợ.')
    ];
  }
  function renderDay(i) {
    dayI = i; dayTimers.forEach(clearTimeout); dayTimers = [];
    $('#day').classList.toggle('playing', dayAuto && daySeen);
    $('#dayPlay').textContent = dayAuto ? 'Tạm dừng' : 'Tự chạy';
    $$('#dayRail button').forEach(function (b, n) { b.setAttribute('aria-selected', n === i); });
    $$('#appSide li').forEach(function (li, n) { li.className = n === DAY_SIDE[i] ? 'on' : ''; });
    var body = $('#dayBody'); body.innerHTML = scenes()[i];
    $$('[data-at]', body).forEach(function (e) {
      if (reduce) e.classList.add('on'); else dayTimers.push(setTimeout(function () { e.classList.add('on'); }, +e.dataset.at));
    });
    if (dayAuto && daySeen) dayTimers.push(setTimeout(function () { renderDay((dayI + 1) % 4); }, DAY_MS));
  }
  function dayApprove() { /* khách tự bấm Duyệt: dừng tự chạy, làm nốt các bước sau */
    dayAuto = false; dayTimers.forEach(clearTimeout); dayTimers = [];
    $('#day').classList.remove('playing'); $('#dayPlay').textContent = 'Tự chạy';
    $$('#dayBody [data-at]').forEach(function (e, n) { if (n === 0 || reduce) e.classList.add('on'); else dayTimers.push(setTimeout(function () { e.classList.add('on'); }, n * 500)); });
  }

  /* ===== bảng giá ===== */
  var PLANS = window.LP_PLANS || [], planPick = '';
  function initNeeds() {
    var N = window.LP_NEEDS || {}, on = [];
    $$('#needs input').forEach(function (c) { c.checked = (N[c.value] || []).indexOf(IND.k) >= 0; if (c.checked) on.push($('b', c.parentNode).textContent.toLowerCase()); });
    $('#needNote').textContent = on.length ? 'Đã chọn sẵn "' + on.join(', ') + '" theo nghiệp vụ thường gặp của ngành ' + IND.lb + '. Anh/chị bỏ chọn nếu không cần.' : 'Chưa cần mục nào thì gói Standard đã có Trợ lý AI.';
    renderPlans();
  }
  function renderPlans() {
    var need = $$('#needs input:checked').map(function (c) { return c.value; }), best = 0;
    PLANS.forEach(function (p, i) { if (need.indexOf(p.need) >= 0) best = i; });
    planPick = PLANS[best].lb;
    $('#plans').innerHTML = PLANS.map(function (p, i) {
      return '<li class="' + (i === best ? 'best' : i < best ? 'in' : '') + '"><div><b>' + p.lb + '</b>' + (i === best ? '<em>Đủ dùng</em>' : '') + '<small>' + esc(p.add) + '</small></div><p>' + vnd(p.p) + ' ₫<small>mỗi năm</small></p></li>';
    }).join('');
    $('#planCta').textContent = 'Nhận tư vấn gói ' + planPick;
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

  /* ===== chat ===== */
  function figures() { /* số tháng này, dùng chung cho chat và màn hình đầu trang */
    var r = rng(INDS.indexOf(IND) * 31 + 5);
    var rev = amt(r, 12e8, 60e8), gpm = 0.18 + r() * 0.16, gp = rev * gpm;
    var d1 = amt(r, 9e7, 22e7), d2 = amt(r, 5e7, 9e7), d3 = amt(r, 2e7, 5e7);
    var cash = amt(r, 6e8, 25e8), cin = amt(r, 4e8, 12e8), cout = amt(r, 3e8, 10e8);
    var nInv = 20 + Math.floor(r() * 60), nTx = 180 + Math.floor(r() * 300), nMiss = 3 + Math.floor(r() * 6), nSup = 15 + Math.floor(r() * 40);
    return { rev: rev, gpm: gpm, gp: gp, d1: d1, d2: d2, d3: d3, cash: cash, cin: cin, cout: cout, nInv: nInv, nTx: nTx, nMiss: nMiss, nSup: nSup };
  }
  function asks() {
    var kh = first(IND.kh), F = FIG;
    var row = function (a, b, c) { return '<tr><td>' + a + '</td><td' + (c ? ' class="' + c + '"' : '') + '>' + b + '</td></tr>'; };
    var tr = function (n) { return num1(n / 1e6) + ' triệu'; };
    return {
      gd: [
        ['Lãi lỗ ' + IND.dt + ' tháng này thế nào?', 'Kết quả tháng này của ' + esc(IND.co) + ':<table>' + row('Doanh thu', tr(F.rev)) + row('Giá vốn', tr(F.rev - F.gp)) + row('Lãi gộp', tr(F.gp) + ' (' + num1(F.gpm * 100) + '%)') + '</table>Em đã tách sẵn số liệu ' + esc(IND.dt) + ', anh/chị mở báo cáo để xem từng dòng.'],
        [cap(kh) + ' nào đang nợ quá hạn nhiều nhất?', 'Ba khoản quá hạn lớn nhất:<table>' + row(cap(kh) + ' A', vnd(F.d1) + ' ₫, 41 ngày', 'warn') + row(cap(kh) + ' B', vnd(F.d2) + ' ₫, 33 ngày', 'warn') + row(cap(kh) + ' C', vnd(F.d3) + ' ₫, 19 ngày') + '</table>Em soạn sẵn email nhắc nợ cho cả ba, kế toán xem lại rồi gửi.'],
        ['Dòng tiền 30 ngày tới ra sao?', 'Dự báo 30 ngày tới:<table>' + row('Số dư hiện tại', tr(F.cash)) + row('Dự kiến thu', '+' + tr(F.cin)) + row('Dự kiến chi', '−' + tr(F.cout)) + row('Số dư cuối kỳ', tr(F.cash + F.cin - F.cout)) + '</table>Khoản chi lớn nhất là thanh toán cho ' + esc(first(IND.ncc)) + '.']
      ],
      kt: [
        ['Hạch toán hóa đơn ' + first(IND.mo) + ' mới nhận', 'Em đã lấy ' + F.nInv + ' hóa đơn ' + esc(IND.mo) + ' từ meInvoice và lập chứng từ cho ' + (F.nInv - 2) + ' hóa đơn. Còn 2 hóa đơn cần anh/chị xem: một hóa đơn sai thuế suất so với lần mua trước, một hóa đơn có mặt hàng chưa có trong danh mục.'],
        ['Đối chiếu sao kê ngân hàng tháng này', 'Sao kê tháng này có ' + F.nTx + ' giao dịch:<table>' + row('Đã khớp với chứng từ', F.nTx - F.nMiss - 12) + row('Em sinh chứng từ mới', 12) + row('Chưa khớp, cần xem', F.nMiss, 'warn') + '</table>Chứng từ mới đang chờ anh/chị duyệt ghi sổ.'],
        ['Kiểm tra ' + first(IND.ncc) + ' có rủi ro về thuế', 'Em đã kiểm tra mã số thuế của ' + F.nSup + ' ' + esc(first(IND.ncc)) + ' có hóa đơn trong kỳ. Có 1 đơn vị <span class="warn"><b>ngừng hoạt động</b></span> trước ngày xuất hóa đơn, tổng giá trị ' + vnd(F.d3) + ' ₫. Anh/chị nên xem lại trước khi kê khai khấu trừ.']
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

  /* ===== form ===== */
  function submitLead(e) {
    e.preventDefault();
    var f = e.target, err = $('#formErr'), ok = $('#formOk'), btn = $('button[type=submit]', f);
    err.hidden = true; ok.hidden = true;
    var d = {}; new FormData(f).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (!d.name) { err.textContent = 'Anh/chị điền giúp họ và tên.'; err.hidden = false; f.name.focus(); return; }
    if (!/^[0-9+ .]{9,15}$/.test(d.phone)) { err.textContent = 'Số điện thoại chưa đúng, anh/chị kiểm tra lại giúp.'; err.hidden = false; f.phone.focus(); return; }
    d.nganh = IND.lb; d.goi = planPick; d.nv = NV ? NV.code : (nvCode || '');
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
      var body = ['Họ tên: ' + d.name, 'Điện thoại: ' + d.phone, 'Công ty: ' + d.company, 'Lĩnh vực: ' + d.nganh, 'Gói quan tâm: ' + d.goi].join('\n');
      location.href = 'mailto:' + NV.email + '?subject=' + encodeURIComponent('Đăng ký demo AMIS Kế toán - ' + d.name) + '&body=' + encodeURIComponent(body);
      ok.textContent = 'Ứng dụng email vừa mở với nội dung điền sẵn, anh/chị bấm Gửi để hoàn tất.'; ok.hidden = false;
    } else {
      err.textContent = 'Form chưa được nối nơi nhận (formEndpoint trong config.js còn trống).'; err.hidden = false;
    }
  }

  /* ===== bảng chọn lĩnh vực ===== */
  var dlg = $('#indDlg'), GROUPS = window.LP_GROUPS || [], PICK = [], curGrp = null;
  /* bỏ dấu, chỉ giữ chữ và số; đệm khoảng trắng để so theo đầu từ */
  var plain = function (s) { return ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim(); };
  function groupOf(k) { var p = PICK.filter(function (x) { return x.ind.k === k; })[0]; return p ? p.g : null; }
  function initPick() {
    GROUPS.forEach(function (g) {
      g.items.forEach(function (x) { var ind = findInd(x[0]); if (ind) PICK.push({ g: g.g, ind: ind, mt: x[1], name: plain(ind.lb) + ' ', hay: plain(x[1]) + plain(x[2]) + ' ' }); });
    });
    var cards = GROUPS.map(function (g) {
      return '<button type="button" class="grp" data-grp="' + g.g + '"><svg viewBox="0 0 116 64" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + g.art + '</svg><b>' + esc(g.lb) + '</b><small>' + esc(g.vd) + '</small></button>';
    }).join('');
    $('#grpDlg').innerHTML = cards; $('#grpHome').innerHTML = cards;
    $('#chon-nganh').hidden = PAGE_K !== 'sme';
    $('#indAll').href = indUrl('sme');
    var q = $('#indQ'), list = $('#indList');
    q.addEventListener('input', function () { if (plain(q.value).trim()) showList(search(q.value)); else showGroup(curGrp); });
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var a = $('a', list); if (a && plain(q.value).trim()) a.click(); } });
    ['mouseover', 'focusin'].forEach(function (ev) { list.addEventListener(ev, function (e) { var a = e.target.closest('a'); if (a) preview(a.dataset.k); }); });
  }
  function search(s) {
    var q = plain(s), words = q.trim().split(' ');
    /* khớp trọn từ trước, không có mới tính từ đang gõ dở ("xe" không ra "xét nghiệm") */
    var tries = [q + ' ', q];
    for (var i = 0; i < tries.length; i++) {
      var inName = PICK.filter(function (p) { return p.name.indexOf(tries[i]) >= 0; });
      var inHay = PICK.filter(function (p) { return inName.indexOf(p) < 0 && p.hay.indexOf(tries[i]) >= 0; });
      if (inName.length + inHay.length) return inName.concat(inHay);
    }
    return PICK.filter(function (p) { return words.every(function (w) { return (p.name + p.hay).indexOf(' ' + w) >= 0; }); });
  }
  function markGroup(g) { $$('#grpDlg .grp').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.grp === g); }); }
  function showGroup(g) {
    curGrp = g;
    if (!g) { markGroup(null); $('#pick').hidden = true; return; }
    showList(PICK.filter(function (p) { return p.g === g; }));
    markGroup(g);
  }
  function showList(items) {
    markGroup(null);
    $('#pick').hidden = false; $('#indPrev').hidden = !items.length;
    $('#indList').innerHTML = items.map(function (p) {
      return '<a href="' + esc(indUrl(p.ind.k)) + '" data-k="' + p.ind.k + '"' + (p.ind.k === PAGE_K ? ' aria-current="true"' : '') + '><span aria-hidden="true">' + p.ind.ic + '</span><b>' + esc(p.ind.lb) + '</b><small>' + esc(p.mt) + '</small></a>';
    }).join('') || '<p>Chưa có ngành khớp với từ này. Anh/chị thử từ khác, chọn một nhóm ở trên hoặc xem bản chung.</p>';
    if (items.length) preview(items.some(function (p) { return p.ind.k === PAGE_K; }) ? PAGE_K : items[0].ind.k);
  }
  function preview(k) {
    var ind = findInd(k);
    $$('#indList a').forEach(function (a) { a.classList.toggle('on', a.dataset.k === k); });
    $('#indPrev').innerHTML = '<div class="ledger-head"><div><b>Sổ mẫu ngành ' + esc(ind.lb) + '</b><small>' + esc(ind.co) + '</small></div><span class="chip-demo">Minh họa</span></div><table><tbody>' +
      ledgerRows(ind, indRng(ind)).map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + r[1] + '/' + r[2] + '</td><td class="num">' + vnd(r[3]) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="prev-pain"><small>Khó khăn thường gặp</small>' + esc(ind.pains[0]) + '</p>';
  }
  function openPick(g) { $('#indQ').value = ''; showGroup(g); dlg.showModal(); dlg.scrollTop = 0; }

  /* ===== khởi động ===== */
  initPick();
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-ind],[data-close-ind],[data-grp],[data-day],#reqOk,#dayPlay,.asks button,#procTabs button,#demoTabs button');
    if (!t) { if (e.target === dlg) dlg.close(); return; }
    if (t.matches('[data-open-ind]')) openPick(groupOf(IND.k));
    else if (t.matches('[data-close-ind]')) dlg.close();
    else if (t.matches('[data-grp]')) { if (dlg.open) { $('#indQ').value = ''; showGroup(t.dataset.grp); } else openPick(t.dataset.grp); }
    else if (t.matches('[data-day]')) { dayAuto = false; renderDay(+t.dataset.day); }
    else if (t.matches('#reqOk')) { if (!t.classList.contains('on')) dayApprove(); }
    else if (t.matches('#dayPlay')) { dayAuto = !dayAuto; if (dayAuto) renderDay(dayI); else { $('#day').classList.remove('playing'); t.textContent = 'Tự chạy'; dayTimers.forEach(clearTimeout); $$('#dayBody [data-at]').forEach(function (e) { e.classList.add('on'); }); } }
    else if (t.matches('.asks button')) ask(t);
    else if (t.matches('#procTabs button')) { flowKey = t.dataset.flow; runFlow(); }
    else if (t.matches('#demoTabs button')) {
      $$('#demoTabs button').forEach(function (b) { b.setAttribute('aria-selected', b === t); });
      $$('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t.dataset.demo; });
    }
  });
  ['rInv', 'rBank', 'rDebt'].forEach(function (id) { $('#' + id).addEventListener('input', calc); });
  $('#procRun').addEventListener('click', runFlow);
  $('#needs').addEventListener('change', renderPlans);
  $('#leadForm').addEventListener('submit', submitLead);

  applyStaff();
  setIndustry(PAGE_K);
  calc();

  /* chạy quy trình lần đầu khi cuộn tới */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); runFlow(); } }, { threshold: 0.35 });
    io.observe($('#demo .proc'));
    /* màn hình đầu trang chỉ tự chạy khi đang nằm trong khung nhìn */
    new IntersectionObserver(function (en) {
      var v = en[en.length - 1].isIntersecting; if (v === daySeen) return;
      daySeen = v; if (dayAuto) renderDay(dayI);
    }, { threshold: 0.25 }).observe($('#day'));
  }
})();
