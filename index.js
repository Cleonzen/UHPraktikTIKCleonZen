document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Scroll Active Highlight ---
  const sections = document.querySelectorAll('section, .hero-wrapper');
  const navItems = document.querySelectorAll('.nav-links a');

  function makeActive() {
    let scrollPos = window.scrollY || document.documentElement.scrollTop;

    sections.forEach(section => {
      // Offset to trigger earlier
      const top = section.offsetTop - 120;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        let id = section.getAttribute('id');
        if (id) {
          navItems.forEach(item => {
            item.classList.remove('active');
            let href = item.getAttribute('href');
            if (href === `#${id}` || (id === 'home' && href === '#home')) {
              item.classList.add('active');
            }
          });
        }
      }
    });
  }

  window.addEventListener('scroll', makeActive);
  makeActive();

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');

  function checkReveal() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  // Initial check
  checkReveal();

  // --- Welcome Toast Notification ---
  const toast = document.createElement('div');
  toast.id = 'welcome-toast';
  toast.style.position = 'fixed';
  toast.style.bottom = '28px';
  toast.style.right = '28px';
  toast.style.backgroundColor = '#facc15';
  toast.style.color = '#000000';
  toast.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  toast.style.fontSize = '13px';
  toast.style.fontWeight = '800';
  toast.style.padding = '14px 24px';
  toast.style.borderRadius = '4px';
  toast.style.border = '2px solid #000000';
  toast.style.boxShadow = '6px 6px 0px rgba(0, 0, 0, 0.15)';
  toast.style.zIndex = '9999';
  toast.style.transform = 'translateY(100px)';
  toast.style.opacity = '0';
  toast.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
  toast.innerHTML = '👋 Halo! Selamat datang di Portofolio Cleon Zen.';

  document.body.appendChild(toast);

  // Show Toast
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 1000);

  // Hide Toast
  setTimeout(() => {
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 500);
  }, 5000);

});
