export function setupScrollAnimations() {
  const targets = document.querySelectorAll(
    '.hero, .stats > .card, .carousel, .slide, .lesson, .mcq-card, .mock-card, .dashboard .dash-item, .module-tabs button'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
}