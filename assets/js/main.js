'use strict';

/* ==========================================
   機能①：ハンバーガーメニュー開閉
   ========================================== */
const hamburger = document.querySelector('.hamburger');
const navMenu   = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
    navMenu.classList.toggle('is-open');
    // スクロール防止
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  // メニュー内リンクをクリックしたら閉じる
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'メニューを開く');
      navMenu.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================
   機能②：スクロール連動フェードインアニメーション
   ========================================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // 一度表示したら監視解除（パフォーマンス）
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ==========================================
   機能③：Contact フォーム送信後のサンクス表示
   ========================================== */
const contactForm   = document.getElementById('contact-form');
const contactThanks = document.getElementById('contact-thanks');

if (contactForm && contactThanks) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data       = new FormData(contactForm);
    const submitBtn  = contactForm.querySelector('[type="submit"]');

    // 二重送信防止
    submitBtn.disabled    = true;
    submitBtn.textContent = '送信中...';

    try {
      const res = await fetch(contactForm.action, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        contactForm.style.display = 'none';
        contactThanks.classList.remove('hidden');
        // サンクスメッセージにフォーカスを移動（アクセシビリティ）
        contactThanks.setAttribute('tabindex', '-1');
        contactThanks.focus();
      } else {
        alert('送信に失敗しました。時間をおいて再度お試しください。');
        submitBtn.disabled    = false;
        submitBtn.textContent = '送信する';
      }
    } catch (err) {
      alert('送信に失敗しました。時間をおいて再度お試しください。');
      submitBtn.disabled    = false;
      submitBtn.textContent = '送信する';
    }
  });
}

/* ==========================================
   機能④：スクロール時にヘッダー背景を変更
   ========================================== */
const header = document.getElementById('header');

if (header) {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  // 初期化（リロード時にスクロール位置が残っている場合対策）
  onScroll();
}

/* ==========================================
   フッター：現在年を自動更新
   ========================================== */
const yearEl = document.getElementById('footer-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
