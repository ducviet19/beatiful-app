/**
 * Velora Landing Page - JavaScript
 * Handles mobile menu, scroll effects, and interactions
 */

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

/**
 * Mobile Menu Toggle
 */
function toggleMobileMenu() {
  mobileMenuBtn.classList.toggle('active');
  mobileMenu.classList.toggle('active');
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking on links
document.querySelectorAll('.mobile-nav-links a, .mobile-cta').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    mobileMenu.classList.remove('active');
  });
});

/**
 * Navbar Scroll Effect
 */
let lastScrollY = window.scrollY;
let ticking = false;

function updateNavbar() {
  const scrollY = window.scrollY;

  // Add shadow on scroll
  if (scrollY > 50) {
    navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
  } else {
    navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    navbar.style.background = 'rgba(255, 255, 255, 0.9)';
  }

  lastScrollY = scrollY;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateNavbar);
    ticking = true;
  }
});

/**
 * Smooth Scroll for Anchor Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');

    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetElement.offsetTop - navbarHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/**
 * Intersection Observer for Fade-in Animations
 */
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeInObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in to sections
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  fadeInObserver.observe(section);
});

// Make hero visible immediately
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'translateY(0)';

/**
 * Service Cards Hover Effect
 */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
    card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = 'none';
  });
});

/**
 * Feature Cards Hover Effect
 */
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = '#FECDD3';
    card.style.boxShadow = '0 10px 40px rgba(244, 63, 94, 0.1)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '#E5E5E5';
    card.style.boxShadow = 'none';
  });
});

/**
 * Stats Counter Animation
 */
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const end = parseInt(target);
  const increment = end / (duration / 16);
  const suffix = target.replace(/[0-9]/g, '');

  function updateCounter() {
    start += increment;
    if (start < end) {
      element.textContent = Math.floor(start) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  }

  updateCounter();
}

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const target = stat.textContent;
        stat.textContent = '0';
        animateCounter(stat, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

/**
 * Floating Cards Animation Enhancement
 */
document.querySelectorAll('.floating-card').forEach((card, index) => {
  card.style.animationDelay = `${index * 0.5}s`;
});

/**
 * Phone Mockup Tilt Effect on Mouse Move
 */
const phoneMockup = document.querySelector('.phone-mockup');
const heroVisual = document.querySelector('.hero-visual');

if (phoneMockup && heroVisual && window.innerWidth > 1024) {
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 50;
    const rotateY = (centerX - x) / 50;

    phoneMockup.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  heroVisual.addEventListener('mouseleave', () => {
    phoneMockup.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    phoneMockup.style.transition = 'transform 0.5s ease-out';
  });

  heroVisual.addEventListener('mouseenter', () => {
    phoneMockup.style.transition = 'none';
  });
}

/**
 * Prefers Reduced Motion Check
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Disable animations for users who prefer reduced motion
  document.querySelectorAll('.floating-card').forEach(card => {
    card.style.animation = 'none';
  });

  document.querySelector('.scroll-indicator')?.remove();
}

/**
 * Bento Steps Interactive - Timeline Controller
 */
const bentoCards = document.querySelectorAll('.bento-card');
const timelineDots = document.querySelectorAll('.timeline-dot');
const timelineFill = document.querySelector('.timeline-fill');

let currentStep = 1;

function setActiveStep(step) {
  currentStep = step;

  // Update cards
  bentoCards.forEach(card => {
    const cardStep = parseInt(card.dataset.step);
    card.classList.toggle('active', cardStep === step);
  });

  // Update timeline dots
  timelineDots.forEach(dot => {
    const dotStep = parseInt(dot.dataset.step);
    dot.classList.toggle('active', dotStep <= step);
  });

  // Update timeline fill
  if (timelineFill) {
    const fillPercentage = ((step - 1) / 2) * 100;
    timelineFill.style.width = `${fillPercentage}%`;
  }
}

// Card hover events
bentoCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const step = parseInt(card.dataset.step);
    setActiveStep(step);
  });

  card.addEventListener('click', () => {
    const step = parseInt(card.dataset.step);
    setActiveStep(step);
  });
});

// Timeline dot click events
timelineDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const step = parseInt(dot.dataset.step);
    setActiveStep(step);
  });
});

// Initialize
if (bentoCards.length > 0) {
  setActiveStep(1);
}

console.log('Velora Landing Page loaded successfully');
