/* Burger961: language, cart, menu, order. The menu itself lives in data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.B961;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var track = function (n, p) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: n }, p)); if (window.va) window.va('event', { name: n, data: p }); };
  var src = function (s) { return s || 'img/icon.svg'; };

  /* prices are kept in thousands of LBP */
  var has = function (n) { return n != null && n !== '' && !isNaN(n); };
  var lbp = function (n) { return Math.round(n * 1000).toLocaleString('en-US'); }, usd = function (n) { return '$' + (n * 1000 / (D.info.rate || 89500)).toFixed(2); };
  if (window.LIVE) window.LIVE.money = function (n) { return lbp(n) + ' LBP'; };
  function priceHTML(n, from) {
    if (!has(n)) return tr('Ask us<small>for the price</small>', 'اسألنا<small>عن السعر</small>');
    return (from ? '<em>' + tr('from ', 'من ') + '</em>' : '') + '<bdi>' + lbp(n) + ' <em>LBP</em></bdi><small>' + usd(n) + '</small>';
  }

  /* cart: { "id|option": qty } */
  var cart = get('b961-cart', {}), pick = {};
  var item = function (id) { return D.menu.find(function (m) { return m.id === id; }); };
  var key = function (m) { return m.opts && m.opts.length ? m.id + '|' + (pick[m.id] || 0) : m.id; };
  function line(k) { var a = k.split('|'), m = item(a[0]); if (!m || m.soldout) return null; var o = a[1] != null && m.opts && m.opts[+a[1]]; if (a[1] != null && !o) return null; return { k: k, m: m, q: cart[k], price: o ? o.price : m.price, from: m.from, name: { en: m.name.en + (o ? ' (' + o.en + ')' : ''), ar: tx.call(0, m.name) && (m.name.ar || m.name.en) + (o ? ' (' + (o.ar || o.en) + ')' : '') } }; }
  function lines() { return Object.keys(cart).map(line).filter(Boolean); }
  function sum() { var t = 0, n = 0, open = false; lines().forEach(function (l) { n += l.q; if (has(l.price)) t += l.price * l.q; if (!has(l.price) || l.from) open = true; }); return { t: t, n: n, open: open }; }
  function set(k, q) { if (q > 0) cart[k] = Math.min(q, 50); else delete cart[k]; put('b961-cart', cart); counts(true); }

  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>', MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16"/></svg>';
  function qty(k, n) {
    if (!n) return '<div class="qb z" data-k="' + k + '"><button type="button" data-q="1" aria-label="' + esc(tr('Add ', 'زيد ') + tx(item(k.split('|')[0]).name)) + '"><span class="tx">' + tr('Add', 'زيد') + '</span>' + PLUS + '</button></div>';
    return '<div class="qb" data-k="' + k + '"><button type="button" data-q="-1" aria-label="' + tr('Remove one', 'نقّص واحد') + '">' + MINUS + '</button><b>' + n + '</b><button type="button" data-q="1" aria-label="' + tr('Add one', 'زيد واحد') + '">' + PLUS + '</button></div>';
  }
  function card(m, cls) {
    var k = key(m), op = m.opts && m.opts.length ? m.opts : null, p = op ? op[pick[m.id] || 0].price : m.price;
    return '<article class="it' + (m.soldout ? ' so' : '') + (cls || '') + '" data-id="' + m.id + '"><div class="ph"><img src="' + esc(src(m.img)) + '" alt="' + esc(tx(m.name)) + '" loading="lazy" width="640" height="640"></div><div class="bd"><h3>' + esc(tx(m.name)) + '</h3>' + (tx(m.desc) ? '<p>' + esc(tx(m.desc)) + '</p>' : '') +
      (op ? '<div class="ops">' + op.map(function (o, i) { return '<button type="button" data-o="' + i + '" class="' + (i === (pick[m.id] || 0) ? 'on' : '') + '" aria-pressed="' + (i === (pick[m.id] || 0)) + '">' + esc(tx(o)) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ft"><div class="pr">' + priceHTML(p, m.from) + '</div>' + (m.soldout ? '<span class="sold">' + tr('Sold out', 'خلص') + '</span>' : qty(k, cart[k] || 0)) + '</div></div></article>';
  }
  function redraw(id) { $$('.it[data-id="' + id + '"]').forEach(function (e) { var w = e.classList.contains('wide') ? ' wide' : '', t = document.createElement('div'); t.innerHTML = card(item(id), w); $('.bd', e).replaceWith($('.bd', t)); }); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'), o = e.target.closest('[data-o]'), a = e.target.closest('[data-add]');
    if (o) { var id = o.closest('.it').dataset.id; pick[id] = +o.dataset.o; return redraw(id); }
    if (a) { var m = item(a.dataset.add); if (!m) return; var kk = key(m); set(kk, (cart[kk] || 0) + 1); fly(a.closest('article,.feast') || a); said(m); redraw(m.id); if ($('#oform')) order(); return; }
    if (!b) return;
    var k = b.closest('.qb').dataset.k, d = +b.dataset.q, l = item(k.split('|')[0]), it = b.closest('.it');
    set(k, (cart[k] || 0) + d);
    if (d > 0) { track('add_to_cart', { item: l.name.en }); said(l); }
    if (it) { if (d > 0) fly(it); redraw(l.id); var q = $('.qb', it); q.classList.add('ok'); var f = $('[data-q="' + d + '"]', q) || $('button', q); f.focus({ preventScroll: true }); }
    else if ($('#oform')) { var ln = b.closest('.ln'); if (!cart[k] && ln && !RM) { ln.classList.add('go'); setTimeout(order, 230); } else order(); }
  });
  function said(m) { $('#say').textContent = tx(m.name) + tr(' added', ' انزاد'); }
  function fly(from) {
    var im = $('img', from), c = $('#cart'); if (!im || !c || RM) return;
    var a = im.getBoundingClientRect(), z = c.getBoundingClientRect(), s = Math.min(a.width, a.height, 170), f = im.cloneNode();
    f.className = 'fly'; f.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (a.left + a.width / 2 - s / 2) + 'px;top:' + (Math.max(a.top, 0) + a.height / 2 - s / 2) + 'px'; document.body.appendChild(f);
    var x = z.left + z.width / 2 - (a.left + a.width / 2), y = z.top + z.height / 2 - (Math.max(a.top, 0) + a.height / 2);
    f.animate([{ transform: 'none' }, { transform: 'translate(' + x * .5 + 'px,' + (y * .5 - 60) + 'px) scale(.6)', offset: .5 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(.12)', opacity: .5 }], { duration: 560, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () { f.remove(); c.classList.remove('bump'); c.offsetWidth; c.classList.add('bump'); };
  }

  /* the bar's little burger gets one more patty per item, up to 4 */
  function stack(n) {
    n = Math.max(1, Math.min(4, n)); var h = '', y = 34;
    h += '<path fill="currentColor" d="M2 ' + y + 'h30v1.500a4.500 4.500 0 0 1-4.500 4.500h-21a4.500 4.500 0 0 1-4.500-4.500z"/>';
    for (var i = 0; i < n; i++) { y -= 6.5; h += '<rect fill="#c40000" x="1" y="' + (y + .5) + '" width="32" height="4.500" rx="2.200"/>'; }
    return '<svg class="stk" viewBox="0 0 34 40" aria-hidden="true">' + h + '<path fill="currentColor" d="M2 ' + (y - 1) + 'c0-7 6.500-10.500 15-10.500s15 3.500 15 10.500z"/></svg>';
  }
  function counts(b) {
    var s = sum(), c = $('#cn'), bar = $('#bar'); if (!c) return;
    c.textContent = s.n; c.classList.toggle('on', s.n > 0);
    if (bar) {
      bar.href = s.n ? 'order.html' : 'menu.html';
      bar.innerHTML = s.n ? stack(s.n) + '<span>' + tr('View order', 'شوف طلبك') + '</span><b><bdi>' + lbp(s.t) + (s.open ? '+' : '') + ' LBP</bdi></b>' : '<span>' + tr('Start your order', 'ابدأ طلبك') + '</span>';
    }
    if (b) scene();
  }

  /* opening hours, Beirut time */
  var hr = function (h) { h = h % 24; return (h % 12 || 12) + tr(h < 12 ? ' AM' : ' PM', h < 12 ? ' الصبح' : h < 18 ? ' الظهر' : ' بالليل'); };
  function status() {
    var W = D.info.hours || { open: 13, close: 23 }, h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: '2-digit', hour12: false }).format(new Date()) % 24;
    var shut = D.info.closed && D.info.closed.on, op = !shut && (W.close > W.open ? h >= W.open && h < W.close : h >= W.open || h < W.close);
    $$('[data-st]').forEach(function (s) { s.classList.toggle('op', op); s.lastElementChild.textContent = op ? tr('Open now', 'فاتحين هلّق') : shut ? tr('Closed today', 'مسكّرين اليوم') : tr('Closed now, we open at ', 'مسكّرين هلّق، منفتح الساعة ') + hr(W.open); });
    $$('[data-hours]').forEach(function (e) { e.textContent = tr('Open every day, ' + hr(W.open) + ' to ' + hr(W.close), 'فاتحين كل يوم من ' + hr(W.open) + ' لـ ' + hr(W.close)); });
    var c = $('#clo'); if (c) c.textContent = op ? '' : shut ? tr('We’re closed today.', 'مسكّرين اليوم.') : tr('We’re closed right now and open at ', 'مسكّرين هلّق ومنفتح الساعة ') + hr(W.open) + '.';
    return op;
  }

  /* pages */
  var WAN = function () { var w = String(D.info.wa || '').replace(/\D/g, ''); return w.length <= 8 ? '961' + w.replace(/^0/, '') : w; };
  var byCat = function (c) { return D.menu.filter(function (m) { return m.cat === c && !m.hidden; }); };
  var low = function (c) { var a = []; byCat(c).forEach(function (m) { (m.opts && m.opts.length ? m.opts : [m]).forEach(function (o) { if (has(o.price)) a.push(+o.price); }); }); return a.length ? Math.min.apply(0, a) : null; };
  function home() {
    if (!$('#rail')) return;
    var best = D.menu.filter(function (m) { return m.best && !m.soldout; }); if (!best.length) best = byCat('burgers');
    $('#rail').innerHTML = best.map(function (m) { return card(m); }).join('');
    var f = item('feast'), e = item('escalope'), l = item('leb'), box = $('#feast'); box.hidden = !f || f.soldout;
    if (f) {
      var save = e && l && has(f.price) && +f.price < +e.price + 2 * l.price;
      box.innerHTML = '<div class="im sc"><img src="' + esc(src(f.img)) + '" alt="' + esc(tx(f.name)) + '" loading="lazy" width="1071" height="913"></div><div class="rv"><h2>' + esc(tx(f.name)) + '</h2><p>' + esc(tx(f.desc)) + (save ? ' ' + tr('Costs less than the three burgers on their own.', 'أرخص من التلات برغر لحالن.') : '') + '</p><div class="big"><bdi>' + lbp(f.price) + ' LBP</bdi><small>' + usd(f.price) + '</small></div><button class="btn" type="button" data-add="feast"><span>' + tr('Add the combo', 'زيد الكومبو') + '</span></button></div>';
    }
    var face = { tawook: 'tawook-markouk', kafta: 'kafta-harra', sandwiches: 'cheese-fries', platters: 'plate-tawook', diet: 'diet-kafta', fries: 'fries-box' };
    $('#tiles').innerHTML = D.cats.filter(function (c) { return ['burgers', 'combo', 'drinks'].indexOf(c.id) < 0 && byCat(c.id).length; }).slice(0, 6).map(function (c, i) {
      var m = (face[c.id] && item(face[c.id])) || byCat(c.id)[0], p = low(c.id);
      return '<a class="rv" style="--i:' + (i % 3) + '" href="menu.html#' + c.id + '"><img src="' + esc(src(m.img)) + '" alt="" loading="lazy" width="640" height="640"><span>' + esc(tx(c)) + (p ? '<small>' + tr('from ', 'من ') + '<bdi>' + lbp(p) + ' LBP</bdi></small>' : '') + '</span></a>';
    }).join('');
  }
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064b-\u0652]/g, ''); };
  function menu() {
    var L = $('#list'); if (!L) return;
    var q = norm($('#q').value.trim()), show = D.cats.map(function (c) { return { c: c, m: byCat(c.id).filter(function (m) { return !q || norm([m.name.en, m.name.ar, m.desc && m.desc.en, m.desc && m.desc.ar, c.en, c.ar].join(' ')).indexOf(q) > -1; }) }; }).filter(function (x) { return x.m.length; });
    $('#none').hidden = !!show.length;
    $('#tabs div').innerHTML = show.map(function (x, i) { return '<a href="#' + x.c.id + '" class="' + (i ? '' : 'on') + '">' + esc(tx(x.c)) + '</a>'; }).join('');
    L.innerHTML = show.map(function (x) { return '<section id="' + x.c.id + '"><h2 class="rv">' + esc(tx(x.c)) + '</h2><div class="grid">' + x.m.map(function (m, i) { return card(m, ' rv" style="--i:' + (i % 4)).replace('" style="--i:' + (i % 4) + '"', (x.c.id === 'combo' ? ' wide' : '') + '" style="--i:' + (i % 4) + '"'); }).join('') + '</div></section>'; }).join('');
  }
  var lockTab = 0;
  function tabs() {
    var T = $('#tabs'); if (!T || lockTab > Date.now()) return;
    var cur = null; $$('#list section').forEach(function (s) { if (s.getBoundingClientRect().top < 190) cur = s.id; });
    var A = $$('#list section'); if (A.length && scrollY + innerHeight > A[A.length - 1].getBoundingClientRect().bottom + scrollY - 40) cur = A[A.length - 1].id;
    mark(cur);
  }
  function mark(id) {
    $$('#tabs a').forEach(function (a, i) { var on = id ? a.getAttribute('href') === '#' + id : !i; if (on !== a.classList.contains('on')) { a.classList.toggle('on', on); if (on) { var p = a.parentNode; p.scrollTo({ left: a.offsetLeft - p.offsetLeft - (p.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' }); } } });
  }
  function table() {
    var t = $('#tbl'); if (!t) return;
    t.innerHTML = D.cats.map(function (c) { var m = byCat(c.id); return m.length ? '<section><h2 class="rv">' + esc(tx(c)) + '</h2>' + m.map(function (x) {
      var pr = x.opts && x.opts.length ? x.opts.map(function (o) { return '<div><em>' + esc(tx(o)) + '</em> <bdi>' + lbp(o.price) + '</bdi></div>'; }).join('') : has(x.price) ? priceHTML(x.price, x.from) : '';
      return '<div class="tr rv"><img src="' + esc(src(x.img)) + '" alt="" loading="lazy" width="86" height="86"><div><h3>' + esc(tx(x.name)) + '</h3>' + (tx(x.desc) ? '<p>' + esc(tx(x.desc)) + '</p>' : '') + (x.soldout ? '<p><b>' + tr('Sold out', 'خلص') + '</b></p>' : '') + '</div><div class="pr">' + pr + '</div></div>'; }).join('') + '</section>' : ''; }).join('');
  }
  function order() {
    var F = $('#oform'); if (!F) return;
    var s = sum(); F.hidden = !s.n; $('#empty').hidden = !!s.n; if (!s.n) return;
    $('#lines').innerHTML = lines().map(function (l) { return '<div class="ln"><img src="' + esc(src(l.m.img)) + '" alt=""><div><b>' + esc(tx(l.name)) + '</b><small>' + (has(l.price) ? (l.from ? tr('from ', 'من ') : '') + '<bdi>' + lbp(l.price * l.q) + ' LBP</bdi>' : tr('Price on WhatsApp', 'السعر عالواتساب')) + '</small></div>' + qty(l.k, l.q) + '</div>'; }).join('');
    var add = ['fries-cup', 'pepsi', '7up', 'ayran'].map(item).filter(function (m) { return m && !m.soldout && !cart[m.id]; });
    $('#more').innerHTML = add.length ? '<p>' + tr('Add something?', 'بدّك تزيد شي؟') + '</p><div>' + add.map(function (m) { return '<button type="button" data-add="' + m.id + '">' + esc(tx(m.name)) + ' <bdi>+' + lbp(m.price) + '</bdi></button>'; }).join('') + '</div>' : '';
    $('#total').innerHTML = '<bdi>' + lbp(s.t) + (s.open ? '+' : '') + ' LBP</bdi><small><bdi>' + usd(s.t) + (s.open ? '+' : '') + '</bdi></small>';
    $('#tnote').textContent = s.open ? tr('One of your items depends on the size or needs a price. We confirm the total on WhatsApp.', 'في صنف سعره حسب الحجم أو بدّه تأكيد. منأكّدلك المجموع عالواتساب.') : '';
    var del = F.t.value === 'delivery'; $('#af').hidden = $('#dn').hidden = !del;
  }
  function form() {
    var F = $('#oform'); if (!F) return; var me = get('b961-me', {});
    if (me.n) F.n.value = me.n; if (me.a) F.a.value = me.a; if (me.t) F.t.value = me.t;
    $$('[name=t]', F).forEach(function (r) { r.onchange = order; });
    F.onsubmit = function (e) {
      e.preventDefault(); var del = F.t.value === 'delivery', n = F.n.value.trim(), a = F.a.value.trim(), er = $('#err'); er.textContent = '';
      if (!n) { er.textContent = tr('Write your name so we know whose order it is.', 'اكتب اسمك لنعرف الطلب لمين.'); return F.n.focus(); }
      if (del && !a) { er.textContent = tr('Write your address so we can deliver.', 'اكتب عنوانك لنوصّلك.'); return F.a.focus(); }
      put('b961-me', { n: n, a: a, t: F.t.value }); var s = sum();
      var m = [tr('Hi Burger961! My order:', 'مرحبا Burger961! طلبي:'), ''].concat(lines().map(function (l) { return l.q + ' x ' + tx(l.name) + ': ' + (has(l.price) ? (l.from ? tr('from ', 'من ') : '') + lbp(l.price * l.q) + ' LBP' : tr('price?', 'السعر؟')); }),
        ['', tr('Total: ', 'المجموع: ') + lbp(s.t) + (s.open ? '+' : '') + ' LBP (' + usd(s.t) + (s.open ? '+' : '') + ')', del ? tr('Delivery to: ', 'توصيل لـ: ') + a : tr('Pickup', 'استلام'), tr('Name: ', 'الاسم: ') + n], F.o.value.trim() ? [tr('Notes: ', 'ملاحظات: ') + F.o.value.trim()] : []).join('\n');
      track('send_order', { total: s.t, items: s.n }); var b = $('.send span', F), t = b.textContent; b.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...');
      window.open('https://wa.me/' + WAN() + '?text=' + encodeURIComponent(m), '_blank') || (location.href = 'https://wa.me/' + WAN() + '?text=' + encodeURIComponent(m));
      setTimeout(function () { b.textContent = t; }, 2500);
    };
  }

  function paint() {
    var k = ar() ? 'ar' : 'en', A = ar() ? 'phAr' : 'phEn';
    $$('[data-en]').forEach(function (e) { e.textContent = e.dataset[k]; });
    $$('[data-ph-en]').forEach(function (e) { e.placeholder = e.dataset[A]; });
    $('#lang').textContent = ar() ? 'EN' : 'عربي';
    $$('[data-from]').forEach(function (e) { var p = low(e.dataset.from); e.textContent = p ? e.dataset[ar() ? 'preAr' : 'preEn'] + '\u2066' + lbp(p) + ' LBP (' + usd(p) + ')\u2069' : ''; });
    $$('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + WAN() + '?text=' + encodeURIComponent(tr('Hi Burger961! ', 'مرحبا Burger961! ')); });
    $$('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + D.info.insta + '/'; var s = $('span[dir]', a); if (s) s.textContent = '@' + D.info.insta; });
    $$('[data-map]').forEach(function (a) { a.closest('li').hidden = !D.info.addr; if (D.info.addr) { $('span', a).textContent = tx(D.info.addr); a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.info.map || D.info.addr.ar); } });
    $$('[data-phonetxt]').forEach(function (e) { e.textContent = D.info.phone; e.closest('a').href = 'tel:+961' + String(D.info.phone).replace(/\D/g, '').replace(/^(961|0)/, ''); });
    home(); menu(); table(); order(); counts(); status(); watch();
  }

  /* language: the two buns close, the page flips, they open */
  var bite = $('#bite');
  function shut(then) { if (RM) return then(); bite.classList.add('go'); bite.offsetWidth; bite.classList.add('cl'); setTimeout(then, 460); }
  function open_() { H.classList.remove('bt'); bite.classList.add('go', 'cl'); bite.offsetWidth; setTimeout(function () { bite.classList.remove('cl'); }, 120); setTimeout(function () { bite.classList.remove('go'); }, 620); }
  $('#lang').onclick = function () { shut(function () { var a = !ar(); H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; try { localStorage.setItem('b961-lang', H.lang); } catch (e) {} paint(); aim(); scene(); if (!RM) setTimeout(open_, 120); }); };
  /* and between pages */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || a.target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var u = new URL(a.href, location.href); if (u.origin !== location.origin || !/^https?:/.test(u.protocol)) return; toggle(false);
    if (u.pathname === location.pathname && u.search === location.search) { if (u.hash && a.closest('#tabs')) { lockTab = Date.now() + 1100; mark(u.hash.slice(1)); } return; }
    if (RM) return; e.preventDefault(); try { sessionStorage.setItem('b961-bite', '1'); } catch (x) {} shut(function () { location.href = a.href; });
  });
  addEventListener('pageshow', function (e) { try { sessionStorage.removeItem('b961-bite'); } catch (x) {} if (e.persisted) { bite.classList.remove('go', 'cl'); H.classList.remove('bt'); cart = get('b961-cart', {}); paint(); } });
  if (H.classList.contains('bt')) open_();

  /* phone menu */
  var mob = $('#mob'), brg = $('#brg');
  function toggle(on) { if (!mob || H.classList.contains('mo') === on) return; if (on) { mob.hidden = false; mob.offsetWidth; } H.classList.toggle('mo', on); brg.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; if (!on) setTimeout(function () { if (!H.classList.contains('mo')) mob.hidden = true; }, 460); }
  if (brg) brg.onclick = function () { toggle(!H.classList.contains('mo')); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  /* scroll: the burger comes apart and the patty becomes the next section */
  var hero = $('#hero'), copy = $('#copy'), hd = $('#hd'), bar = $('#bar'), B = hero && { w: $('#lgW'), d: $('#lgD'), top: $('#lgT'), bot: $('#lgB') };
  var cl = function (v) { return Math.max(0, Math.min(1, v)); }, sm = function (v) { return v * v * (3 - 2 * v); };
  var mid = { x: 0, y: 0 };
  /* the page dives into the stem of the E, so bring that point to the middle of the screen */
  function aim() { if (!B) return; B.w.style.transform = 'none'; B.w.style.transformOrigin = '72.7% 50%'; var r = B.w.getBoundingClientRect(), t = hero.firstElementChild.getBoundingClientRect(); mid.x = innerWidth / 2 - (r.left + r.width * .727); mid.y = innerHeight / 2 - (r.top - t.top + r.height / 2); }
  function scene() {
    var vh = innerHeight, y = scrollY, n = Object.keys(cart).length;
    if (bar) bar.classList.toggle('on', hero ? (n ? y > vh * .2 : y > vh * .7) && y + vh < document.body.scrollHeight - 200 : n > 0);
    if (bar) bar.classList.toggle('none0', !n);
    tabs(); if (!hero) return;
    $('.wa').classList.toggle('on', y > vh * .7);
    hd.classList.toggle('on', RM ? y > 20 : y > (hero.offsetHeight - vh) * .34);
    if (RM) return;
    var p = cl(y / ((hero.offsetHeight - vh) * .56)), o = sm(cl(p / .6)), z = cl((p - .26) / .7); z = z * z;
    B.top.style.transform = 'translateY(' + (-o * 85) + 'vh) rotate(' + (-o * 10) + 'deg)';
    B.bot.style.transform = 'translateY(' + (o * 95) + 'vh) rotate(' + (o * 7) + 'deg)';
    B.d.style.transform = 'translate(' + (o * 105) + 'vw,' + (o * 6) + 'vh) rotate(' + (o * 9) + 'deg)';
    var g = sm(cl((p - .12) / .6)); B.w.style.transform = p ? 'translate(' + mid.x * g + 'px,' + mid.y * g + 'px) scale(' + (1 + z * 70) + ')' : 'none'; B.w.style.zIndex = z > 0 ? 4 : 1;
    copy.style.opacity = 1 - cl(p / .28); copy.style.transform = 'translateY(' + (p * 60) + 'px)'; copy.style.visibility = p > .3 ? 'hidden' : '';
  }
  var tk = 0; function on() { if (!tk) { tk = 1; requestAnimationFrame(function () { tk = 0; scene(); }); } }
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', function () { aim(); on(); });

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -4% 0px' });
  function watch() { $$('.rv:not(.on),.sc:not(.on),#side:not(.on)').forEach(function (e) { io.observe(e); }); }

  var rail = $('#rail'); if (rail) { var go = function (d) { rail.scrollBy({ left: d * (ar() ? -1 : 1) * 390, behavior: 'smooth' }); }; $('#pv').onclick = function () { go(-1); }; $('#nx').onclick = function () { go(1); }; }
  if ($('#q')) $('#q').oninput = function () { menu(); $$('#list .rv').forEach(function (e) { e.classList.add('on'); }); };
  $$('[data-wa]').forEach(function (a) { a.addEventListener('click', function () { track('whatsapp_click'); }); });
  addEventListener('lv:data', function () { D = window.B961; paint(); scene(); });
  form(); paint(); aim(); scene(); setInterval(status, 60000);
  if (location.hash && $('#list')) { var t = document.getElementById(location.hash.slice(1)); if (t) { t.scrollIntoView({ behavior: 'instant' }); } }
})();
