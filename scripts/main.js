/* ============================================================
   Ritter Concierge Nursing — site interactions
   No third-party scripts. No analytics. No tracking pixels.
   Vanilla JS, accessible, progressive-enhancement only.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Mobile nav drawer ---------- */
  var toggle = document.querySelector('[data-nav-open]');
  var drawer = document.getElementById('nav-drawer');
  var closeBtn = document.querySelector('[data-nav-close]');

  function openDrawer() {
    if (!drawer) return;
    drawer.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    var firstLink = drawer.querySelector('a');
    if (firstLink) firstLink.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (toggle) toggle.focus();
  }
  if (toggle) toggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeDrawer();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.getAttribute('aria-hidden') === 'false') {
      closeDrawer();
    }
  });

  /* ---------- Reveal-on-scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Contact form (HIPAA-safe pattern) ----------
     We do NOT POST to any third-party endpoint. The form
     opens the user's mail client with a structured message,
     so PHI never traverses our infrastructure unencrypted.
     For a true secure intake form, replace with a HIPAA-BAA
     vendor (e.g. Hushmail, Paubox Forms, Formstack HIPAA).
  ------------------------------------------------------- */
  var form = document.getElementById('consult-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get('name') || '').toString().trim();
      var phone = (data.get('phone') || '').toString().trim();
      var email = (data.get('email') || '').toString().trim();
      var care = (data.get('care') || '').toString().trim();
      var when = (data.get('when') || '').toString().trim();
      var notes = (data.get('notes') || '').toString().trim();
      var consent = data.get('consent');

      if (!name || !phone || !consent) {
        alert('Please complete the required fields and acknowledge the privacy notice.');
        return;
      }

      var subject = 'Consultation Request — ' + name;
      var body =
        'New consultation request from the website\n' +
        '----------------------------------------\n\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Email: ' + email + '\n' +
        'Type of care: ' + care + '\n' +
        'Preferred timing: ' + when + '\n\n' +
        'Notes:\n' + notes + '\n\n' +
        '— Sent from ritterconciergenursing.com';

      var mailto = 'mailto:RitterConcierge@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
      window.location.href = mailto;

      var status = document.getElementById('consult-status');
      if (status) {
        status.textContent = 'Opening your email client to finalize and send the request. If nothing happens, please call (510) 367-8507.';
        status.style.display = 'block';
      }
    });
  }

  /* ---------- Mark current nav link ---------- */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });
})();
