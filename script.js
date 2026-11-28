// ============================================
// PJ WRITES — Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 600);
  }, 800);

  // Navigation scroll effect
  const nav = document.getElementById('nav');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // Mobile menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Back to top
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observer.observe(el));

  // Custom cursor
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    dotX += (mouseX - dotX) * 0.4;
    dotY += (mouseY - dotY) * 0.4;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    cursorDot.style.left = dotX + 'px';
    cursorDot.style.top = dotY + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor hover states
  const hoverElements = document.querySelectorAll('a, button, .service-card, .portfolio-item');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  // Portfolio filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
          setTimeout(() => item.style.opacity = '1', 10);
        } else {
          item.style.opacity = '0';
          setTimeout(() => item.style.display = 'none', 300);
        }
      });
    });
  });

  // FAQ Accordion
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      accordionItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Reading Modal
  const modal = document.getElementById('readingModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const readButtons = document.querySelectorAll('.read-sample');

  const samples = {
    'last-letter': {
      title: 'The Last Letter',
      meta: 'Creative Writing · Short Story · Original Demonstration Sample',
      content: `
        <p><em>This is a placeholder for the original short story "The Last Letter". The full text will be inserted here once supplied by the website owner.</em></p>
        <p>An original reflective short story exploring ambition, family, memory and the meaning of success.</p>
        <p>The story begins with a character returning to a quiet house after years away. On the kitchen table sits an unopened letter, written years earlier by someone they once knew well.</p>
        <p>As the letter is opened, memories of choices made and paths not taken surface. The writing moves between the present moment and fragments of the past, examining what success looks like when viewed from a distance.</p>
        <p>The piece is written in a measured, intimate voice — neither dramatic nor sentimental — and concludes with a quiet recognition rather than a resolution.</p>
        <p class="note">Full original text to be added. This sample is provided as a demonstration of the reading experience.</p>
      `
    }
  };

  readButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.modal;
      const sample = samples[key];
      if (sample) {
        modalBody.innerHTML = `
          <h2>${sample.title}</h2>
          <p class="modal-meta">${sample.meta}</p>
          ${sample.content}
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Contact form (demonstration)
  const form = document.getElementById('enquiryForm');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const country = form.country.value.trim();
    const service = form.service.value;
    const description = form.description.value.trim();

    if (!name || !email || !country || !service || !description) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage('Please enter a valid email address.', 'error');
      return;
    }

    // Demo behaviour — replace with actual submission when backend is connected
    showMessage('Thank you. This is a demonstration form. Please email hello@pjwrites.example with your project details. We will respond as soon as possible.', 'success');
    form.reset();
  });

  function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
  }

  // Service card explore (simple expand note)
  document.querySelectorAll('.service-explore').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.service-card');
      const examples = card.querySelector('.service-examples');
      examples.style.display = examples.style.display === 'none' ? 'block' : 'none';
      btn.textContent = examples.style.display === 'none' ? 'Explore Service' : 'Hide Details';
    });
  });
});