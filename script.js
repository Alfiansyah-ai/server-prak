/**
 * RuangKarya — Script Interaktif Bersama
 * Menangani navigasi mobile dan validasi formulir kontak.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initContactForm();
});

function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.navbar__right');

  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Buka menu navigasi');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
  });

  // Tutup menu saat tautan di dalam menu diklik pada layar kecil
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Tutup menu saat menekan tombol Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (!form || !feedback) return;

  const fields = {
    nama: {
      input: document.getElementById('nama'),
      validate: (val) => val.trim().length >= 2,
    },
    email: {
      input: document.getElementById('email'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
    },
    pesan: {
      input: document.getElementById('pesan'),
      validate: (val) => val.trim().length >= 10,
    },
  };

  // Bersihkan status error saat pengguna mengetik ulang
  Object.values(fields).forEach(({ input }) => {
    if (!input) return;
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) group.classList.remove('has-error');
      feedback.classList.remove('is-visible');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ input, validate }) => {
      if (!input) return;
      const group = input.closest('.form-group');
      const valid = validate(input.value);

      if (group) {
        group.classList.toggle('has-error', !valid);
      }

      if (!valid && isValid) {
        input.focus();
      }
      isValid = isValid && valid;
    });

    if (!isValid) return;

    const senderName = fields.nama.input.value.trim();
    feedback.innerHTML = `<strong>Terima kasih, ${escapeHtml(senderName)}!</strong> Pesan Anda telah kami terima. Tim RuangKarya akan menghubungi Anda kembali dalam 1×24 jam pada hari kerja.`;
    feedback.classList.add('is-visible');
    form.reset();
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
