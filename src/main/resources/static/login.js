// Login page: fills in the CSRF token and shows why the last login attempt failed.
(function () {
  'use strict';
  // Spring Security sets the CSRF token in a cookie; the form must send it back as a hidden field.
  const m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
  const csrf = document.getElementById('csrf');
  if (m && csrf) csrf.value = decodeURIComponent(m[1]);

  // The server redirects back with ?error, ?locked or ?busy; turn that into a friendly message.
  // textContent (not innerHTML) keeps the page safe from injected markup.
  const msg = document.getElementById('login-msg');
  const q = window.location.search;
  if (q.indexOf('locked') !== -1) show('Too many failed attempts. Try again in 15 minutes.');
  else if (q.indexOf('busy') !== -1) show('Logins are paused briefly due to unusual activity. Try again in a minute.');
  else if (q.indexOf('error') !== -1) show('Incorrect username or password.');

  function show(text) { msg.textContent = text; msg.hidden = false; }
})();
