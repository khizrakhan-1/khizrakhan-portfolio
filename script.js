/* ============================================================
   Khizra Khan — Portfolio Scripts
   ============================================================ */
   (function () {
    'use strict';
  
    // ---------- Navbar scroll state ----------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
  
    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
      updateActiveLink();
    }
  
    window.addEventListener('scroll', onScroll, { passive: true });
  
    // ---------- Active nav link (scroll spy) ----------
    function updateActiveLink() {
      let current = '';
      sections.forEach(function (section) {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + current) {
          link.classList.add('active');
        }
      });
    }
  
    // ---------- Mobile menu ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');
  
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  
    // ---------- Scroll reveal ----------
    const revealElements = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
  
      revealElements.forEach(function (el) { observer.observe(el); });
    } else {
      revealElements.forEach(function (el) { el.classList.add('visible'); });
    }
  
    // ---------- Simultaneous fast counters ----------
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;
  
    function animateAllCounters() {
      if (countersStarted) return;
      countersStarted = true;
  
      statNumbers.forEach(function (el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
  
        const duration = 900;
        const start = performance.now();
        const startValue = 0;
  
        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(startValue + (target - startValue) * eased);
          el.textContent = current;
  
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target; // ensure exact final
          }
        }
  
        requestAnimationFrame(tick);
      });
    }
  
    if ('IntersectionObserver' in window) {
      const counterSection = document.querySelector('.hero-stats');
      if (counterSection) {
        const counterObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                animateAllCounters();
                counterObserver.disconnect();
              }
            });
          },
          { threshold: 0.3 }
        );
        counterObserver.observe(counterSection);
      }
    } else {
      // Fallback: numbers are already correct in HTML
    }
  
  })();