const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
const links = Array.from(navigation.querySelectorAll('a'));
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
links.forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', e => { if (!navigation.contains(e.target) && !menuButton.contains(e.target)) closeMenu(); });
const sections = links.map(a => document.querySelector(a.hash)).filter(Boolean);
const updateActive = () => {
  const offset = document.querySelector('.header').offsetHeight + 90;
  let current = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= offset) current = section;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
  links.forEach(a => {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
};
let framePending = false;
window.addEventListener('scroll', () => {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(() => { updateActive(); framePending = false; });
  }
}, { passive: true });
window.addEventListener('resize', () => { if (window.innerWidth > 850) closeMenu(); updateActive(); });
updateActive();

const copyButton = document.querySelector('.contact-copy');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      status.textContent = 'Email copied';
    } catch {
      status.textContent = 'Copy the displayed email address.';
    }
    setTimeout(() => { status.textContent = ''; }, 3000);
  });
}

// Domain filters use real buttons, and hidden cards are removed from accessibility tree.
const skillFilters = [...document.querySelectorAll('.skill-filter')];
const skillCards = [...document.querySelectorAll('.skill-card[data-domain]')];
const skillResults = document.querySelector('#skill-results');
function filterSkills(domain) {
  skillFilters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === domain)));
  skillCards.forEach(card => { card.hidden = domain !== 'all' && card.dataset.domain !== domain; });
  skillResults.classList.toggle('filtered', domain !== 'all');
}
skillFilters.forEach(button => button.addEventListener('click', () => filterSkills(button.dataset.filter)));

// Rotate the professional focus on the hero; respect reduced motion settings.
const rotatingRole = document.querySelector('#rotating-role');
if (rotatingRole && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const roleTitles = ['an HRSD Specialist','an ITOM & Discovery Developer','a CMDB/CSDM Practitioner','a Scoped Application Developer'];
  let roleIndex = 0;
  window.setInterval(() => {
    if (document.hidden) return;
    rotatingRole.classList.add('rotating-out');
    window.setTimeout(() => {
      roleIndex = (roleIndex + 1) % roleTitles.length;
      rotatingRole.textContent = roleTitles[roleIndex];
      rotatingRole.classList.remove('rotating-out');
    }, 210);
  }, 3300);
}
