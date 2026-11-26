// Shared navigation, reveal animations, rotating home-page intro, and footer year.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const role = document.getElementById('rotating-role');
  if (role) {
    const details = ['Full Stack Developer', 'Creative Problem Solver', 'Lifelong Learner', 'Builder of Digital Experiences'];
    let index = 0;
    setInterval(() => {
      role.classList.add('fade-out');
      setTimeout(() => {
        index = (index + 1) % details.length;
        role.textContent = details[index];
        role.classList.remove('fade-out');
      }, 260);
    }, 2600);
  }
});
