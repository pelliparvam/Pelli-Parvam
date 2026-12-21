// Only hide elements after JavaScript and the observer are available.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const targets = document.querySelectorAll('.inner-page .page-intro > :not(.rangoli), .inner-page .portfolio-grid article, .inner-page .split > *, .inner-page .film-grid article, .inner-page .service-list article, .inner-page .team-card, .inner-page .contact-layout > *, .inner-page .package-note, .inner-page .page-closing > *, .inner-page .team-signoff, .services-introduction > *, .services-heading, .offering, .package-panel, .detail-row, .package-card, .journey-grid article, .services-faq > *');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  targets.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', (index % 3) * 70 + 'ms');
    element.classList.add('motion-reveal');
    observer.observe(element);
  });
}
