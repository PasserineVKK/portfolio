document.querySelectorAll('[data-output-open]').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.outputOpen);
  if (!(dialog instanceof HTMLDialogElement)) return;

  trigger.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector('[data-output-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus());
});

document.querySelectorAll('[data-diagram-skeleton]').forEach((stage) => {
  const img = stage.querySelector('img');
  if (!(img instanceof HTMLImageElement)) {
    stage.classList.add('is-loaded');
    return;
  }
  const markLoaded = () => stage.classList.add('is-loaded');
  if (img.complete && img.naturalWidth > 0) {
    markLoaded();
  } else {
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
  }
});

const bookingDialog = document.getElementById('case-uc07-dialog');
if (bookingDialog instanceof HTMLDialogElement) {
  const links = [...bookingDialog.querySelectorAll('.booking-index a')];
  const headings = links.map((link) => document.getElementById(link.getAttribute('href')?.slice(1) ?? ''));

  const updateActiveLink = () => {
    const threshold = bookingDialog.getBoundingClientRect().top + 100;
    let active = -1;
    headings.forEach((heading, index) => {
      if (heading?.getBoundingClientRect().top <= threshold) active = index;
    });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  bookingDialog.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.getElementById(link.getAttribute('href')?.slice(1) ?? '');
      if (!(target instanceof HTMLElement) || !bookingDialog.contains(target)) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      updateActiveLink();
    });
  });
  bookingDialog.addEventListener('scroll', updateActiveLink, { passive: true });
}
