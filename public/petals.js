// Decorative hero effect; remove this script and petals.css links to restore the previous design.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'petal-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 12; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.setProperty('--x', (5 + (i * 37 % 91)) + '%');
    petal.style.setProperty('--duration', (15 + (i * 7 % 10)) + 's');
    petal.style.setProperty('--delay', (-i * 2.6) + 's');
    petal.style.setProperty('--size', (9 + (i * 3 % 8)) + 'px');
    petal.style.setProperty('--drift', (i % 2 ? 45 : -45) + 'px');
    layer.append(petal);
  }
  hero.prepend(layer);
})();
