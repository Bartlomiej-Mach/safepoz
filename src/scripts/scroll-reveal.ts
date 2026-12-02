// Reveals page sections as they enter the viewport without delaying initial rendering.
export function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    return;
  }

  const elements = [
    ...document.querySelectorAll<HTMLElement>(
      [
        '.hero__content',
        '.interlude__content',
        '.service-header__inner',
        '.service-list__header .container',
        '.city-page__header .container',
        '.contact-header__inner',
        '.section-heading',
        '.service-card',
        '.city-page__service',
        '.contact-card',
        '.contact-map__frame',
        '.contact-areas__group',
        '.contact-services__link',
        '.service-page__cover',
        '.service-article',
        '.service-sidebar',
        '.related-services',
        '.service-cta-band__content',
      ].join(','),
    ),
  ];

  if (!elements.length) return;

  elements.forEach((element, index) => {
    element.dataset.scrollReveal = '';

    if (
      element.matches('.service-card, .city-page__service, .contact-card, .contact-services__link')
    ) {
      element.style.setProperty('--reveal-delay', `${(index % 3) * 80}ms`);
    }
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  );

  elements.forEach((element) => observer.observe(element));
  document.body.classList.add('has-scroll-reveal');
}
