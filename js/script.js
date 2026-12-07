// ===== Talha Ahmed — Portfolio Scripts =====

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navAnchors = navLinks.querySelectorAll('a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// Animate skill bars when the Skills section comes into view
const fills = document.querySelectorAll('.fill');
const skillsSection = document.getElementById('skills');

const skillsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      fills.forEach(fill => { fill.style.width = fill.dataset.level + '%'; });
      skillsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

skillsObserver.observe(skillsSection);

// Contact form: validate, then open the visitor's email app addressed to Talha
const form = document.getElementById('contactForm');
const formError = document.getElementById('formError');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  formError.textContent = '';
  formSuccess.style.display = 'none';

  if (!name || !email || !message) {
    formError.textContent = 'Please fill in all fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formError.textContent = 'Please enter a valid email address.';
    return;
  }

  const subject = encodeURIComponent('Portfolio Contact — ' + name);
  const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = 'mailto:a.talha.mym@gmail.com?subject=' + subject + '&body=' + body;

  formSuccess.style.display = 'block';
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
