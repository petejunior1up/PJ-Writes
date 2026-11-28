// ============================================
// PJ WRITES — Interactions
// Accessible, defensive client-side behaviour
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Add a real contact email only after PJ Writes chooses and verifies one.
  // Until then, the form clearly reports that enquiries are not connected.
  const CONTACT_EMAIL = 'xypher404x@gmail.com';

  // Loader: remove even if an unexpected script error occurs later.
  const loader = $('#loader');
  if (loader) {
    window.setTimeout(() => {
      loader.classList.add('hidden');
      window.setTimeout(() => loader.remove(), 650);
    }, 500);
  }

  // Navigation and back-to-top
  const nav = $('#nav');
  const backToTop = $('#backToTop');
  const updateScrollUI = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });

  // Mobile navigation
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');
  const closeMenu = () => {
    if (!hamburger || !navLinks) return;
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  };
  if (hamburger && navLinks) {
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.addEventListener('click', () => {
      const open = !navLinks.classList.contains('active');
      hamburger.classList.toggle('active', open);
      navLinks.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    $$('a', navLinks).forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll reveal; reveal immediately when IntersectionObserver is unavailable.
  const revealElements = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('visible'));
  }

  // Custom cursor: desktop fine pointers only.
  const cursor = $('#cursor');
  const cursorDot = $('#cursorDot');
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (cursor && cursorDot && finePointer && !reducedMotion) {
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, dotX = 0, dotY = 0;
    document.addEventListener('mousemove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    }, { passive: true });
    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      dotX += (mouseX - dotX) * 0.4;
      dotY += (mouseY - dotY) * 0.4;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
    $$('a, button, .service-card, .portfolio-item').forEach(element => {
      element.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      element.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // Portfolio filters
  const filterButtons = $$('.filter-btn');
  const portfolioItems = $$('.portfolio-item');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
      const filter = button.dataset.filter || 'all';
      portfolioItems.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.hidden = !show;
        item.style.opacity = show ? '1' : '0';
      });
    });
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  });

  // FAQ accordion
  $$('.accordion-item').forEach(item => {
    const header = $('.accordion-header', item);
    if (!header) return;
    header.setAttribute('aria-expanded', 'false');
    header.addEventListener('click', () => {
      const willOpen = !item.classList.contains('active');
      $$('.accordion-item').forEach(other => {
        other.classList.remove('active');
        const otherHeader = $('.accordion-header', other);
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Reading modal
  const modal = $('#readingModal');
  const modalBody = $('#modalBody');
  const modalClose = $('#modalClose');
  const previousFocus = { element: null };
  const samples = {
    'last-letter': {
      title: 'The Last Letter',
      meta: 'Creative Writing · Short Story · Original Demonstration Sample',
      content: '<p>The full original story is being prepared for publication. This portfolio entry is an original demonstration sample, not commissioned client work.</p><p>Theme: ambition, sacrifice, family and the meaning of success.</p>'
    }
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (previousFocus.element && typeof previousFocus.element.focus === 'function') previousFocus.element.focus();
  };
  $$('.read-sample').forEach(button => {
    button.addEventListener('click', () => {
      const sample = samples[button.dataset.modal];
      if (!sample || !modal || !modalBody) return;
      previousFocus.element = button;
      modalBody.innerHTML = '';
      const heading = document.createElement('h2');
      heading.textContent = sample.title;
      const meta = document.createElement('p');
      meta.className = 'modal-meta';
      meta.textContent = sample.meta;
      const content = document.createElement('div');
      content.innerHTML = sample.content;
      modalBody.append(heading, meta, content);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', event => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  // Service card detail toggles
  $$('.service-explore').forEach(button => {
    const card = button.closest('.service-card');
    const examples = card && $('.service-examples', card);
    if (!examples) return;
    button.setAttribute('aria-expanded', 'true');
    button.addEventListener('click', () => {
      const hide = examples.style.display !== 'none';
      examples.style.display = hide ? 'none' : '';
      button.textContent = hide ? 'Show Details' : 'Hide Details';
      button.setAttribute('aria-expanded', String(!hide));
    });
  });

  // Enquiry form: validate safely; never claim an enquiry was sent unless a
  // real destination has been configured. Mailto is a hand-off to the visitor's
  // email app, not a server-side form submission.
  const form = $('#enquiryForm');
  const formMessage = $('#formMessage');
  const showMessage = (message, type) => {
    if (!formMessage) return;
    formMessage.textContent = message;
    formMessage.className = 'form-message ' + type;
    formMessage.setAttribute('role', 'status');
  };
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const country = String(data.get('country') || '').trim();
      const service = String(data.get('service') || '').trim();
      const description = String(data.get('description') || '').trim();

      if (!name || !email || !country || !service || !description) {
        showMessage('Please complete all required fields before continuing.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
      }
      if (!CONTACT_EMAIL) {
        showMessage('Thanks for preparing your enquiry. This form is not connected yet, so your message has NOT been sent. Please check back after our contact details are published.', 'error');
        return;
      }
      const subject = encodeURIComponent('PJ Writes project enquiry — ' + service);
      const body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\nCountry: ' + country +
        '\nService: ' + service + '\nDeadline: ' + String(data.get('deadline') || 'Not specified') +
        '\nBudget: ' + String(data.get('budget') || 'Not specified') +
        '\n\nProject description:\n' + description
      );
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
      showMessage('Your email app should open with the enquiry prepared. Review it and press Send to deliver it.', 'success');
    });
  }
});
