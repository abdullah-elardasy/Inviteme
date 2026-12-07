/* ============================================================
   INVITEME — STARTER TEMPLATE  script.js  v1.0
   Vanilla JS only — no external libraries.
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   UTILITY — tiny helpers used across features
   ---------------------------------------------------------- */

/** Show a brief toast notification */
function showToast(msg, durationMs) {
  durationMs = durationMs || 2500;
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-active');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function () {
    toast.classList.remove('is-active');
  }, durationMs);
}

/** Pad a number to 2 digits */
function pad(n) {
  return String(n).padStart(2, '0');
}


/* ----------------------------------------------------------
   1. READ GUEST NAME FROM URL  (?to=Nama+Tamu)
   ---------------------------------------------------------- */
(function readGuestName() {
  var el = document.getElementById('guestName');
  if (!el) return;
  var params = new URLSearchParams(window.location.search);
  var name = (params.get('to') || '').trim();
  if (name) el.textContent = decodeURIComponent(name);
})();


/* ----------------------------------------------------------
   2. COVER GATE — lock / unlock scroll + start music
   ---------------------------------------------------------- */
(function initCoverGate() {
  var gate    = document.getElementById('coverGate');
  var openBtn = document.getElementById('openBtn');
  var main    = document.getElementById('mainContent');
  if (!gate || !openBtn || !main) return;

  // Lock body scroll while gate is showing
  document.body.style.overflow = 'hidden';

  openBtn.addEventListener('click', function () {
    // Fade out gate
    gate.classList.add('is-closing');

    // Unlock scroll & reveal main content
    document.body.style.overflow = '';
    main.removeAttribute('aria-hidden');

    // Remove gate from DOM after transition
    gate.addEventListener('transitionend', function onEnd() {
      gate.removeEventListener('transitionend', onEnd);
      gate.remove();
    });

    // Try to start background music (browser requires a user gesture)
    startMusic();
  });
})();


/* ----------------------------------------------------------
   3. FLOATING AUDIO CONTROL
   ---------------------------------------------------------- */
var _musicStarted = false;

function startMusic() {
  var audio   = document.getElementById('bgMusic');
  var audioBtn = document.getElementById('audioBtn');
  if (!audio) return;

  audio.volume = 0.45;

  var promise = audio.play();
  if (promise !== undefined) {
    promise.then(function () {
      _musicStarted = true;
      if (audioBtn) {
        audioBtn.classList.add('is-playing');
        audioBtn.setAttribute('aria-pressed', 'true');
      }
    }).catch(function () {
      // Autoplay blocked — user will manually toggle
    });
  }
}

(function initAudioBtn() {
  var audio   = document.getElementById('bgMusic');
  var audioBtn = document.getElementById('audioBtn');
  var audioIcon = document.getElementById('audioIcon');
  if (!audioBtn || !audio) return;

  audioBtn.addEventListener('click', function () {
    if (audio.paused) {
      var p = audio.play();
      if (p !== undefined) {
        p.then(function () {
          audioBtn.classList.add('is-playing');
          audioBtn.setAttribute('aria-pressed', 'true');
          if (audioIcon) {
            audioIcon.classList.remove('fa-music');
            audioIcon.classList.add('fa-pause');
          }
        }).catch(function () {
          showToast('Gagal memutar musik 🎵');
        });
      }
    } else {
      audio.pause();
      audioBtn.classList.remove('is-playing');
      audioBtn.setAttribute('aria-pressed', 'false');
      if (audioIcon) {
        audioIcon.classList.remove('fa-pause');
        audioIcon.classList.add('fa-music');
      }
    }
  });

  // Graceful error if music.mp3 is missing
  audio.addEventListener('error', function () {
    if (audioBtn) audioBtn.style.display = 'none';
  });
})();


/* ----------------------------------------------------------
   4. COUNTDOWN TIMER
   ---------------------------------------------------------- */
(function initCountdown() {
  var el = document.getElementById('countdown');
  if (!el) return;

  var targetStr = el.getAttribute('data-target-date');
  if (!targetStr) return;

  var target = new Date(targetStr).getTime();

  var dEl = document.getElementById('cd-days');
  var hEl = document.getElementById('cd-hours');
  var mEl = document.getElementById('cd-mins');
  var sEl = document.getElementById('cd-secs');

  function tick() {
    var now  = Date.now();
    var diff = target - now;

    if (diff <= 0) {
      if (dEl) dEl.textContent = '00';
      if (hEl) hEl.textContent = '00';
      if (mEl) mEl.textContent = '00';
      if (sEl) sEl.textContent = '00';
      return;
    }

    var days  = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins  = Math.floor((diff % 3600000)  / 60000);
    var secs  = Math.floor((diff % 60000)    / 1000);

    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(mins);
    if (sEl) sEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();


/* ----------------------------------------------------------
   5. GALLERY LIGHTBOX
   ---------------------------------------------------------- */
(function initGallery() {
  var grid       = document.getElementById('galleryGrid');
  var lightbox   = document.getElementById('lightbox');
  var lbImg      = document.getElementById('lightboxImg');
  var lbClose    = document.getElementById('lightboxClose');
  if (!grid || !lightbox || !lbImg) return;

  function openLightbox(src, alt) {
    if (!src) return;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  // Click / keyboard open on gallery items
  grid.addEventListener('click', function (e) {
    var item = e.target.closest('.gallery-item');
    if (!item) return;
    var src = item.getAttribute('data-src');
    openLightbox(src, item.getAttribute('aria-label'));
  });

  grid.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var item = e.target.closest('.gallery-item');
      if (!item) return;
      e.preventDefault();
      openLightbox(item.getAttribute('data-src'), item.getAttribute('aria-label'));
    }
  });

  // Close button
  if (lbClose) lbClose.addEventListener('click', closeLightbox);

  // Click outside image
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // ESC key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) closeLightbox();
  });
})();


/* ----------------------------------------------------------
   6. COPY TO CLIPBOARD (Amplop Digital)
   ---------------------------------------------------------- */
(function initCopyButtons() {
  document.querySelectorAll('.gift-card__copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-target');
      var numberEl = document.getElementById(targetId);
      if (!numberEl) return;

      var text = numberEl.textContent.replace(/\s+/g, '');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast('✅ Nomor berhasil disalin!');
        }).catch(function () {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('✅ Nomor berhasil disalin!');
    } catch (_) {
      showToast('⚠️ Gagal menyalin, coba manual.');
    }
    document.body.removeChild(ta);
  }
})();


/* ----------------------------------------------------------
   7. RSVP FORM & BUKU UCAPAN (localStorage)
   ---------------------------------------------------------- */
(function initRSVP() {
  var STORAGE_KEY = 'inviteme_wishes';
  var form     = document.getElementById('rsvpForm');
  var wishList = document.getElementById('wishList');
  if (!form || !wishList) return;

  // Load existing wishes from localStorage
  function getWishes() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }

  function saveWishes(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) { /* storage full or private mode */ }
  }

  function renderWish(wish) {
    var item = document.createElement('div');
    item.className = 'wish-item';

    var attendanceBadgeClass = wish.attendance === 'Hadir'
      ? 'wish-item__badge--hadir'
      : 'wish-item__badge--tidak';

    item.innerHTML =
      '<div class="wish-item__header">' +
        '<span class="wish-item__name">' + escapeHtml(wish.name) + '</span>' +
        '<span class="wish-item__badge ' + attendanceBadgeClass + '">' +
          (wish.attendance === 'Hadir' ? '✓ Hadir' : '✗ Tidak Hadir') +
        '</span>' +
      '</div>' +
      (wish.text
        ? '<p class="wish-item__text">' + escapeHtml(wish.text) + '</p>'
        : '');

    return item;
  }

  function renderAll() {
    var wishes = getWishes();
    wishList.innerHTML = '';

    if (!wishes.length) {
      var empty = document.createElement('p');
      empty.className = 'wish-list__empty';
      empty.textContent = 'Belum ada ucapan. Jadilah yang pertama! 🤍';
      wishList.appendChild(empty);
      return;
    }

    // Show newest first
    wishes.slice().reverse().forEach(function (w) {
      wishList.appendChild(renderWish(w));
    });
  }

  // Initial render
  renderAll();

  // Form submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nameEl  = form.elements['name'];
    var attendEl = form.elements['attendance'];
    var wishEl  = form.elements['wish'];

    var name = (nameEl ? nameEl.value.trim() : '');
    if (!name) {
      showToast('⚠️ Mohon isi nama terlebih dahulu.');
      if (nameEl) nameEl.focus();
      return;
    }

    var attendance = attendEl ? attendEl.value : 'Hadir';
    var text = wishEl ? wishEl.value.trim() : '';

    var wish = {
      name: name,
      attendance: attendance,
      text: text,
      ts: Date.now()
    };

    // Persist & re-render
    var wishes = getWishes();
    wishes.push(wish);
    saveWishes(wishes);
    renderAll();

    // Optional: forward to Google Apps Script
    // var GAS_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
    // fetch(GAS_URL, { method:'POST', body: JSON.stringify(wish) }).catch(function(){});

    // Reset form
    form.reset();
    showToast('🤍 Ucapan berhasil dikirim!');

    // Scroll to wish list
    wishList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();


/* ----------------------------------------------------------
   8. SCROLL REVEAL (IntersectionObserver)
   ---------------------------------------------------------- */
(function initScrollReveal() {
  var targets = document.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();


/* ----------------------------------------------------------
   CONSOLE BRANDING
   ---------------------------------------------------------- */
console.log(
  '%c💍 Inviteme Starter Template',
  'color:#7f1130;font-size:16px;font-weight:bold;font-family:Georgia,serif;'
);
console.log(
  '%cMobile-first digital invitation boilerplate — inviteme.my.id',
  'color:#9b8578;font-size:12px;'
);
