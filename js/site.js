/* =========================================================
   site.js - loaded in the <head> of every page
   1. Theme switch (light / dark) with localStorage memory
   2. Mobile menu button
   3. Current year in the footer
   ========================================================= */

/* ---------- 1. Theme ----------
   Runs before the page paints, so the saved theme is applied
   without a flash of the wrong colours. */
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("horizon-theme");
  } catch (e) {
    saved = null;
  }

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();

document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");

  function labelToggle() {
    var isDark = root.getAttribute("data-theme") === "dark";
    var text = isDark ? "Switch to light theme" : "Switch to dark theme";
    toggle.setAttribute("aria-label", text);
    toggle.setAttribute("title", text);
    toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  if (toggle) {
    labelToggle();

    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);

      try {
        localStorage.setItem("horizon-theme", next);
      } catch (e) {
        /* private mode: the switch still works for this page */
      }

      labelToggle();
    });
  }

  /* ---------- 2. Mobile menu ---------- */
  var navButton = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (navButton && nav) {
    navButton.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navButton.setAttribute("aria-expanded", open ? "true" : "false");
      navButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  /* ---------- 3. Footer year ---------- */
  var yearSlot = document.getElementById("year");
  if (yearSlot) {
    yearSlot.textContent = new Date().getFullYear();
  }
});
