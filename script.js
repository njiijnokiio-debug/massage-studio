const body = document.body;
const menu = document.querySelector('.menu-panel');
const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menuToggle.setAttribute('aria-expanded', String(open));
  body.classList.toggle('menu-open', open);
}

menuToggle.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const testimonials = [...document.querySelectorAll('.testimonial')];
const counter = document.querySelector('.testimonial-controls b');
let currentTestimonial = 0;

function showTestimonial(index) {
  currentTestimonial = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((testimonial, position) => {
    testimonial.classList.toggle('active', position === currentTestimonial);
  });
  counter.textContent = String(currentTestimonial + 1);
}

document.querySelectorAll('.testimonial-controls button').forEach((button) => {
  button.addEventListener('click', () => {
    const offset = button.dataset.direction === 'next' ? 1 : -1;
    showTestimonial(currentTestimonial + offset);
  });
});
