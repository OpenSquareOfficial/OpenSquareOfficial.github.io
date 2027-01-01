/* Open Square website interactions. No external libraries. */
(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("nav-menu");

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function isMenuOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close after choosing a link
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when tapping or tabbing outside the header
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !header.contains(event.target)) setMenu(false);
  });

  header.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  // Reset when the screen grows to desktop size
  window.matchMedia("(min-width: 900px)").addEventListener("change", function (query) {
    if (query.matches) setMenu(false);
  });

  /* ---------- Copy product link ---------- */
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-copy]");
    if (!button) return;

    var status = button.closest(".card-foot").querySelector(".copy-status");
    var failed = "Copy is not available here. Press and hold the address below to copy it.";

    if (!navigator.clipboard) {
      status.textContent = failed;
      return;
    }

    navigator.clipboard.writeText(button.getAttribute("data-copy")).then(
      function () { status.textContent = "Link copied"; },
      function () { status.textContent = failed; }
    );
  });

  /* ---------- Copyright year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
