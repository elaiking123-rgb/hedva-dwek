'use strict';

/* ============================================================
   PRODUCT DATA — mirrors Claude Design
   ============================================================ */

var PRODUCTS = {
  1: {
    label: 'אירוסין',
    title: 'טבעת סוליטר אגס',
    desc: 'זהב לבן 18K · יהלום VS1 1.2 קראט',
    detail: 'טבעת סוליטר בצורת אגס, מוגדרת בזהב לבן 18K מלוטש ביד. כל אבן נבחרת לפי עומק האור שלה — כל אחת שונה, כל אחת בלתי ניתנת להחלפה.',
    price: 'החל מ-₪18,000',
    img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80&fit=crop',
  },
  2: {
    label: 'נישואין',
    title: 'טבעת נצח',
    desc: 'זהב צהוב · יהלומים בסגנון פאווה',
    detail: 'מעגל בלתי פוסק של יהלומים בזהב צהוב 18K. הסגנון פאווה מוגדר ביד, האבנות זורמות סביב הטבעת ללא הפסקה — ללא התחלה, ללא סוף.',
    price: 'החל מ-₪9,500',
    img: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80&fit=crop',
  },
  3: {
    label: 'מיוחד',
    title: 'תליון אמרלד',
    desc: 'זהב ורוד 14K · אמרלד קולומביאני',
    detail: 'אמרלד קולומביאני עמוק, תלוי בזהב ורוד 14K. הגדרה מותאמת אישית המאפשרת לאבן לנשום — צבעה נראה מכל זווית.',
    price: 'מחיר אישי',
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80&fit=crop',
  },
  4: {
    label: 'יומיומי',
    title: 'עגילי יהלום',
    desc: 'זהב לבן 18K · 0.4 קראט כל אחד',
    detail: 'יהלומים עגולים מבריקים בהגדרות זהב לבן 18K מינימליות. מעוצבים לשימוש יומיומי, מהבוקר עד הערב — ללא מאמץ, עמידים לאורך זמן.',
    price: 'החל מ-₪6,800',
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80&fit=crop',
  },
  5: {
    label: 'אירוסין',
    title: 'טבעת הילה אובלית',
    desc: 'פלטינה · יהלום אובלי 1.4 קראט',
    detail: 'יהלום אובלי זוהר המוקף בהילה עדינה של אבנות קטנות יותר, מוגדר בפלטינה. ההילה מגבירה את האבן המרכזית מבלי להתחרות בה.',
    price: 'החל מ-₪24,000',
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80&fit=crop',
  },
  6: {
    label: 'ייחודי',
    title: 'צמיד יובל',
    desc: 'זהב צהוב 18K · הגדרת ערוץ',
    detail: 'צמיד זהב צהוב 18K עדין עם יהלומים מוגדרים בערוץ לאורכו. עשוי לציין רגע שראוי להיות נלבש כל יום לאחריו.',
    price: 'מחיר אישי',
    img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80&fit=crop',
  },
};


/* ============================================================
   SKIP LINK
   ============================================================ */

(function initSkipLink() {
  var skip = document.createElement('a');
  skip.href = '#main-content';
  skip.textContent = 'עבור לתוכן הראשי';
  skip.style.cssText = 'position:fixed;top:-60px;right:0;z-index:9999;background:#C9A84C;color:#1A3D2B;padding:8px 16px;font-size:14px;transition:top .2s;text-decoration:none;';
  skip.addEventListener('focus', function () { skip.style.top = '0'; });
  skip.addEventListener('blur', function () { skip.style.top = '-60px'; });
  document.body.prepend(skip);
})();


/* ============================================================
   NAVIGATION
   ============================================================ */

(function initNav() {
  var nav = document.getElementById('nav');
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');

  if (!nav) return;

  /* Scroll state */
  function onScroll() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Smooth scroll for all nav links */
  function handleNavLink(e) {
    var href = e.currentTarget.getAttribute('href');
    if (!href || href.charAt(0) !== '#') return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });

    /* Close mobile menu if open */
    if (mobileNav && mobileNav.classList.contains('open')) {
      closeMobileMenu();
    }
  }

  document.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', handleNavLink);
  });

  /* Also handle hero action buttons */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', handleNavLink);
  });

  /* Hamburger */
  function closeMobileMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.querySelectorAll('span').forEach(function (s) {
      s.style.transform = '';
      s.style.opacity = '';
    });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        mobileNav.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        var spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'translateY(6px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
      }
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !mobileNav.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  /* Active nav link on scroll */
  var sections = ['hero', 'collection', 'about', 'contact'];

  function updateActiveLink() {
    var scrollY = window.scrollY + 100;
    var active = 'hero';

    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) active = id;
    });

    document.querySelectorAll('.nav__link[data-section]').forEach(function (link) {
      link.classList.toggle('active', link.dataset.section === active);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
})();


/* ============================================================
   SCROLL REVEAL
   ============================================================ */

(function initReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();


/* ============================================================
   PRODUCT MODAL
   ============================================================ */

(function initModal() {
  var backdrop = document.getElementById('modalBackdrop');
  var modalClose = document.getElementById('modalClose');
  var modalCta = document.getElementById('modalCta');

  if (!backdrop) return;

  function openModal(product) {
    document.getElementById('modalImg').src = product.img;
    document.getElementById('modalImg').alt = product.title + ' — ' + product.desc;
    document.getElementById('modalLabel').textContent = product.label;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalDescMeta').textContent = product.desc;
    document.getElementById('modalDetail').textContent = product.detail;
    document.getElementById('modalMaterial').textContent = product.desc;
    document.getElementById('modalPrice').textContent = product.price;

    backdrop.removeAttribute('hidden');
    setTimeout(function () { backdrop.classList.add('open'); }, 10);
    document.body.style.overflow = 'hidden';

    /* Focus trap */
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    backdrop.classList.remove('open');
    setTimeout(function () { backdrop.setAttribute('hidden', ''); }, 400);
    document.body.style.overflow = '';
  }

  /* Trigger from product cards */
  document.querySelectorAll('.product-card').forEach(function (card) {
    function activate() {
      var id = card.dataset.product;
      var product = PRODUCTS[id];
      if (product) openModal(product);
    }
    card.addEventListener('click', activate);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  /* Close handlers */
  if (modalClose) modalClose.addEventListener('click', closeModal);

  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });

  /* CTA inside modal scrolls to contact and closes */
  if (modalCta) {
    modalCta.addEventListener('click', function (e) {
      e.preventDefault();
      closeModal();
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();


/* ============================================================
   CONTACT FORM VALIDATION
   ============================================================ */

(function initContactForm() {
  var form = document.getElementById('contactForm');
  var successEl = document.getElementById('formSuccess');
  if (!form) return;

  var fields = {
    name: {
      el: document.getElementById('fieldName'),
      err: document.getElementById('name-error'),
      validate: function (v) { return v.trim().length >= 2; },
    },
    email: {
      el: document.getElementById('fieldEmail'),
      err: document.getElementById('email-error'),
      validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    },
    message: {
      el: document.getElementById('fieldMessage'),
      err: document.getElementById('message-error'),
      validate: function (v) { return v.trim().length >= 10; },
    },
  };

  function validateField(f) {
    var valid = f.validate(f.el.value);
    f.el.classList.toggle('error', !valid);
    if (valid) f.el.classList.toggle('has-value', f.el.value.trim().length > 0);
    if (f.err) f.err.classList.toggle('visible', !valid);
    return valid;
  }

  /* Live validation: show error on blur, clear on fix */
  Object.values(fields).forEach(function (f) {
    if (!f.el) return;
    f.el.addEventListener('blur', function () { validateField(f); });
    f.el.addEventListener('input', function () {
      if (f.el.classList.contains('error')) validateField(f);
      f.el.classList.toggle('has-value', f.el.value.trim().length > 0);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var allValid = true;
    Object.values(fields).forEach(function (f) {
      if (f.el && !validateField(f)) allValid = false;
    });

    if (!allValid) {
      var firstError = form.querySelector('.form-input.error, .form-textarea.error');
      if (firstError) firstError.focus();
      return;
    }

    var btn = document.getElementById('submitBtn');
    if (btn) { btn.textContent = 'שולח…'; btn.disabled = true; }

    /* Simulate submission — replace with real endpoint */
    setTimeout(function () {
      form.style.display = 'none';
      if (successEl) successEl.classList.add('visible');
    }, 1200);
  });
})();


/* ============================================================
   LAZY IMAGE FADE
   ============================================================ */

(function initLazyImages() {
  document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
    img.style.opacity = img.complete ? '1' : '0';
    img.style.transition = 'opacity 0.4s ease';
    img.addEventListener('load', function () { img.style.opacity = '1'; });
  });
})();
