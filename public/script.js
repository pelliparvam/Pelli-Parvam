document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('#navigation, footer > div:nth-child(2)').forEach(container => {
  const storyLink = [...container.querySelectorAll('a')].find(link => link.textContent.trim() === 'Our Story');
  const teamLink = document.createElement('a');
  teamLink.href = './pages.html?page=team'; teamLink.textContent = 'Our Team';
  storyLink.after(teamLink);
});
const destinations = {'Our Story':'story','Portfolio':'portfolio','Films':'films','Services & Packages':'services','Contact':'contact','Check Availability':'contact','View Our Work':'portfolio','Enquire about your story':'contact','Enquire about films':'films','Enquire about packages':'services'};
document.querySelectorAll('a').forEach(link => {
  const destination = destinations[link.textContent.trim()];
  if (destination) link.href = './pages.html?page=' + destination;
});
const header = document.querySelector('#header');
document.querySelectorAll('a').forEach(link => { if(link.textContent.trim()==='Our Story') link.textContent='Your Story'; });
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, {passive:true}); updateHeader();
menu.addEventListener('click', () => { const open = navigation.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
navigation.addEventListener('click', event => { if(event.target.closest('a')) { navigation.classList.remove('open'); menu.setAttribute('aria-expanded','false'); } });
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }, { threshold: 0.1 });
  document.querySelectorAll('.heading, .photo, .portfolio-copy, .story blockquote, .story p, .film-image, .films > div:last-child, .cards article, .contact > h2').forEach(element => {
    element.classList.add('reveal'); observer.observe(element);
  });
}
document.querySelector('#enquiry').addEventListener('submit', async event => {
  event.preventDefault();
  const status = document.querySelector('#status');
  try {
    const response = await fetch('/api/enquiry', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))});
    if (!response.ok) throw Error();
    status.textContent = 'Preview successful. Your enquiry was not sent or saved.';
  } catch { status.textContent = 'Could not process the preview. Please try again.'; }
});
