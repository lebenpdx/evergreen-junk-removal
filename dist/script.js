/* Evergreen interactions — plain JavaScript, no packages or build step. */

// Contact shortcuts: one public phone setting powers both desktop and mobile links.
const businessPhone = String(window.EVERGREEN_CONTACT?.phone || '').trim();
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

// Mobile navigation: keep the button, visible menu, and screen-reader label in sync.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.querySelector('.sr-only').textContent = isOpen
    ? 'Close navigation'
    : 'Open navigation';
  navigation.classList.toggle('is-open', isOpen);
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

// Service cards preselect the matching service in the quote form.
const serviceSelect = document.querySelector('#service');
const quoteSection = document.querySelector('#quote');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-service]').forEach((button) => {
  button.addEventListener('click', () => {
    serviceSelect.value = button.dataset.service;
    clearFormPreview();
    quoteSection.scrollIntoView({
      behavior: prefersReducedMotion.matches ? 'instant' : 'smooth',
      block: 'start',
    });
    // Keep keyboard users oriented without a second automatic scroll.
    serviceSelect.focus({ preventScroll: true });
  });
});

// Demo form: validate in the browser and show a preview, without sending or saving data.
// To accept real leads, replace this handler with your chosen form service endpoint.
// Do not put API keys or other private credentials in a static JavaScript file.
const quoteForm = document.querySelector('#quote-form');
const formResult = document.querySelector('#form-result');

// The HTML button starts disabled so the demo cannot submit when JavaScript is off.
quoteForm.querySelector('.form-submit').disabled = false;

function clearFormPreview() {
  formResult.hidden = true;
  formResult.replaceChildren();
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

  const heading = document.createElement('strong');
  heading.textContent = 'Your sample request is ready.';

  const summary = document.createElement('p');
  // textContent treats user-entered text as text, so it never becomes HTML.
  summary.textContent = `${name}: ${formData.get('service')} in ZIP code ${formData.get('zip')}.`;

  const notice = document.createElement('p');
  notice.textContent =
    'This is a preview only. No request was sent, no pickup was booked, and your details have not been saved.';

  formResult.replaceChildren(heading, summary, notice);
  formResult.hidden = false;
  formResult.focus({ preventScroll: true });
  formResult.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'instant' : 'smooth',
    block: 'nearest',
  });
});

// Keep the footer date current.
document.querySelector('#year').textContent = new Date().getFullYear();
