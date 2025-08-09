// script.js

// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('nav ul');
if (mobileMenu && navMenu) {
  mobileMenu.addEventListener('click', function() {
    navMenu.classList.toggle('active');
  });
}

// Smooth Scrolling for Navigation Links
const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back to Top Button
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });

  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Movie Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const movieCards = document.querySelectorAll('.movie-card');
if (filterBtns.length && movieCards.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      const filterValue = this.getAttribute('data-filter');
      movieCards.forEach(card => {
        const year = card.getAttribute('data-year');
        card.style.display = (filterValue === 'all' || filterValue === year) ? 'block' : 'none';
      });
    });
  });
}

// Animation on Scroll
const sections = document.querySelectorAll('.section');
function checkSections() {
  const triggerBottom = window.innerHeight / 5 * 4;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add('fade-in');
    }
  });
}
window.addEventListener('scroll', checkSections);

// Initialize fade-in class with opacity 0
sections.forEach(section => {
  section.classList.add('fade-in');
  section.style.opacity = '0';
});
