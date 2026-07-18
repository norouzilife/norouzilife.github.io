// ── LANGUAGE SYSTEM ──
const translations = { fa: 'rtl', en: 'ltr' };
let currentLang = localStorage.getItem('lang') || 'fa';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = translations[lang];
  localStorage.setItem('lang', lang);
  
  // Update lang-text elements
  document.querySelectorAll('.lang-text').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.innerHTML = text;
  });
  
  // Update nav-item elements
  document.querySelectorAll('.nav-item').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.textContent = text;
  });
  
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const span = btn.querySelector('.lang-text');
    if (span) {
      const text = span.getAttribute('data-' + lang);
      if (text) span.innerHTML = text;
    }
  });
  
  // Update select options
  document.querySelectorAll('select option.lang-text').forEach(opt => {
    const text = opt.getAttribute('data-' + lang);
    if (text) opt.textContent = text;
  });
  
  // lang button label
  document.getElementById('langLabel').textContent = lang === 'fa' ? 'EN' : 'FA';
  
  // LTR/RTL specific adjustments
  if (lang === 'en') {
    document.body.style.fontFamily = "'Vazirmatn', sans-serif";
  }
  
  // Pension features update
  document.querySelectorAll('.pension-feature').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.textContent = text;
  });
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'fa' ? 'en' : 'fa');
});

// ── THEME SYSTEM ──
let currentTheme = localStorage.getItem('theme') || 
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(theme) {
  currentTheme = theme;
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const btn = document.getElementById('themeToggle');
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ── MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  if (isOpen) {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  } else {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
});
mobileClose.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── TABS ──
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // Format with Persian numerals for fa, or regular for en
    const num = Math.floor(current);
    el.textContent = currentLang === 'fa' 
      ? num.toLocaleString('fa-IR') 
      : num.toLocaleString('en-US');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ── SLIDER DOTS ──
const track = document.getElementById('testimonialsTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = track.querySelectorAll('.testimonial-card');

cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => {
    cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  });
  dotsContainer.appendChild(dot);
});

track.addEventListener('scroll', () => {
  const scrollLeft = track.scrollLeft;
  const cardWidth = track.scrollWidth / cards.length;
  const active = Math.round(scrollLeft / cardWidth);
  dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === active);
  });
});

// ── HEADER SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = 'var(--shadow-md)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// ── FORM SUBMIT ──
async function handleFormSubmit(btn) {
  const name = document.getElementById('form-name').value.trim();
  const phone = document.getElementById('form-phone').value.trim();
  const topic = document.getElementById('form-topic').value.trim();
  const message = document.getElementById('form-message').value.trim();
  const statusMsg = document.getElementById('formStatusMsg');

  if (!name || !phone) {
    statusMsg.style.display = 'block';
    statusMsg.style.background = '#fdecea';
    statusMsg.style.color = '#c62828';
    statusMsg.textContent = currentLang === 'fa' ? '⚠️ لطفاً نام و شماره تماس را وارد کنید.' : '⚠️ Please enter your name and phone number.';
    return;
  }

  const original = btn.innerHTML;
  btn.innerHTML = '<span>⏳</span> <span>' + (currentLang === 'fa' ? 'در حال ارسال...' : 'Sending...') + '</span>';
  btn.disabled = true;
  statusMsg.style.display = 'none';

  try {
    const formData = new FormData();
    formData.append('_to', 'norouzilife@atomicmail.io');
    formData.append('_subject', 'درخواست مشاوره جدید - ' + topic);
    formData.append('_captcha', 'false');
    formData.append('_template', 'table');
    formData.append('نام و نام خانوادگی', name);
    formData.append('شماره تماس', phone);
    formData.append('موضوع مشاوره', topic);
    formData.append('توضیحات', message || '—');

    const res = await fetch('https://formsubmit.co/ajax/norouzilife@atomicmail.io', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData
    });
    const data = await res.json();

    if (data.success === 'true' || data.success === true) {
      btn.innerHTML = '<span>✅</span> <span>' + (currentLang === 'fa' ? 'ارسال شد! به زودی تماس می‌گیریم' : 'Sent! We will contact you soon') + '</span>';
      btn.style.background = 'linear-gradient(135deg,#2e7d32,#43a047)';
      statusMsg.style.display = 'block';
      statusMsg.style.background = '#e8f5e9';
      statusMsg.style.color = '#2e7d32';
      statusMsg.textContent = currentLang === 'fa' ? '✅ درخواست شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.' : '✅ Your request was sent successfully. We will contact you soon.';
      document.getElementById('form-name').value = '';
      document.getElementById('form-phone').value = '';
      document.getElementById('form-message').value = '';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        btn.style.background = '';
      }, 5000);
    } else {
      throw new Error('failed');
    }
  } catch (e) {
    btn.innerHTML = original;
    btn.disabled = false;
    statusMsg.style.display = 'block';
    statusMsg.style.background = '#fdecea';
    statusMsg.style.color = '#c62828';
    statusMsg.textContent = currentLang === 'fa' ? '❌ خطا در ارسال. لطفاً مستقیماً تماس بگیرید.' : '❌ Send failed. Please contact us directly.';
  }
}

// ── HERO ARROW DIRECTION ──
function fixArrows() {
  document.querySelectorAll('.btn-outline span:last-child').forEach(el => {
    if (el.textContent === '←' || el.textContent === '→') {
      el.textContent = currentLang === 'fa' ? '←' : '→';
    }
  });
}

// ── INIT ──
applyTheme(currentTheme);
applyLang(currentLang);
fixArrows();

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
// ── LICENSE MODAL ──
function openLicenseModal() {
  const modal = document.getElementById('licenseModal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLicenseModal() {
  const modal = document.getElementById('licenseModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLicenseModal();
});
