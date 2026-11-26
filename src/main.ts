import './style.css';

function initSmoothScroll(): void {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId) as HTMLElement;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    });
  });
}

function initServiceExplanations(): void {
  document.querySelectorAll('.service-row__details').forEach(details => {
    const summary = details.querySelector('.service-row__summary');
    if (!summary) return;

    summary.addEventListener('click', e => {
      e.preventDefault();
      const isOpen = details.hasAttribute('open');
      document.querySelectorAll('.service-row__details[open]').forEach(openDetails => {
        if (openDetails !== details) {
          openDetails.removeAttribute('open');
        }
      });
      if (!isOpen) {
        details.setAttribute('open', '');
      } else {
        details.removeAttribute('open');
      }
    });
  });
}

function init(): void {
  initSmoothScroll();
  initServiceExplanations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}