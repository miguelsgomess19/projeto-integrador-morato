// ============================================================
// PORTFÓLIO MIGUEL GOMES - JAVASCRIPT INTERATIVIDADE
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  // ============================================================
  // NAVBAR SCROLL EFFECT
  // ============================================================
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================================
  // MOBILE MENU TOGGLE
  // ============================================================
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal, .section-header, .project-card, .contact-item, .skill-tag, .about-text p, .profile-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach((el, index) => {
    el.classList.add('reveal');
    // Stagger animation delay
    el.style.transitionDelay = `${Math.min(index * 80, 400)}ms`;
    revealObserver.observe(el);
  });

  // ============================================================
  // PARALLAX EFFECT ON HERO
  // ============================================================
  const hero = document.querySelector('.hero');
  const heroBgElements = hero ? hero.querySelectorAll('::before, ::after') : [];

  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        const scrolled = window.pageYOffset;
        if (hero && scrolled < hero.offsetHeight) {
          // Subtle parallax on pseudo-elements would be handled via CSS
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // ============================================================
  // CONTACT FORM HANDLING
  // ============================================================
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      // Show loading state
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
      submitBtn.disabled = true;

      // Simulate form submission (replace with actual Formspree/Netlify/EmailJS integration)
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado!';
        submitBtn.style.background = 'linear-gradient(135deg, #00b894 0%, #00d4aa 100%)';

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          contactForm.reset();
        }, 2000);
      }, 1500);
    });
  }

  // ============================================================
  // PROFILE IMAGE LOAD ERROR HANDLING
  // ============================================================
  const profileImages = document.querySelectorAll('.profile-photo, .about-photo');

  profileImages.forEach(img => {
    img.addEventListener('error', function() {
      // Fallback to placeholder if image fails to load
      this.style.display = 'none';
      const placeholder = document.createElement('div');
      placeholder.className = 'img-placeholder';
      placeholder.innerHTML = '<i class="fas fa-user-circle"></i>';
      placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--color-accent-dim);
        color: var(--color-accent);
        font-size: 4rem;
      `;
      this.parentNode.appendChild(placeholder);
    });
  });

  // ============================================================
  // ACTIVE NAV LINK ON SCROLL
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinksItems = document.querySelectorAll('.nav-links a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-100px 0px -60% 0px'
  });

  sections.forEach(section => navObserver.observe(section));

  // ============================================================
  // CURSOR TRAIL EFFECT (OPTIONAL - SUBTLE)
  // ============================================================
  // Disabled by default - uncomment to enable
  /*
  const cursor = document.createElement('div');
  cursor.className = 'cursor-trail';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: var(--color-accent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    opacity: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.2s, width 0.3s, height 0.3s;
    mix-blend-mode: difference;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.opacity = '0.3';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  document.querySelectorAll('a, button, .project-card, .social-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.opacity = '0.3';
    });
  });
  */

  console.log('%c🚀 Portfólio do Miguel Gomes carregado com sucesso!', 'color: #00d4aa; font-size: 1.2rem; font-weight: bold;');
  console.log('%cDesenvolvido com HTML, CSS e JavaScript puros', 'color: #71717a; font-size: 0.9rem;');
});