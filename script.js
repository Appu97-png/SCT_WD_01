// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Sticky Nav Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 48) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section');
  let scrollPos = window.scrollY + 100;
  sections.forEach((sec) => {
    const id = sec.getAttribute('id');
    if (scrollPos >= sec.offsetTop) {
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      const currentLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if(currentLink) currentLink.classList.add('active');
    }
  });
});

// Smooth animate on scroll (entrance animation)
const animatedSections = document.querySelectorAll('.animate');
const animateInView = () => {
  animatedSections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight - 80) {
      section.classList.add('visible');
    }
  });
};
window.addEventListener('scroll', animateInView);
window.addEventListener('DOMContentLoaded', animateInView);

// Close nav on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});
