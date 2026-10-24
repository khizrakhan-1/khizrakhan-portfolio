/* =========================================================
   NAVBAR — scroll state + mobile menu
   ========================================================= */
   const navbar = document.getElementById('navbar');
   const menuToggle = document.querySelector('.menu-toggle');
   const navLinks = document.querySelector('.nav-links');
   
   menuToggle.addEventListener('click', () => {
       menuToggle.classList.toggle('active');
       navLinks.classList.toggle('active');
   });
   
   document.querySelectorAll('.nav-links a').forEach(link => {
       link.addEventListener('click', () => {
           menuToggle.classList.remove('active');
           navLinks.classList.remove('active');
       });
   });
   
   /* =========================================================
      SCROLL PROGRESS BAR
      ========================================================= */
   const scrollProgress = document.getElementById('scrollProgress');
   
   function updateScrollProgress() {
       const scrollTop = window.scrollY;
       const docHeight = document.documentElement.scrollHeight - window.innerHeight;
       const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
       scrollProgress.style.width = pct + '%';
   }
   
   /* =========================================================
      NAVBAR SCROLL STATE
      ========================================================= */
   function updateNavbarState() {
       if (window.scrollY > 30) {
           navbar.classList.add('scrolled');
       } else {
           navbar.classList.remove('scrolled');
       }
   }
   
   /* =========================================================
      ACTIVE NAV LINK ON SCROLL
      ========================================================= */
   const sections = document.querySelectorAll('section');
   const navItems = document.querySelectorAll('.nav-links a');
   
   function updateActiveLink() {
       let current = '';
       sections.forEach(section => {
           if (window.scrollY >= section.offsetTop - 140) {
               current = section.id;
           }
       });
       navItems.forEach(item => {
           item.classList.toggle('active', item.getAttribute('href') === '#' + current);
       });
   }
   
   /* Combined scroll handler (throttled via rAF) */
   let ticking = false;
   window.addEventListener('scroll', () => {
       if (!ticking) {
           window.requestAnimationFrame(() => {
               updateScrollProgress();
               updateNavbarState();
               updateActiveLink();
               ticking = false;
           });
           ticking = true;
       }
   });
   
   /* Initialize on load */
   updateScrollProgress();
   updateNavbarState();
   updateActiveLink();
   
   /* =========================================================
      SMOOTH SCROLL
      ========================================================= */
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
       anchor.addEventListener('click', function (e) {
           const id = this.getAttribute('href');
           if (id === '#') return;
           const target = document.querySelector(id);
           if (target) {
               e.preventDefault();
               window.scrollTo({
                   top: target.offsetTop - 70,
                   behavior: 'smooth'
               });
           }
       });
   });
   
   /* =========================================================
      TYPING EFFECT
      ========================================================= */
   const typedEl = document.getElementById('typedText');
   const phrases = [
       'Frontend Developer',
       'React Native Developer',
       'UI Enthusiast',
       'Problem Solver'
   ];
   let phraseIndex = 0;
   let charIndex = 0;
   let isDeleting = false;
   
   function typeLoop() {
       const current = phrases[phraseIndex];
       if (isDeleting) {
           charIndex--;
       } else {
           charIndex++;
       }
       typedEl.textContent = current.substring(0, charIndex);
   
       let delay = isDeleting ? 45 : 90;
   
       if (!isDeleting && charIndex === current.length) {
           delay = 1600;
           isDeleting = true;
       } else if (isDeleting && charIndex === 0) {
           isDeleting = false;
           phraseIndex = (phraseIndex + 1) % phrases.length;
           delay = 350;
       }
       setTimeout(typeLoop, delay);
   }
   typeLoop();
   
   /* =========================================================
      INTERSECTION OBSERVER — reveal on scroll
      ========================================================= */
   const revealTargets = document.querySelectorAll(
       '.foundation-card, .toolkit-section, .tools-section, ' +
       '.timeline-item, .project-card, .card, .learning-card, ' +
       '.hero-stats .stat-card, .section-header'
   );
   
   const revealObserver = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
           if (entry.isIntersecting) {
               entry.target.classList.add('animate');
               revealObserver.unobserve(entry.target);
           }
       });
   }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
   
   revealTargets.forEach(el => revealObserver.observe(el));
   
   /* =========================================================
      ANIMATED COUNTERS
      ========================================================= */
   const counters = document.querySelectorAll('.counter');
   const counterObserver = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
           if (entry.isIntersecting) {
               const el = entry.target;
               const target = +el.dataset.target;
               let current = 0;
               const step = Math.max(1, Math.floor(target / 40));
               const tick = () => {
                   current += step;
                   if (current >= target) {
                       el.textContent = target + '+';
                   } else {
                       el.textContent = current;
                       requestAnimationFrame(tick);
                   }
               };
               tick();
               counterObserver.unobserve(el);
           }
       });
   }, { threshold: 0.5 });
   
   counters.forEach(c => counterObserver.observe(c));
   
   /* =========================================================
      CURSOR GLOW (desktop only)
      ========================================================= */
   const cursorGlow = document.getElementById('cursorGlow');
   if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
       let glowX = 0, glowY = 0;
       let currentX = 0, currentY = 0;
   
       window.addEventListener('mousemove', (e) => {
           glowX = e.clientX;
           glowY = e.clientY;
       });
   
       function animateGlow() {
           currentX += (glowX - currentX) * 0.15;
           currentY += (glowY - currentY) * 0.15;
           cursorGlow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
           requestAnimationFrame(animateGlow);
       }
       animateGlow();
   }
   
   /* =========================================================
      TILT EFFECT (3D hover)
      ========================================================= */
   const tiltEls = document.querySelectorAll('.tilt');
   const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
   
   if (supportsHover) {
       tiltEls.forEach(el => {
           el.addEventListener('mousemove', (e) => {
               const rect = el.getBoundingClientRect();
               const x = e.clientX - rect.left;
               const y = e.clientY - rect.top;
               const centerX = rect.width / 2;
               const centerY = rect.height / 2;
               const rotateX = ((y - centerY) / centerY) * -5;
               const rotateY = ((x - centerX) / centerX) * 5;
               el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.015)`;
           });
   
           el.addEventListener('mouseleave', () => {
               el.style.transform = '';
           });
       });
   }
   
   /* =========================================================
      MAGNETIC BUTTONS
      ========================================================= */
   const magneticBtns = document.querySelectorAll('.magnetic');
   if (supportsHover) {
       magneticBtns.forEach(btn => {
           btn.addEventListener('mousemove', (e) => {
               const rect = btn.getBoundingClientRect();
               const x = e.clientX - rect.left - rect.width / 2;
               const y = e.clientY - rect.top - rect.height / 2;
               btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
           });
   
           btn.addEventListener('mouseleave', () => {
               btn.style.transform = '';
           });
       });
   }
   
   /* =========================================================
      PLACEHOLDER FORM HANDLER
      ========================================================= */
   const contactForm = document.querySelector('#contact-form');
   if (contactForm) {
       contactForm.addEventListener('submit', function (e) {
           e.preventDefault();
           alert('Thank you for your message! I will get back to you soon.');
           this.reset();
       });
   }