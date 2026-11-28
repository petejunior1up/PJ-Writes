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
    'last-letter': { title: 'The Last Letter', meta: 'Creative Writing · Demonstration Sample', content: '<p>The full original story is being prepared for publication. This is an original demonstration sample, not commissioned client work.</p><p>Theme: ambition, sacrifice, family and the meaning of success.</p>' },
    'mirembe-profile': { title: 'Mirembe Ridge Coffee & Stay', meta: 'Business Writing · Company Profile · Fictional Concept Brand', content: `<p><strong>Concept project:</strong> Mirembe Ridge is a fictional demonstration brand, not a commissioned client.</p><h3>Discover the comfort of a slower moment.</h3><p>At Mirembe Ridge Coffee &amp; Stay, every visit is an invitation to pause, reconnect and experience the beauty of the Ugandan countryside.</p><p>Created around the idea that meaningful experiences deserve thoughtful spaces, Mirembe Ridge brings together warm hospitality, locally inspired coffee and a peaceful countryside atmosphere.</p><h3>Our Experience</h3><p><strong>A place to unwind.</strong> Whether escaping a busy schedule or looking for somewhere to spend quality time, Mirembe Ridge offers an atmosphere designed around comfort and relaxation.</p><p><strong>Coffee with character.</strong> We celebrate the simple pleasure of a good cup of coffee and the character of local coffee culture.</p><p><strong>Hospitality that feels personal.</strong> A memorable visit is about feeling welcomed, valued and comfortable.</p><h3>Our Philosophy</h3><p>The best experiences are not always the loudest or most extravagant. Sometimes, they are found in a quiet morning, a carefully prepared cup of coffee and the company of people who matter.</p><h3>Our Invitation</h3><p>Take a break from the ordinary. Discover Mirembe Ridge Coffee &amp; Stay — where hospitality meets the beauty of a slower moment.</p><p><em>Pause. Breathe. Experience.</em></p>` },
    'kaweri-campaign': { title: 'Kaweri Highlands Retreat', meta: 'Digital Marketing · Social Campaign · Fictional Concept Brand', content: `<p><strong>Concept project:</strong> Kaweri Highlands Retreat is fictional and created to demonstrate PJ Writes' approach.</p><p><strong>Objective:</strong> Build awareness, inspire interest and encourage enquiries. <strong>Voice:</strong> Warm, elegant and inviting.</p><h3>01 — The Escape</h3><p><strong>Your next escape deserves a better view.</strong></p><p>Sometimes, all you need is a change of scenery. Fresh air. Beautiful landscapes. A peaceful atmosphere. And a little time away from the everyday rush.</p><p>Make room for a different kind of experience at Kaweri Highlands Retreat.</p><p><strong>Call to action:</strong> Tag someone you'd love to share this escape with.</p><p class="sample-tags">#KaweriHighlands #DiscoverUganda #TravelExperiences</p><h3>02 — The Experience</h3><p><strong>Don't just visit somewhere. Experience it.</strong></p><p>The best journeys leave you with more than photographs. They give you moments worth remembering, conversations worth having and experiences that stay with you.</p><p><strong>Call to action:</strong> Send us a message to enquire.</p><p class="sample-tags">#TravelUganda #ExploreMore #WeekendEscape</p><h3>03 — The Invitation</h3><p><strong>A little distance from routine. A lot closer to what matters.</strong></p><p>Imagine a day without the usual rush. Time to explore, relax and reconnect with the things that make life enjoyable.</p><p>Make your next break count. Kaweri Highlands Retreat welcomes you to discover a different side of relaxation.</p><p><strong>Call to action:</strong> Start planning your next break.</p><p class="sample-tags">#UgandaTourism #TravelInspiration #KaweriHighlands</p><h3>Campaign approach</h3><p><strong>Awareness:</strong> Introduce the destination. <strong>Interest:</strong> Help visitors imagine the experience. <strong>Enquiry:</strong> Encourage a clear next step.</p>` },
    'last-light': { title: 'The Last Light at the Station', meta: 'Creative Writing · Literary Fiction · Original Demonstration Sample', content: `<p><strong>Original concept story:</strong> Written for the PJ Writes portfolio; not commissioned client work.</p><p>The last train had left twenty minutes ago.</p><p>Yet Daniel remained seated on the old wooden bench, his suitcase beside him and his eyes fixed upon the railway line disappearing into the evening.</p><p>He had spent eleven years convincing himself that leaving was the same as succeeding.</p><p>Eleven years of missed birthdays, unanswered calls and promises postponed until a more convenient tomorrow.</p><p>He had built a life in a distant city. His name appeared on office doors. His signature carried weight. People who had once overlooked him now waited for his approval.</p><p>And still, something within him remained unfinished.</p><p>His phone vibrated. A message from home: <em>Your mother still asks when you're coming.</em></p><p>Daniel read it twice.</p><p>He remembered the last conversation they had shared. She had asked whether he was eating properly. He had answered with a hurried description of a business meeting.</p><p>She had laughed softly. “Daniel, I asked about your meals, not your achievements.”</p><p>He had smiled then, barely listening. Now, beneath the station's fading lights, those words returned with an unfamiliar heaviness.</p><p>He opened his suitcase and found an envelope tucked between two shirts. It was a letter she had given him before his departure years earlier. He had never found the time to read it.</p><p><em>My son, the world will teach you to measure your life by what you acquire. It will count your promotions, your possessions and the number of people who know your name.</em></p><p><em>But when the noise becomes unbearable, remember this: you are not travelling merely to become someone. You are travelling so that one day you may return with something worth sharing.</em></p><p><em>Do not become so successful at chasing tomorrow that you forget the people who loved you yesterday. Your mother.</em></p><p>Daniel lowered the letter. For the first time in years, he did not think about his next appointment, his next investment or the next opportunity waiting somewhere beyond the horizon.</p><p>He thought about a small kitchen, a familiar voice and a chair that had probably remained empty at the dinner table.</p><p>He stood. The station attendant was locking the office when Daniel approached.</p><p>“Excuse me,” he said. “When is the first train back?”</p><p>The attendant checked the timetable. “Six in the morning.”</p><p>Daniel nodded. For once, he had nowhere more important to be.</p><p>He sat down again, but this time he was not waiting for a train to take him away.</p><p>He was waiting for one to take him home.</p><p><em>End.</em></p>` }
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
