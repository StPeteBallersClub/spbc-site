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
