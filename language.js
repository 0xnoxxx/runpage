// Shows one language at a time. Without scripts both are readable, one below the other.
const sections = [...document.querySelectorAll('section')];
const buttons = [...document.querySelectorAll('nav button')];
function show(lang) {
  sections.forEach((s) => s.classList.toggle('on', s.lang === lang));
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.value === lang)));
  document.documentElement.lang = lang;
}
document.documentElement.classList.add('js');
buttons.forEach((b) => b.addEventListener('click', () => show(b.value)));
show(location.hash === '#tr' || (location.hash !== '#en' && /^tr\b/i.test(navigator.language)) ? 'tr' : 'en');
