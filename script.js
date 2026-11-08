'use strict';

const pages = [...document.querySelectorAll('.page')];
const navigationLinks = [...document.querySelectorAll('.nav-tab, .mobile-nav-tab')];
const mobileNav = document.getElementById('mobileNav');
const menuButton = document.querySelector('.nav-mobile-btn');
const pageTitles = { home: 'Data Scientist', projects: 'Projects', blogs: 'Blog', research: 'Research', books: 'Books', personal: 'Personal', certifications: 'Certifications' };

function closeMobileNav() {
  mobileNav.classList.remove('open');
  mobileNav.inert = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  document.body.style.overflow = '';
}

function showPage(id, moveFocus = false) {
  const validId = pages.some(page => page.id === 'page-' + id) ? id : 'home';
  pages.forEach(page => {
    const active = page.id === 'page-' + validId;
    page.classList.toggle('active', active);
    page.hidden = !active;
  });
  navigationLinks.forEach(link => {
    const active = link.hash === '#' + validId;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  closeMobileNav();
  document.title = 'Sudhanva Savyasachi S — ' + pageTitles[validId];
  if (moveFocus) {
    const heading = document.querySelector('#page-' + validId + ' h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function toggleMobileNav() {
  const open = !mobileNav.classList.contains('open');
  mobileNav.classList.toggle('open', open);
  mobileNav.inert = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) mobileNav.querySelector('a').focus();
}

document.addEventListener('keydown', event => {
  if (!mobileNav.classList.contains('open')) return;
  if (event.key === 'Escape') {
    closeMobileNav();
    menuButton.focus();
  }
  if (event.key === 'Tab') {
    const items = [menuButton, ...mobileNav.querySelectorAll('a')];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
window.addEventListener('hashchange', () => showPage(location.hash.slice(1), true));
navigationLinks.forEach(link => link.addEventListener('click', () => {
  if (link.hash === location.hash) { closeMobileNav(); showPage(link.hash.slice(1), true); }
}));
window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMobileNav(); });

function filterProjects(category, button) {
  document.querySelectorAll('.filter-btn').forEach(item => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  document.querySelectorAll('.proj-card').forEach(card => {
    const hidden = category !== 'all' && card.dataset.cat !== category;
    card.classList.toggle('hidden', hidden);
    card.hidden = hidden;
  });
}

document.querySelectorAll('.filter-btn').forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
document.querySelectorAll('a[target="_blank"]').forEach(link => { link.rel = 'noopener noreferrer'; });
document.querySelectorAll('.info-btn').forEach(button => { button.tabIndex = 0; button.setAttribute('role', 'note'); });
showPage(location.hash.slice(1));
