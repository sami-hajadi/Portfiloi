document.addEventListener('DOMContentLoaded', function() {
  // Navigation active
  const currentPage = new URLSearchParams(window.location.search).get('page') || 'accueil';
  const navLinks = document.querySelectorAll('nav a');
  
    navLinks.forEach(link => {
        const linkPage = new URLSearchParams(link.search).get('page') || 'accueil';
        if (linkPage === currentPage) {
        link.classList.add('active');
        }
    });

  // Toggle BUT1 / BUT2 sur la page compétences
    const toggleButtons = document.querySelectorAll('.but-toggle-btn');
    const panels = document.querySelectorAll('.but-panel');

    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');

        toggleButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        panels.forEach(p => {
            p.classList.toggle('active', p.id === targetId);
        });
        });
    });

  

  // Smooth scroll pour les ancres
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
});
