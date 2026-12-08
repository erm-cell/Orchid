(function () {
  'use strict';
  var CFG = window.PO_CONFIG || {};
  var PRODUCTS = window.PO_PRODUCTS || [];
  var LANG = document.documentElement.lang === 'id' ? 'id' : 'en';
  var PAGE = document.body.getAttribute('data-page');
  var LINKS = LANG === 'id'
    ? { home: 'id.html', shop: 'id-shop.html', checkout: 'id-checkout.html', legal: 'id-legal.html' }
    : { home: 'index.html', shop: 'shop.html', checkout: 'checkout.html', legal: 'legal.html' };

  var T = {
    en: {
      add: 'Add to cart', added: 'Added', out: 'Out of stock', sku: 'SKU',
      emptyShopT: 'Our collection is being updated', emptyShopP: 'Ask us on WhatsApp what is available now.',
      emptyWa: 'Ask on WhatsApp', noMatch: 'No products match your search.',
      cartT: 'Your cart', cartEmpty: 'Your cart is empty.', continueShop: 'Continue shopping', checkout: 'Checkout',
      subtotal: 'Subtotal', remove: 'Remove', qty: 'Quantity', close: 'Close', inc: 'Increase', dec: 'Decrease',
      shipNote: 'Shipping is confirmed on WhatsApp after you send your invoice.',
      coEmptyT: 'Your cart is empty', coEmptyP: 'Add some orchids first.', goShop: 'Go to shop',
      detailsT: 'Your details', name: 'Full name', email: 'Email', phone: 'WhatsApp number', phoneHint: 'With country code, e.g. +62 819 1234 5678',
      country: 'Country', address: 'Street address', city: 'City', region: 'Province / State', postal: 'Postal code', notes: 'Notes (optional)',
      summaryT: 'Order summary', total: 'Total (excl. shipping)', place: 'Place order and get invoice',
      invoice: 'Invoice', invNo: 'Invoice no.', date: 'Date', billTo: 'Bill to', shipTo: 'Ship to', item: 'Item', qtyShort: 'Qty', price: 'Price', amount: 'Amount',
      unpaid: 'UNPAID', shipTbc: 'Shipping cost: to be confirmed on WhatsApp',
      payT: 'How to pay', payNone: 'Payment details will be sent to you on WhatsApp after we confirm your order.',
      acct: 'Account', holder: 'Name', payLink: 'Pay online',
      nextT: 'What to do next',
      n1: 'Send your invoice on WhatsApp', n1b: 'Send invoice to WhatsApp',
      n2: 'Pay using the details above',
      n3: 'Send your payment receipt', n3b: 'Send payment receipt on WhatsApp', n3h: 'WhatsApp opens with a message ready. Attach your receipt screenshot or photo before sending.',
      print: 'Print / save as PDF', newOrder: 'Start a new order',
      saved: 'Your order is not final until you send the invoice on WhatsApp.',
      waInv: 'Hello Pelangi Orchid, I would like to order. Here is my invoice.',
      waRec: 'Hello Pelangi Orchid, here is my payment receipt (attached) for invoice ',
      optional: '(optional)', addAria: 'Add %s to cart', consent: 'I have read the {t}, {r} and {p}. I understand my details are sent to Pelangi Orchid on WhatsApp to process my order.',
      lTerms: 'Terms & Conditions', lRefund: 'Refund Policy', lPrivacy: 'Privacy Policy'
    },
    id: {
      add: 'Masukkan keranjang', added: 'Ditambahkan', out: 'Stok habis', sku: 'SKU',
      emptyShopT: 'Koleksi sedang diperbarui', emptyShopP: 'Tanyakan lewat WhatsApp anggrek yang tersedia sekarang.',
      emptyWa: 'Tanya via WhatsApp', noMatch: 'Tidak ada produk yang cocok.',
      cartT: 'Keranjang Anda', cartEmpty: 'Keranjang masih kosong.', continueShop: 'Lanjut belanja', checkout: 'Checkout',
      subtotal: 'Subtotal', remove: 'Hapus', qty: 'Jumlah', close: 'Tutup', inc: 'Tambah', dec: 'Kurangi',
      shipNote: 'Ongkir dikonfirmasi lewat WhatsApp setelah Anda mengirim invoice.',
      coEmptyT: 'Keranjang masih kosong', coEmptyP: 'Tambahkan anggrek dulu.', goShop: 'Ke toko',
      detailsT: 'Data Anda', name: 'Nama lengkap', email: 'Email', phone: 'Nomor WhatsApp', phoneHint: 'Dengan kode negara, mis. +62 819 1234 5678',
      country: 'Negara', address: 'Alamat lengkap', city: 'Kota', region: 'Provinsi', postal: 'Kode pos', notes: 'Catatan (opsional)',
      summaryT: 'Ringkasan pesanan', total: 'Total (belum termasuk ongkir)', place: 'Buat pesanan dan dapatkan invoice',
      invoice: 'Invoice', invNo: 'No. invoice', date: 'Tanggal', billTo: 'Tagihan untuk', shipTo: 'Kirim ke', item: 'Barang', qtyShort: 'Jml', price: 'Harga', amount: 'Jumlah',
      unpaid: 'BELUM DIBAYAR', shipTbc: 'Ongkir: dikonfirmasi lewat WhatsApp',
      payT: 'Cara bayar', payNone: 'Data pembayaran akan dikirim lewat WhatsApp setelah kami konfirmasi pesanan.',
      acct: 'Rekening', holder: 'Atas nama', payLink: 'Bayar online',
      nextT: 'Langkah berikutnya',
      n1: 'Kirim invoice lewat WhatsApp', n1b: 'Kirim invoice ke WhatsApp',
      n2: 'Bayar sesuai data di atas',
      n3: 'Kirim bukti bayar', n3b: 'Kirim bukti bayar di WhatsApp', n3h: 'WhatsApp terbuka dengan pesan siap kirim. Lampirkan screenshot atau foto bukti bayar sebelum mengirim.',
      print: 'Cetak / simpan PDF', newOrder: 'Buat pesanan baru',
      saved: 'Pesanan belum final sebelum invoice dikirim lewat WhatsApp.',
      waInv: 'Halo Pelangi Orchid, saya mau memesan. Berikut invoice saya.',
      waRec: 'Halo Pelangi Orchid, ini bukti bayar saya (terlampir) untuk invoice ',
      optional: '(opsional)', addAria: 'Masukkan %s ke keranjang', consent: 'Saya sudah membaca {t}, {r}, dan {p}. Saya paham data saya dikirim ke Pelangi Orchid lewat WhatsApp untuk memproses pesanan.',
      lTerms: 'Syarat & Ketentuan', lRefund: 'Kebijakan Pengembalian Dana', lPrivacy: 'Kebijakan Privasi'
    }
  }[LANG];

  // ---------- helpers ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function loc(o) { return o && typeof o === 'object' ? (o[LANG] || o.en || '') : (o || ''); }
  var nf;
  try { nf = new Intl.NumberFormat(LANG === 'id' ? 'id-ID' : 'en-US', { style: 'currency', currency: CFG.currency || 'IDR', maximumFractionDigits: 0 }); } catch (e) { nf = null; }
  function money(n) { return nf ? nf.format(n) : (CFG.currency || 'IDR') + ' ' + n; }
  function st(k) { return k === 'po_last' ? sessionStorage : localStorage; } // invoice holds personal data: tab-only
  function store(k, v) { try { if (v === undefined) { return JSON.parse(st(k).getItem(k)); } if (v === null) { st(k).removeItem(k); } else { st(k).setItem(k, JSON.stringify(v)); } } catch (e) { return null; } }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function wa(text) { return 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(text); }

  // ---------- cart ----------
  function getCart() { var c = store('po_cart') || {}; var clean = {}; Object.keys(c).forEach(function (id) { if (byId(id) && c[id] > 0) clean[id] = c[id]; }); return clean; }
  function setCart(c) { store('po_cart', c); updateCart(); }
  function addToCart(id) { var c = getCart(); c[id] = Math.min((c[id] || 0) + 1, 99); setCart(c); }
  function setQty(id, q) { var c = getCart(); if (q <= 0) delete c[id]; else c[id] = Math.min(q, 99); setCart(c); }
  function lines() { var c = getCart(); return Object.keys(c).map(function (id) { var p = byId(id); return { p: p, qty: c[id], amt: p.price * c[id] }; }); }
  function totals() { var l = lines(); return { lines: l, count: l.reduce(function (a, x) { return a + x.qty; }, 0), sub: l.reduce(function (a, x) { return a + x.amt; }, 0) }; }

  var drawer, overlay;
  function buildDrawer() {
    overlay = document.createElement('div'); overlay.className = 'overlay'; overlay.hidden = true;
    drawer = document.createElement('aside'); drawer.className = 'drawer'; drawer.setAttribute('aria-label', T.cartT); drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.hidden = true;
    document.body.appendChild(overlay); document.body.appendChild(drawer);
    overlay.addEventListener('click', closeCart);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) closeCart(); });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll('button, a[href]'); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    drawer.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var id = b.getAttribute('data-id'), act = b.getAttribute('data-act'), c = getCart();
      if (act === 'close') closeCart();
      if (act === 'inc') setQty(id, (c[id] || 0) + 1);
      if (act === 'dec') setQty(id, (c[id] || 0) - 1);
      if (act === 'rm') setQty(id, 0);
    });
  }
  var lastFocus;
  function openCart() { lastFocus = document.activeElement; renderDrawer(); overlay.hidden = false; drawer.hidden = false; document.body.classList.add('lock'); var b = $('[data-act=close]', drawer); if (b) b.focus(); }
  function closeCart() { overlay.hidden = true; drawer.hidden = true; document.body.classList.remove('lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function renderDrawer() {
    var fa = document.activeElement, key = fa && fa.getAttribute && fa.getAttribute('data-act') ? fa.getAttribute('data-act') + '|' + fa.getAttribute('data-id') : null;
    var t = totals(), h = '<div class="drawer-head"><h2>' + esc(T.cartT) + '</h2><button type="button" class="icon-btn" data-act="close" aria-label="' + esc(T.close) + '">&times;</button></div>';
    if (!t.lines.length) {
      h += '<div class="drawer-body empty"><p>' + esc(T.cartEmpty) + '</p><a class="btn btn-primary" href="' + LINKS.shop + '">' + esc(T.continueShop) + '</a></div>';
    } else {
      h += '<ul class="drawer-body lines">' + t.lines.map(function (x) {
        return '<li><img src="' + esc(x.p.image || 'orchid.svg') + '" alt="' + esc(loc(x.p.name)) + '" width="64" height="64">' +
          '<div><strong>' + esc(loc(x.p.name)) + '</strong><span class="muted">' + money(x.p.price) + '</span>' +
          '<div class="qty"><button type="button" class="icon-btn" data-act="dec" data-id="' + esc(x.p.id) + '" aria-label="' + esc(T.dec + ': ' + loc(x.p.name)) + '">&minus;</button><span aria-label="' + esc(T.qty) + '">' + x.qty + '</span><button type="button" class="icon-btn" data-act="inc" data-id="' + esc(x.p.id) + '" aria-label="' + esc(T.inc + ': ' + loc(x.p.name)) + '">+</button>' +
          '<button type="button" class="link-btn" data-act="rm" data-id="' + esc(x.p.id) + '" aria-label="' + esc(T.remove + ': ' + loc(x.p.name)) + '">' + esc(T.remove) + '</button></div></div>' +
          '<span class="amt">' + money(x.amt) + '</span></li>';
      }).join('') + '</ul>' +
        '<div class="drawer-foot"><div class="row"><span>' + esc(T.subtotal) + '</span><strong>' + money(t.sub) + '</strong></div><p class="muted small">' + esc(T.shipNote) + '</p>' +
        '<a class="btn btn-primary block" href="' + LINKS.checkout + '">' + esc(T.checkout) + '</a></div>';
    }
    drawer.innerHTML = h;
    if (key) { var again = drawer.querySelector('[data-act="' + key.split('|')[0] + '"][data-id="' + key.split('|')[1] + '"]') || drawer.querySelector('[data-act=close]'); if (again) again.focus(); }
  }
  function updateCart() {
    var n = totals().count;
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
    var cb = $('[data-open-cart]'); if (cb) { if (!cb.dataset.base) cb.dataset.base = cb.getAttribute('aria-label'); cb.setAttribute('aria-label', cb.dataset.base + ' (' + n + ')'); }
    if (drawer && !drawer.hidden) renderDrawer();
  }

  // ---------- products ----------
  function card(p) {
    var badge = loc(p.badge) ? '<span class="badge">' + esc(loc(p.badge)) + '</span>' : '';
    var old = p.oldPrice && p.oldPrice > p.price ? '<s>' + money(p.oldPrice) + '</s>' : '';
    var btn = p.inStock === false
      ? '<button class="btn btn-quiet btn-sm" type="button" disabled>' + esc(T.out) + '</button>'
      : '<button class="btn btn-primary btn-sm" type="button" data-add="' + esc(p.id) + '" aria-label="' + esc(T.addAria.replace('%s', loc(p.name))) + '">' + esc(T.add) + '</button>';
    return '<article class="pcard">' + badge +
      '<div class="pimg"><img src="' + esc(p.image || 'orchid.svg') + '" alt="' + esc(loc(p.name)) + '" width="400" height="400" loading="lazy"></div>' +
      '<div class="pbody"><h3>' + esc(loc(p.name)) + '</h3>' +
      (p.sku ? '<p class="sku">' + esc(T.sku) + ': ' + esc(p.sku) + '</p>' : '') +
      '<p class="pdesc">' + esc(loc(p.desc)) + '</p>' +
      '<p class="pprice"><strong>' + money(p.price) + '</strong> ' + old + '</p>' + btn + '</div></article>';
  }
  function emptyShop() {
    return '<div class="empty-state"><img src="favicon.svg" alt="" width="72" height="72">' +
      '<h3>' + esc(T.emptyShopT) + '</h3><p>' + esc(T.emptyShopP) + '</p>' +
      '<a class="btn btn-amber" href="' + wa(LANG === 'id' ? 'Halo, anggrek apa yang tersedia sekarang?' : 'Hello, which orchids are available now?') + '" target="_blank" rel="noopener">' + esc(T.emptyWa) + '</a></div>';
  }
  function renderGrid(el, list) {
    if (!PRODUCTS.length) { el.innerHTML = emptyShop(); el.classList.add('is-empty'); return; }
    el.classList.remove('is-empty');
    el.innerHTML = list.length ? list.map(card).join('') : '<p class="muted">' + esc(T.noMatch) + '</p>';
  }
  function initProducts() {
    var feat = $('#featured');
    if (feat) { renderGrid(feat, PRODUCTS.slice(0, parseInt(feat.getAttribute('data-limit'), 10) || 4)); }
    var grid = $('#grid');
    if (grid) {
      var q = $('#q'), cat = $('#cat'), cats = {};
      PRODUCTS.forEach(function (p) { var c = loc(p.category); if (c) cats[c] = 1; });
      Object.keys(cats).forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = c; cat.appendChild(o); });
      if (!PRODUCTS.length) { $('.filters').hidden = true; }
      var run = function () {
        var s = (q.value || '').toLowerCase().trim(), c = cat.value;
        renderGrid(grid, PRODUCTS.filter(function (p) {
          return (!c || loc(p.category) === c) && (!s || (loc(p.name) + ' ' + (p.sku || '') + ' ' + loc(p.desc)).toLowerCase().indexOf(s) > -1);
        }));
      };
      q.addEventListener('input', run); cat.addEventListener('change', run); run();
      if (PRODUCTS.length) injectProductSchema();
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]'); if (!b) return;
      addToCart(b.getAttribute('data-add'));
      var old = b.textContent; b.textContent = T.added;
      setTimeout(function () { b.textContent = old; }, 900);
      openCart();
    });
  }
  function injectProductSchema() {
    var base = (document.querySelector('link[rel=canonical]') || {}).href || '';
    var data = { '@context': 'https://schema.org', '@graph': PRODUCTS.map(function (p) {
      var img = p.image ? new URL(p.image, base || location.href).href : undefined;
      return { '@type': 'Product', name: loc(p.name), sku: p.sku, description: loc(p.desc), image: img, brand: { '@type': 'Brand', name: 'Pelangi Orchid' },
        offers: { '@type': 'Offer', price: p.price, priceCurrency: CFG.currency || 'IDR', availability: p.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', url: base } };
    }) };
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(data); document.head.appendChild(s);
  }

  // ---------- checkout ----------
  function field(id, label, type, extra) {
    extra = extra || {};
    return '<div class="field' + (extra.wide ? ' wide' : '') + '"><label for="' + id + '">' + esc(label) + (extra.req === false && type !== 'textarea' ? ' <span class="muted">' + esc(T.optional) + '</span>' : '') + '</label>' +
      (type === 'textarea' ? '<textarea id="' + id + '" name="' + id + '" rows="3"></textarea>'
        : '<input id="' + id + '" name="' + id + '" type="' + type + '"' + (extra.req === false ? '' : ' required') + (extra.ac ? ' autocomplete="' + extra.ac + '"' : '') + '>') +
      (extra.hint ? '<small class="muted">' + esc(extra.hint) + '</small>' : '') + '</div>';
  }
  function consentHtml() {
    var a = function (k, txt) { return '<a href="' + LINKS.legal + '#' + k + '" target="_blank" rel="noopener">' + esc(txt) + '</a>'; };
    return esc(T.consent).replace('{t}', a('terms', T.lTerms)).replace('{r}', a('refunds', T.lRefund)).replace('{p}', a('privacy', T.lPrivacy));
  }
  function summaryHtml() {
    var t = totals();
    return '<h2>' + esc(T.summaryT) + '</h2><ul class="sum">' + t.lines.map(function (x) {
      return '<li><span>' + x.qty + ' &times; ' + esc(loc(x.p.name)) + '</span><span>' + money(x.amt) + '</span></li>';
    }).join('') + '</ul><div class="row total"><span>' + esc(T.total) + '</span><strong>' + money(t.sub) + '</strong></div><p class="muted small">' + esc(T.shipNote) + '</p>';
  }
  function initCheckout() {
    var empty = $('#co-empty'), formWrap = $('#co-form-wrap'), done = $('#co-done');
    var last = store('po_last');
    function showEmpty() {
      formWrap.hidden = true; done.hidden = true; empty.hidden = false;
      empty.innerHTML = '<div class="empty-state"><h2>' + esc(T.coEmptyT) + '</h2><p>' + esc(T.coEmptyP) + '</p><a class="btn btn-primary" href="' + LINKS.shop + '">' + esc(T.goShop) + '</a></div>';
    }
    function showForm() {
      empty.hidden = true; done.hidden = true; formWrap.hidden = false;
      formWrap.innerHTML = '<form id="co-form" class="co-form"><h2>' + esc(T.detailsT) + '</h2><div class="fields">' +
        field('name', T.name, 'text', { ac: 'name', wide: true }) +
        field('email', T.email, 'email', { ac: 'email', req: false }) +
        field('phone', T.phone, 'tel', { ac: 'tel', hint: T.phoneHint }) +
        field('country', T.country, 'text', { ac: 'country-name' }) +
        field('region', T.region, 'text', { ac: 'address-level1', req: false }) +
        field('city', T.city, 'text', { ac: 'address-level2' }) +
        field('postal', T.postal, 'text', { ac: 'postal-code', req: false }) +
        field('address', T.address, 'text', { ac: 'street-address', wide: true }) +
        field('notes', T.notes, 'textarea', { wide: true }) +
        '</div><div class="consent"><input type="checkbox" id="consent" required><label for="consent">' + consentHtml() + '</label></div><button class="btn btn-primary block" type="submit">' + esc(T.place) + '</button></form>' +
        '<aside class="co-sum" id="co-sum"></aside>';
      $('#co-sum').innerHTML = summaryHtml();
      var f = $('#co-form');
      f.addEventListener('submit', function (e) { e.preventDefault(); if (!f.reportValidity()) return; placeOrder(f); });
    }
    function placeOrder(f) {
      var t = totals(); if (!t.lines.length) return showEmpty();
      var cust = {}; ['name', 'email', 'phone', 'country', 'region', 'city', 'postal', 'address', 'notes'].forEach(function (k) { cust[k] = (f.elements[k].value || '').trim(); });
      var now = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; };
      var no = (CFG.invoicePrefix || 'PO') + '-' + String(now.getFullYear()).slice(2) + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + Math.floor(1000 + Math.random() * 9000);
      var order = { no: no, date: now.toISOString(), cust: cust, sub: t.sub, items: t.lines.map(function (x) { return { sku: x.p.sku || '', name: loc(x.p.name), qty: x.qty, price: x.p.price, amt: x.amt }; }) };
      store('po_last', order); store('po_cart', null); updateCart(); showDone(order);
    }
    function showDone(o) {
      empty.hidden = true; formWrap.hidden = true; done.hidden = false;
      var dt = new Date(o.date).toLocaleDateString(LANG === 'id' ? 'id-ID' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
      var c = o.cust;
      var addr = [c.address, c.city, c.region, c.postal, c.country].filter(Boolean).map(esc).join(', ');
      var pays = (CFG.payments || []).length
        ? '<ul class="pays">' + CFG.payments.map(function (p) { return '<li><strong>' + esc(p.name) + '</strong><br>' + esc(T.acct) + ': ' + esc(p.account) + '<br>' + esc(T.holder) + ': ' + esc(p.holder) + '</li>'; }).join('') + '</ul>'
        : '<p>' + esc(T.payNone) + '</p>';
      var link = CFG.paymentLink ? '<p><a class="btn btn-amber btn-sm" href="' + esc(CFG.paymentLink) + '" target="_blank" rel="noopener">' + esc(T.payLink) + '</a></p>' : '';
      var invText = [T.waInv, '', T.invNo + ': ' + o.no, T.date + ': ' + dt, '', [c.name, c.phone, c.email].filter(Boolean).join(' | '), T.shipTo + ': ' + [c.address, c.city, c.region, c.postal, c.country].filter(Boolean).join(', '), ''].concat(
        o.items.map(function (i) { return '- ' + i.qty + ' x ' + i.name + (i.sku ? ' (' + i.sku + ')' : '') + ' = ' + money(i.amt); }),
        ['', T.subtotal + ': ' + money(o.sub), T.shipTbc].concat(c.notes ? ['', c.notes] : [])).join('\n');
      var recText = T.waRec + o.no + ' (' + money(o.sub) + ').';
      done.innerHTML =
        '<div class="done-grid">' +
        '<article class="invoice" id="invoice"><header class="inv-head"><div><img src="logo.svg" alt="Pelangi Orchid" width="170" height="42"><p class="muted small">Tugumulyo, Musi Rawas, Sumatera Selatan<br>WhatsApp 0819-9629-2978</p></div>' +
        '<div class="inv-meta"><h2>' + esc(T.invoice) + '</h2><p><strong>' + esc(T.invNo) + ':</strong> ' + esc(o.no) + '<br><strong>' + esc(T.date) + ':</strong> ' + esc(dt) + '</p><span class="stamp">' + esc(T.unpaid) + '</span></div></header>' +
        '<div class="inv-parties"><div><h3>' + esc(T.billTo) + '</h3><p>' + esc(c.name) + '<br>' + (c.email ? esc(c.email) + '<br>' : '') + esc(c.phone) + '</p></div><div><h3>' + esc(T.shipTo) + '</h3><p>' + addr + '</p></div></div>' +
        '<table class="inv-table"><thead><tr><th>' + esc(T.item) + '</th><th class="r">' + esc(T.qtyShort) + '</th><th class="r">' + esc(T.price) + '</th><th class="r">' + esc(T.amount) + '</th></tr></thead><tbody>' +
        o.items.map(function (i) { return '<tr><td>' + esc(i.name) + (i.sku ? '<br><small class="muted">' + esc(i.sku) + '</small>' : '') + '</td><td class="r">' + i.qty + '</td><td class="r">' + money(i.price) + '</td><td class="r">' + money(i.amt) + '</td></tr>'; }).join('') +
        '</tbody><tfoot><tr><td colspan="3" class="r">' + esc(T.subtotal) + '</td><td class="r"><strong>' + money(o.sub) + '</strong></td></tr><tr><td colspan="4" class="r muted small">' + esc(T.shipTbc) + '</td></tr></tfoot></table>' +
        '<h3>' + esc(T.payT) + '</h3>' + pays + link +
        '</article>' +
        '<aside class="next"><h2>' + esc(T.nextT) + '</h2><ol class="next-steps">' +
        '<li><strong>' + esc(T.n1) + '</strong><a class="btn btn-primary block" target="_blank" rel="noopener" href="' + esc(wa(invText)) + '">' + esc(T.n1b) + '</a></li>' +
        '<li><strong>' + esc(T.n2) + '</strong></li>' +
        '<li><strong>' + esc(T.n3) + '</strong><p class="muted small">' + esc(T.n3h) + '</p><a class="btn btn-amber block" target="_blank" rel="noopener" href="' + esc(wa(recText)) + '">' + esc(T.n3b) + '</a></li></ol>' +
        '<p class="note small">' + esc(T.saved) + '</p>' +
        '<button type="button" class="btn btn-quiet block" id="print">' + esc(T.print) + '</button>' +
        '<a class="btn btn-quiet block" href="' + LINKS.shop + '" id="again">' + esc(T.newOrder) + '</a></aside></div>';
      $('#print').addEventListener('click', function () { window.print(); });
      window.scrollTo(0, 0);
    }
    if (totals().lines.length) showForm(); else if (last) showDone(last); else showEmpty();
  }

  // ---------- shared ----------
  function init() {
    buildDrawer(); updateCart();
    document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
    var toggle = $('.nav-toggle'), nav = $('#nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () { var o = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(o)); });
      nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } });
    }
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-load-map]'); if (!b) return;
      var box = b.closest('.map'), f = document.createElement('iframe');
      f.src = box.getAttribute('data-map-src'); f.title = box.getAttribute('data-map-title'); f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
      box.replaceChildren(f);
    });
    initProducts();
    if (PAGE === 'checkout') initCheckout();
  }
  init();
})();
