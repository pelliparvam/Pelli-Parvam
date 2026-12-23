// Decorative flowers drift across the hero without collecting or blocking interaction.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'gypsophila-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 14; i++) {
    const flower = document.createElement('span');
    flower.className = 'gypsophila-flower';
    flower.style.setProperty('--x', ((i + Math.random()) * 100 / 14) + '%');
    flower.style.setProperty('--duration', (17 + Math.random() * 10) + 's');
    flower.style.setProperty('--delay', (-Math.random() * 17) + 's');
    flower.style.setProperty('--size', (10 + Math.random() * 7) + 'px');
    flower.style.setProperty('--drift', (-38 + Math.random() * 76) + 'px');
    layer.append(flower);
  }
  hero.prepend(layer);
})();
