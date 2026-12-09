/* St. Pete Ballers Club site script
 *
 * SIGN-UP SWITCH
 * Leave SIGNUP_URL empty before launch: every sign-up button says
 * "Get First Access" and leads to the first-access form on the Membership page.
 * When the app is live, paste its address between the quotes, for example
 *   const SIGNUP_URL = "https://app.stpeteballers.com";
 * Every sign-up button on every page then links to the app, the
 * first-access form is hidden, and waiver signing moves from the Google Form
 * to the app, where it is required before anyone can join or play.
 */
const SIGNUP_URL = "";

(function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Sign-up and contact forms: send in the background and show the result on the page,
  // so nobody is sent away to the form service's own thank-you page. If the background
  // request fails for any reason, the form is sent the ordinary way instead.
  document.querySelectorAll('form[data-ajax-form]').forEach(function (form) {
    if (!window.fetch || !window.FormData) return;
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var sending = false;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;
      sending = true;
      var label = button ? button.textContent : '';
      if (button) { button.disabled = true; button.textContent = 'Sending…'; }
      if (status) { status.hidden = true; status.className = 'form-status'; }
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (response) {
          if (!response.ok) throw new Error('Form service answered ' + response.status);
          form.reset();
          if (status) {
            status.textContent = form.dataset.thanks || 'Thanks. We got it and will be in touch.';
            status.className = 'form-status ok';
            status.hidden = false;
          }
          if (button) button.textContent = 'Sent';
        })
        .catch(function () {
          if (button) { button.disabled = false; button.textContent = label; }
          sending = false;
          form.submit();
        });
    });
  });

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  if (SIGNUP_URL) {
    document.querySelectorAll('[data-signup]').forEach(function (a) {
      a.href = SIGNUP_URL;
      if (a.dataset.openLabel) a.textContent = a.dataset.openLabel;
    });
    document.querySelectorAll('[data-prelaunch]').forEach(function (el) { el.hidden = true; });
    document.querySelectorAll('[data-launch]').forEach(function (el) { el.hidden = false; });
    document.querySelectorAll('[data-waiver-link]').forEach(function (a) { a.href = SIGNUP_URL; });
    var join = document.querySelector('.nav-cta');
    if (join) join.href = SIGNUP_URL;
  }
})();
