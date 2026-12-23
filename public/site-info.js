(() => {
  const footer = document.querySelector('footer > div:nth-child(2)');
  if (footer && !footer.querySelector('a[href="./pages.html?page=privacy"]')) {
    const link = document.createElement('a');
    link.href = './pages.html?page=privacy';
    link.textContent = 'Privacy Notice';
    footer.append(link);
  }
  const page = new URLSearchParams(location.search).get('page');
  const descriptions = {
    portfolio:'Explore Pelli Parvam wedding photography, from ceremonies and haldi to bridal portraits and candid moments.',
    story:'Explore the Your Story concept from Pelli Parvam, a future space for couples to revisit their memories.',
    team:'Meet the people behind Pelli Parvam wedding photography and films.',
    films:'Explore wedding films and cinematic stories from Pelli Parvam.',
    services:'Explore Pelli Parvam wedding photography, films and album services, and enquire about packages.',
    contact:'Contact Pelli Parvam about wedding photography, films and your celebration.',
    privacy:'Read the Pelli Parvam privacy notice for website enquiries and services.'
  };
  if (page && descriptions[page]) {
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = descriptions[page];
  }
})();
