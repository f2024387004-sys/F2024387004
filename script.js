 window.addEventListener('DOMContentLoaded', () => {
    const projectsSection = document.querySelector('#projects');
    const projectCards = document.querySelectorAll('.projects .project');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          // Fade in the section
          projectsSection.classList.add('show');

          // Fade in each project card with stagger
          projectCards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('show');
            }, index * 200); // 200ms delay between each card
          });

          obs.unobserve(entry.target); // animate only once
        }
      });
    }, { threshold: 0.1 });

    observer.observe(projectsSection);
  });

