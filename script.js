// script.js - Week 3: Add JavaScript

// 1. Dark / light mode button
const themeButton = document.getElementById('theme-toggle');

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
}

themeButton.addEventListener('click', function () {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  setTheme(isDark ? 'light' : 'dark');
});

// 2. Contact form check: show an error if the email is empty or wrong
const form = document.querySelector('form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const formStatus = document.getElementById('form-status');

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showEmailError(message) {
  emailError.textContent = message;
  emailInput.classList.add('invalid');
  emailInput.setAttribute('aria-invalid', 'true');
  emailInput.focus();
}

function clearEmailError() {
  emailError.textContent = '';
  emailInput.classList.remove('invalid');
  emailInput.removeAttribute('aria-invalid');
}

form.addEventListener('submit', function (event) {
  event.preventDefault();               // stop the page from reloading
  formStatus.textContent = '';
  const email = emailInput.value.trim();

  if (email === '') {
    showEmailError('Please enter your email address.');
    return;
  }
  if (!isValidEmail(email)) {
    showEmailError('Please enter a valid email, like name@example.com.');
    return;
  }

  clearEmailError();
  formStatus.textContent = 'Thank you! The form is filled in correctly.';
  form.reset();
});

emailInput.addEventListener('input', clearEmailError);

// 3. Back to top button: appears after scrolling down
const topButton = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
  topButton.classList.toggle('visible', window.scrollY > 300);
});

topButton.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
