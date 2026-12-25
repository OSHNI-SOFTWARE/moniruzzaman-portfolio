// Navbar background on scroll
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const toggle = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
  toggle.classList.toggle('active');
});
links.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') links.classList.remove('open');
});

// Typewriter effect
const roles = [
  'Product & Technology Leader',
  'Chief Technology Officer',
  'Solution Architect',
  'SaaS & ERP Specialist',
];
const typeTarget = document.getElementById('typewriter');
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function type() {
  const current = roles[roleIdx];
  typeTarget.innerHTML = current.slice(0, charIdx) + '<span class="cursor"></span>';

  if (!deleting && charIdx < current.length) {
    charIdx++;
    setTimeout(type, 70);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1800);
  } else if (deleting && charIdx > 0) {
    charIdx--;
    setTimeout(type, 38);
  } else {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    setTimeout(type, 350);
  }
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  type();
} else {
  typeTarget.textContent = roles[0];
}

// Scroll reveal
const revealEls = document.querySelectorAll('.section, .project-card, .timeline-item, .about-card, .skill-group, .contact-card');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
