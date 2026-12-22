const businessPhone = '';

// Contact shortcuts: this number powers both desktop and mobile links.
const phoneDigits = businessPhone.replace(/\D/g, '');
const hasBusinessPhone =
  /^\+?[\d\s().-]+$/.test(businessPhone) && phoneDigits.length >= 10 && phoneDigits.length <= 15;

if (hasBusinessPhone) {
  const phoneNumber = `${businessPhone.startsWith('+') ? '+' : ''}${phoneDigits}`;
  document.querySelectorAll('[data-contact]').forEach((link) => {
    link.href = `${link.dataset.contact === 'call' ? 'tel' : 'sms'}:${phoneNumber}`;
    link.removeAttribute('aria-disabled');
    link.removeAttribute('tabindex');
  });
  document.querySelectorAll('[data-contact-pending]').forEach((note) => {
    note.hidden = true;
  });
}

// Mobile navigation: CSS reads aria-expanded to show or hide the menu.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', `${isOpen ? 'Close' : 'Open'} navigation`);
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) setMenuOpen(false);
});

window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false);
});

// The form validates entries and displays a preview without sending or saving data.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const quoteForm = document.querySelector('#quote-form');
const formResult = document.querySelector('#form-result');
const formSummary = document.querySelector('[data-quote-summary]');

// The HTML button starts disabled so the demo cannot submit when JavaScript is off.
quoteForm.querySelector('.form-submit').disabled = false;

function clearFormPreview() {
  formResult.hidden = true;
  formSummary.textContent = '';
}

quoteForm.addEventListener('input', clearFormPreview);
quoteForm.addEventListener('change', clearFormPreview);

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!quoteForm.reportValidity()) return;

  const formData = new FormData(quoteForm);
  const name = String(formData.get('name')).trim();
  const phone = String(formData.get('phone')).trim();

  if (!name || !phone) {
    const emptyField = quoteForm.elements.namedItem(!name ? 'name' : 'phone');
    emptyField.setCustomValidity('Please enter a value, rather than only spaces.');
    emptyField.reportValidity();
    emptyField.addEventListener('input', () => emptyField.setCustomValidity(''), { once: true });
    return;
  }

  // textContent treats user-entered text as text, so it never becomes HTML.
  formSummary.textContent = `${name}: ${formData.get('service')} in ZIP code ${formData.get('zip')}.`;
  formResult.hidden = false;
  formResult.focus({ preventScroll: true });
  formResult.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'instant' : 'smooth',
    block: 'nearest',
  });
});

// Continuous photo strip: CSS handles motion; hidden copies fill the loop.
const photoReel = document.querySelector('.photo-reel');

if (photoReel) {
  const track = photoReel.querySelector('.reel-track');
  const originalGroup = photoReel.querySelector('.reel-group');

  function preparePhotoLoop() {
    track.querySelectorAll('[aria-hidden]').forEach((copy) => copy.remove());
    const distance = originalGroup.getBoundingClientRect().width;
    if (!distance) return;

    // Copies fill the viewport, including on wide screens.
    const copiesNeeded = Math.ceil(photoReel.clientWidth / distance);
    for (let index = 0; index < copiesNeeded; index += 1) {
      const copy = originalGroup.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      track.append(copy);
    }

    track.style.setProperty('--reel-distance', `${distance}px`);
    photoReel.classList.add('is-looping');
  }

  // The observer updates the loop when the layout or photo count changes.
  const reelResizeObserver = new ResizeObserver(preparePhotoLoop);
  reelResizeObserver.observe(photoReel);
  reelResizeObserver.observe(originalGroup);
}

// The footer displays the current year.
document.querySelector('#year').textContent = new Date().getFullYear();
