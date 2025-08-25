// Main JavaScript file for University SRC Homepage

// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNavigationOverlay = document.querySelector('.mobile-navigation-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  function toggleMobileMenu() {
    mobileMenuToggle.classList.toggle('active');
    mobileNavigationOverlay.classList.toggle('active');
    const isExpanded = mobileMenuToggle.classList.contains('active');
    mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
    mobileNavigationOverlay.setAttribute('aria-hidden', !isExpanded);
  }
  
  function closeMobileMenu() {
    mobileMenuToggle.classList.remove('active');
    mobileNavigationOverlay.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    mobileNavigationOverlay.setAttribute('aria-hidden', 'true');
  }
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
  }
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
  
  document.addEventListener('click', function(event) {
    if (mobileNavigationOverlay.classList.contains('active') && 
        !mobileNavigationOverlay.contains(event.target) && 
        !mobileMenuToggle.contains(event.target)) {
      closeMobileMenu();
    }
  });
  
  // Header scroll effect
  const siteHeader = document.querySelector('.site-header');
  function handleScroll() {
    if (window.scrollY > 50) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll);
  
  // Smooth scrolling
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        if (mobileMenuToggle.classList.contains('active')) closeMobileMenu();
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
  
  // Section visibility detection
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(section => observer.observe(section));

  // Reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) heroVideo.pause();
  }

  console.log('University SRC Homepage initialized');
});

// Window load
window.addEventListener('load', function() {
  document.body.classList.remove('loading');
  console.log('University SRC Homepage fully loaded');
});

// Multi-carousel functionality
document.addEventListener('DOMContentLoaded', function () {
  const carousels = document.querySelectorAll('.carousel-container');

  carousels.forEach(carousel => {
    const wrapper = carousel.querySelector('.carousel-wrapper');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const indicators = carousel.querySelectorAll('.indicator');
    const prevButton = carousel.querySelector('.carousel-control.prev');
    const nextButton = carousel.querySelector('.carousel-control.next');

    let currentIndex = 0;
    const slideCount = slides.length;

    function updateCarousel() {
      wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
      indicators.forEach((indicator, index) =>
        indicator.classList.toggle('active', index === currentIndex)
      );
      slides.forEach((slide, index) =>
        slide.classList.toggle('active', index === currentIndex)
      );
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slideCount;
      updateCarousel();
    }
    function prevSlide() {
      currentIndex = (currentIndex - 1 + slideCount) % slideCount;
      updateCarousel();
    }
    function goToSlide(index) {
      currentIndex = index;
      updateCarousel();
    }

    if (nextButton) nextButton.addEventListener('click', nextSlide);
    if (prevButton) prevButton.addEventListener('click', prevSlide);
    indicators.forEach((indicator, index) =>
      indicator.addEventListener('click', () => goToSlide(index))
    );

    setInterval(nextSlide, 5000); // auto-slide
  });
});

// Theme Toggle
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const savedTheme = localStorage.getItem('theme');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  if (savedTheme) {
    document.body.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
  } else if (prefersDarkScheme.matches) {
    document.body.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '🌙';
  } else {
    themeIcon.textContent = '☀️';
  }

  function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    themeIcon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('theme', newTheme);
  }

  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
});
