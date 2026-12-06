// navbar
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Toggle
    const burger = document.querySelector('.navbar-burger');
    const menu = document.getElementById(burger?.dataset.target);

    if (burger && menu) {
      burger.addEventListener('click', () => {
        burger.classList.toggle('is-active');
        menu.classList.toggle('is-active');
        burger.setAttribute('aria-expanded', burger.classList.contains('is-active'));
      });
    }

    // 2. Light / Dark Theme Switches (Mobile + Desktop)
    const switches = document.querySelectorAll('.theme-switch');

    function syncSwitches(theme) {
      const isDark = theme === 'dark';
      switches.forEach((btn) => {
        btn.setAttribute('aria-checked', isDark ? 'true' : 'false');
      });
    }

    // Sync initial state on page load
    syncSwitches(document.documentElement.getAttribute('data-theme'));

    switches.forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        syncSwitches(next);
      });
    });
  });



  // Live Clocks: My Time (Seattle / Pacific) vs. Visitor Time
const myTimeEl = document.getElementById('my-time');
const visitorTimeEl = document.getElementById('visitor-time');

if (myTimeEl && visitorTimeEl) {
  const myTimeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const visitorTimeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  function updateClocks() {
    const now = new Date();
    myTimeEl.textContent = myTimeFormatter.format(now);
    visitorTimeEl.textContent = visitorTimeFormatter.format(now);
  }

  updateClocks();
  setInterval(updateClocks, 1000);
}