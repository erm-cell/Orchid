(function () {
  'use strict';

  var WA_NUMBER = '6281996292978';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      }
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Order form -> WhatsApp
  var form = document.getElementById('order-form');
  var error = document.getElementById('form-error');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = form.nama.value.trim();
      if (!nama) {
        error.hidden = false;
        form.nama.focus();
        return;
      }
      error.hidden = true;
      var lines = [
        'Halo Pelangi Orchid, saya mau pesan anggrek.',
        'Nama: ' + nama,
        'Jenis: ' + form.jenis.value
      ];
      if (form.kota.value.trim()) lines.push('Tujuan: ' + form.kota.value.trim());
      if (form.pesan.value.trim()) lines.push('Catatan: ' + form.pesan.value.trim());
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }
})();
