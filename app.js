/**
 * Manjunadha Varma - Portfolio client-side scripts
 * Contains: Theme Toggle, Typing Animation, Scroll Reveal, Navbar highlights, Form redirects
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. DYNAMIC YEAR
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. THEME SELECTION & TOGGLE
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Retrieve saved theme or default to 'dark'
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.className = 'bi bi-sun-fill';
      themeIcon.style.color = '#f59e0b'; // Amber sun color
    } else {
      themeIcon.className = 'bi bi-moon-stars-fill';
      themeIcon.style.color = ''; // Reset to stylesheet color
    }
  }

  // 3. SCROLL REVEAL (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once visible, stop tracking to avoid repeat transitions on slight scrolling
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // triggers slightly before elements enter view
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. NAVBAR SCROLL EFFECT
  const navbar = document.querySelector('.navbar-custom');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  // 5. NAVBAR SPY (HIGHLIGHT NAV LINKS ON SCROLL)
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section');

  function scrollSpy() {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 100; // offset

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', scrollSpy);

  // (Terminal typing effect visual removed)

  // 7. FORM SUBMISSION VALIDATION & FORM PREVIEW REDIRECT
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const emailField = document.getElementById('form-email');
      const nameField = document.getElementById('form-name');
      const msgField = document.getElementById('form-message');

      if (!nameField.value.trim() || !emailField.value.trim() || !msgField.value.trim()) {
        e.preventDefault();
        alert('Please fill out all fields before sending a message.');
        return;
      }

      // Simple email format verification
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailField.value)) {
        e.preventDefault();
        alert('Please enter a valid email address.');
      }
      
      // Update formspree target dynamically with user email if they wish, 
      // or default is manjunadhavarma123@gmail.com which is already set in the form action
    });
  }

  // 8. CLOSE NAV COLLAPSE ON NAV LINK CLICK (MOBILE)
  const navbarCollapse = document.getElementById('navbarContent');
  const bootstrapCollapse = (navbarCollapse && typeof bootstrap !== 'undefined') ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        if (bootstrapCollapse) {
          bootstrapCollapse.hide();
        } else {
          // Manual fallback if bootstrap JS fails to load or execute
          navbarCollapse.classList.remove('show');
        }
        // Reset hamburger icon transition state
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) toggler.setAttribute('aria-expanded', 'false');
      }
    });
  });

});
