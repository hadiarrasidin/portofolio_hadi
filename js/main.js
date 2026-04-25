async function loadComponent(id, file) {
  const response = await fetch(file);
  const html = await response.text();
  document.getElementById(id).innerHTML = html;
}

async function loadAll() {
  await loadComponent('navbar', 'components/navbar.html');
  await loadComponent('hero', 'components/hero.html');
  await loadComponent('about', 'components/about.html');
  await loadComponent('skills', 'components/skills.html');
  await loadComponent('projects', 'components/project.html');
  await loadComponent('contact', 'components/contact.html');

  // Scroll effect navbar
  const navbar = document.getElementById('mainNavbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// Panggil fungsinya!
loadAll();