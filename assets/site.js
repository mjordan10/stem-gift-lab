// STEM Gift Lab: small progressive enhancements. The site works without this file.
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // Mobile menu toggle.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Draft only: buy buttons have no affiliate link yet (href="#", data-affiliate="TODO").
  // Stop the jump to the top of the page and say the link is not live.
  var buttons = document.querySelectorAll('a[data-affiliate="TODO"]');
  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var status = btn.parentNode.querySelector(".buy-status");
      if (status) {
        status.textContent = "Store link coming soon. This page is a draft.";
      }
    });
  });

  // Footer year.
  var year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
