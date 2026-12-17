/* TOBA COMMUNITY - Prompt 16/19: shared member join form untuk halaman komunitas.
   Satu mekanisme dengan homepage: WA admin 6281285704946, template pesan sama,
   validasi sama. Perbedaan hanya aksen tema (pink Tobaladies / orange Tobadeli)
   dan auto-select komunitas sesuai halaman. Tanpa nomor/link baru. */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var WA = 'https://wa.me/6281285704946';
    var page = document.body.dataset.page; /* 'tobaladies' | 'tobadeli' */
    var m = document.getElementById('joinModal');
    if (!m) return;

    var JMSG = {
      id: 'Halo admin TOBA Community! Saya ingin bergabung atau meminta informasi mengenai komunitas TOBA.\n\nBerikut data saya:\nNama: {nama}\nNo. Telp/WA: {phone}\nInstagram: {ig}\nDomisili: {domisili}\nPilihan komunitas: {team}\n\nMohon informasi mengenai cara bergabung, jadwal bermain, dan kegiatan komunitas.\n\nTerima kasih!',
      en: 'Hello TOBA Community admin! I would like to join or request information about TOBA Community.\n\nHere are my details:\nName: {nama}\nPhone/WhatsApp: {phone}\nInstagram: {ig}\nLocation: {domisili}\nCommunity preference: {team}\n\nI would appreciate information about joining, playing schedules, and community activities.\n\nThank you!'
    };
    var ERR = {
      id: { name: 'Nama wajib diisi.', phone: 'Nomor WhatsApp tidak valid.', ig: 'Instagram wajib diisi.', city: 'Domisili wajib diisi.', team: 'Pilih komunitas dulu.' },
      en: { name: 'Name is required.', phone: 'Enter a valid WhatsApp number.', ig: 'Instagram is required.', city: 'Domicile is required.', team: 'Please choose a community.' }
    };
    var curLang = function () { try { return localStorage.getItem('toba-lang') === 'en' ? 'en' : 'id'; } catch (_) { return 'id'; } };

    /* auto-select komunitas sesuai halaman (Prompt 16) */
    /* Auto-select hanya pada halaman komunitas masing-masing */
    var radios = m.querySelectorAll('input[name="team"]');

    if (page === 'tobaladies' || page === 'tobadeli') {
      if (radios.length) {
        radios.forEach(function (r) { r.checked = false; });

        var auto = m.querySelector(
          'input[name="team"][value="' +
          (page === 'tobaladies' ? 'Tobaladies' : 'Tobadeli') +
          '"]'
        );

        if (auto) auto.checked = true;
      }
    }

    /* PROMPT 4: tema warna form mengikuti pilihan komunitas secara langsung
       (pink = Tobaladies, orange = Tobadeli, default/hijau = tanpa pilihan). */
    var applyPanelTheme = function (team) {
      var panel = m.querySelector('.join-panel');
      if (!panel) return;
      panel.classList.remove('theme-join-pink', 'theme-join-deli');
      if (team === 'Tobaladies') panel.classList.add('theme-join-pink');
      else if (team === 'Tobadeli') panel.classList.add('theme-join-deli');
    };
    radios.forEach(function (r) {
      r.addEventListener('change', function () { applyPanelTheme(r.value); });
    });

    var openJoin = function () {
      if (!m.hidden) return;
      /* PROMPT 7: mode default (bukan pendaftaran event) -> label & catatan WhatsApp */
      var note = m.querySelector('.join-note');
      if (note) note.textContent = (typeof t === 'function') ? t('join.note') : note.textContent;
      /* PROMPT 7: mode default (bukan pendaftaran event) -> label & catatan WhatsApp */
      var sub = m.querySelector('#joinForm button[type="submit"]');
      if (sub) sub.textContent = (typeof t === 'function') ? t('join.submit') : sub.textContent;
      var note = m.querySelector('.join-note, [data-i18n="join.note"]');
      if (note) note.textContent = (typeof t === 'function') ? t('join.note') : note.textContent;
      /* Prompt 1 mobile: pastikan intro halaman komunitas sudah tidak menutup modal
         (intro z-index lebih tinggi) - tutup intro jika masih tampil */
      var intro = document.querySelector('.tld-intro,.tdl-intro,.tld-intro,#tobaIntro');
      if (intro) {
        var skip = intro.querySelector('.tld-skip,.tdl-skip,.obi-skip,[class*="skip"]');
        if (skip) skip.click(); else intro.remove();
      }
      m.hidden = false;
      document.body.style.overflow = 'hidden';
      /* PROMPT 4: saat dibuka tanpa event, tema mengikuti pilihan radio saat ini
         (default hijau TOBA jika belum ada pilihan). */
      var sel = m.querySelector('input[name="team"]:checked');
      if (typeof applyPanelTheme === 'function') applyPanelTheme(sel ? sel.value : '');
      var f = m.querySelector('input'); if (f) f.focus();
    };
    var closeModal = function () {
      m.hidden = true;
      document.body.style.overflow = '';
      /* PROMPT 2: setelah form pendaftaran ditutup (X / Batal / backdrop /
         Escape), kembalikan tampilan ke DETAIL EVENT yang sedang terpilih —
         bukan langsung ke daftar kartu event. */
      if (typeof window.__reopenEventDetailAfterForm === 'function') {
        window.__reopenEventDetailAfterForm();
      }
    };

    /* tombol Gabung di halaman komunitas dirender dinamis oleh script.js:
       .callout a.pill (CTA gabung) & .contact-card - buka modal, bukan pindah halaman */
    document.addEventListener('click', function (e) {
      
      var t = e.target.closest(
        '.callout a.pill, .contact-card, #joinCtaBtn, .header-cta, .drawer-cta, .tob-ed-cta'
      );
      if (!t) return;
      /* .contact-card hanya pada homepage; di halaman komunitas callout CTA gabung
         adalah <a class="pill"> ke partnership.html - ubah perilakunya jadi modal */
      if (t.classList && t.classList.contains('contact-card') && page === 'home') return;
      e.preventDefault();
      openJoin();
    });

    m.addEventListener('click', function (e) { if (e.target.closest('[data-join-close]') || e.target.classList.contains('join-backdrop')) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) closeModal(); });

    var form = m.querySelector('#joinForm'), err = m.querySelector('#joinErr');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form), L = ERR[curLang()];
      var nama = (d.get('nama') || '').trim(), phone = (d.get('phone') || '').trim(),
        ig = (d.get('ig') || '').trim(), dom = (d.get('domisili') || '').trim(), team = d.get('team');
      var bad = [];
      if (!nama) bad.push(L.name);
      if (!/^\+?[0-9][0-9\s-]{7,}$/.test(phone.replace(/[\s-]/g, ''))) bad.push(L.phone);
      if (!ig) bad.push(L.ig);
      if (!dom) bad.push(L.city);
      if (!team) bad.push(L.team);
      if (bad.length) { err.textContent = bad.join(' '); err.hidden = false; return; }
      err.hidden = true;

      /* PROMPT 7: konteks pendaftaran EVENT -> kirim via Instagram DM resmi
         (pesan disalin ke clipboard, lalu profil/DM IG dibuka). Tanpa konteks
         event -> perilaku lama: WhatsApp admin (fitur gabung komunitas). */
      var evCtx = window.__tobaEventContext;
      if (evCtx) {
        var isEN = curLang() === 'en';
        var igMsg = (isEN
          ? 'Hello TOBA Community, I want to register for an event.\n\n'
          : 'Halo TOBA Community, saya ingin mendaftar event.\n\n')
          + (isEN ? 'Name: ' : 'Nama: ') + nama + '\n'
          + 'WhatsApp: ' + phone + '\n'
          + 'Instagram: ' + ig + '\n'
          + (isEN ? 'Domicile: ' : 'Domisili: ') + dom + '\n'
          + (isEN ? 'Community: ' : 'Komunitas: ') + team + '\n'
          + (isEN ? 'Event: ' : 'Event: ') + evCtx.title
          + (evCtx.date ? ' - ' + evCtx.date : '')
          + (evCtx.comm ? ' (' + evCtx.comm + ')' : '');
        var IG_URLS = {
          'Tobaladies': 'https://www.instagram.com/tobaladies.basketball/',
          'Tobadeli': 'https://www.instagram.com/tobadeli.basketball/'
        };
        var igUrl = IG_URLS[team] || IG_URLS['Tobaladies'];
        var openIG = function(){ window.open(igUrl, '_blank', 'noopener'); };
        var toastOK = function(){ if (typeof window.toast === 'function') window.toast(isEN
          ? 'Registration data copied. Paste this message in the TOBA Instagram DM.'
          : 'Data pendaftaran berhasil disalin. Silakan tempel pesan ini di DM Instagram TOBA.'); };
        var toastFail = function(){ if (typeof window.toast === 'function') window.toast(isEN
          ? 'Could not auto-copy. The registration message is shown below - copy it manually.'
          : 'Gagal menyalin otomatis. Pesan pendaftaran ditampilkan di bawah - salin manual ya.');
          var pre = document.createElement('pre');
          pre.textContent = igMsg;
          pre.style.cssText = 'white-space:pre-wrap;font-size:12px;padding:10px;border-radius:10px;background:#f2f6f1;border:1px solid #d7dfd2;max-height:220px;overflow:auto;margin-top:8px';
          err.textContent = '';
          err.appendChild(pre);
          err.hidden = false;
          try { var sel = window.getSelection(), rg = document.createRange(); rg.selectNodeContents(pre); sel.removeAllRanges(); sel.addRange(rg); } catch(_){}
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(igMsg).then(function(){ toastOK(); openIG(); }, function(){
            /* fallback Clipboard API gagal: jangan buka IG tanpa tahu data tersalin */
            toastFail();
          });
        } else {
          toastFail();
        }
        window.__tobaEventContext = null;
        /* PROMPT 2: submit SUKSES ? tetap tutup semuanya (perilaku sukses
           lama dipertahankan). Nonaktifkan reopen detail sebelum closeModal. */
        var reopen = window.__reopenEventDetailAfterForm;
        window.__reopenEventDetailAfterForm = null;
        closeModal();
        window.__reopenEventDetailAfterForm = reopen;
        /* reset label tombol & catatan ke mode WhatsApp (gabung komunitas) */
        var regBtn2 = m.querySelector('#joinForm button[type="submit"]');
        if (regBtn2 && typeof t === 'function') regBtn2.textContent = t('join.submit');
        var note2 = m.querySelector('.join-note');
        if (note2 && typeof t === 'function') note2.textContent = t('join.note');
        return;
      }

      var msg = (JMSG[curLang()] || JMSG.id)
        .replace('{nama}', nama).replace('{phone}', phone)
        .replace('{ig}', ig).replace('{domisili}', dom).replace('{team}', team);
      window.open(WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      if (typeof window.toast === 'function') window.toast(t('join.wa.ok'));
      /* sukses gabung komunitas: tutup saja, tidak ada detail event dibuka */
      var reopen2 = window.__reopenEventDetailAfterForm;
      window.__reopenEventDetailAfterForm = null;
      closeModal();
      window.__reopenEventDetailAfterForm = reopen2;
    });
  });
})();
