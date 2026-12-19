/* Open Square website interactions. No external libraries. */
(function () {
  "use strict";

  // Official Open Square contact email
  var CONTACT_EMAIL = "opensquare.com@gmail.com";

  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("nav-menu");
  var navLinks = menu.querySelectorAll('a[href^="#"]');
  var desktop = window.matchMedia("(min-width: 768px)");

  // Tells the CSS that the collapsible menu can be used
  document.documentElement.classList.add("js");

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
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  // Close with Escape and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when tapping outside the header
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // Close when keyboard focus leaves the header
  header.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) {
      setMenu(false);
    }
  });

  // Reset when the screen grows to desktop size
  window.addEventListener("resize", function () {
    if (desktop.matches && isMenuOpen()) {
      setMenu(false);
    }
  });

  /* ---------- Header border and current section ---------- */
  var sections = Array.prototype.map.call(navLinks, function (link) {
    return document.querySelector(link.getAttribute("href"));
  });

  var ticking = false;

  function updateOnScroll() {
    var marker = window.scrollY + window.innerHeight * 0.35;

    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;

    var current = 0;

    sections.forEach(function (section, index) {
      if (section.getBoundingClientRect().top + window.scrollY <= marker) {
        current = index;
      }
    });

    if (atBottom) {
      current = sections.length - 1;
    }

    navLinks.forEach(function (link, index) {
      if (index === current) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    header.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  window.addEventListener("resize", updateOnScroll);
  updateOnScroll();

  /* ---------- Contact email ---------- */
  if (CONTACT_EMAIL) {
    var emailLink = document.createElement("a");

    emailLink.href = "mailto:" + CONTACT_EMAIL;
    emailLink.textContent = CONTACT_EMAIL;

    document.getElementById("email-slot").replaceChildren(emailLink);
  }

  /* ---------- Copyright year ---------- */
  document.getElementById("year").textContent =
    new Date().getFullYear();

})();
