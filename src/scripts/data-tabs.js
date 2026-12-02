/* Menu dos dados (Google / ChatGPT / Visitas): marca a aba da seção que
   passou da metade da tela. */
export function initDataTabs() {
  const tabs = [...document.querySelectorAll('.tabs a')];
  function mark() {
    let cur = null;
    tabs.forEach((a) => {
      if (document.querySelector(a.getAttribute('href')).getBoundingClientRect().top <= innerHeight * 0.5) cur = a;
    });
    tabs.forEach((a) => {
      if (a === cur) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', mark, { passive: true });
  mark();
}
