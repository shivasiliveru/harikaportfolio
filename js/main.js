document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavigation();
  initParticles();
  initScrollReveal();
  initCounters();
  initSkillBars();
  initProjectFilters();
  initCertModal();
  initContactForm();
  initBackToTop();
  initMagneticButtons();
  initActiveNav();
});

/* ========== LOADER ========== */
function initLoader() {
  const loader = document.querySelector('.loading-screen');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 500);
    });
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 2000);
  }
}

/* ========== NAVIGATION ========== */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  if (navbar) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }
}

/* ========== PARTICLES ========== */
function initParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;

  const particleCount = Math.min(30, Math.floor(window.innerWidth / 30));

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    container.appendChild(particle);
  }
}

/* ========== SCROLL REVEAL ========== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  const sectionHeaders = document.querySelectorAll('.section-header');
  const skillCategories = document.querySelectorAll('.skill-category');
  const projectCards = document.querySelectorAll('.project-card');
  const achievementCards = document.querySelectorAll('.achievement-card');
  const certCards = document.querySelectorAll('.cert-card');
  const timeline = document.querySelector('.timeline');
  const aboutText = document.querySelector('.about-text');
  const contactInfo = document.querySelector('.contact-info');
  const contactForm = document.querySelector('.contact-form-wrapper');
  const resumeSidebar = document.querySelector('.resume-sidebar');
  const resumeContent = document.querySelector('.resume-content');
  const achievementItems = document.querySelectorAll('.achievement-item');

  const allElements = [
    ...revealElements,
    ...sectionHeaders,
    ...skillCategories,
    ...projectCards,
    ...achievementCards,
    ...certCards,
    ...achievementItems,
  ];

  if (timeline) allElements.push(timeline);
  if (aboutText) allElements.push(aboutText);
  if (contactInfo) allElements.push(contactInfo);
  if (contactForm) allElements.push(contactForm);
  if (resumeSidebar) allElements.push(resumeSidebar);
  if (resumeContent) allElements.push(resumeContent);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        if (entry.target.classList.contains('stagger-children')) {
          entry.target.classList.add('visible');
        }

        if (entry.target.classList.contains('skill-category')) {
          const fills = entry.target.querySelectorAll('.skill-bar-fill');
          fills.forEach(fill => {
            fill.classList.add('animate');
          });
        }

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  allElements.forEach(el => observer.observe(el));
}

/* ========== COUNTERS ========== */
function initCounters() {
  const counters = document.querySelectorAll('.counter-value');

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target')) || 0;
    const duration = 2000;
    const step = Math.max(1, Math.floor(target / 60));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let current = 0;
          const increment = () => {
            current += step;
            if (current >= target) {
              counter.textContent = target + (counter.getAttribute('data-suffix') || '');
              observer.unobserve(counter);
              return;
            }
            counter.textContent = current + (counter.getAttribute('data-suffix') || '');
            requestAnimationFrame(increment);
          };
          increment();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(counter);
  });
}

/* ========== SKILL BARS ========== */
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  skillBars.forEach(bar => {
    const level = bar.getAttribute('data-level');
    if (level) {
      bar.style.setProperty('--skill-level', level + '%');
    }
  });
}

/* ========== PROJECT FILTERS ========== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projects.forEach(project => {
        if (filter === 'all' || project.getAttribute('data-category') === filter) {
          project.style.display = 'block';
          setTimeout(() => {
            project.style.opacity = '1';
            project.style.transform = 'translateY(0)';
          }, 50);
        } else {
          project.style.opacity = '0';
          project.style.transform = 'translateY(20px)';
          setTimeout(() => {
            project.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ========== CERTIFICATION MODAL ========== */
function initCertModal() {
  const modal = document.getElementById('certModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close');
  const viewBtns = document.querySelectorAll('.cert-action-btn:first-child');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.cert-card');
      if (!card) return;

      const title = card.querySelector('.cert-title')?.textContent || '';
      const issuer = card.querySelector('.cert-issuer')?.textContent || '';
      const date = card.querySelector('.cert-date')?.textContent || '';

      modal.querySelector('.modal-title').textContent = title;
      modal.querySelector('.modal-issuer').textContent = issuer;
      modal.querySelector('.modal-date').textContent = date;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ========== CONTACT FORM ========== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.form-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      const successMsg = document.createElement('div');
      successMsg.className = 'success-message';
      successMsg.innerHTML = 'Message sent successfully! I will get back to you soon.';
      form.appendChild(successMsg);

      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      form.reset();

      setTimeout(() => {
        successMsg.remove();
      }, 4000);
    }, 1500);
  });
}

/* ========== BACK TO TOP ========== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }
  }, { passive: true });
}

/* ========== MAGNETIC BUTTONS ========== */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/* ========== ACTIVE NAV ========== */
function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });
}

/* ========== PARALLAX GLOW ORBS ========== */
document.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.glow-orb');
  orbs.forEach((orb, index) => {
    const speed = (index + 1) * 0.02;
    const x = (window.innerWidth / 2 - e.clientX) * speed;
    const y = (window.innerHeight / 2 - e.clientY) * speed;
    orb.style.transform = `translate(${x}px, ${y}px)`;
  });
});
