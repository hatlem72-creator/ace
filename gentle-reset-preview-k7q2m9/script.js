/* A Gentle Reset · landing page behaviour */
(function () {
  "use strict";
  var cfg = window.GR_CONFIG || {};
  var prices = cfg.prices || {};
  var links = cfg.links || {};

  // Prices from the config at the top of index.html
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var key = el.getAttribute("data-price");
    if (prices[key] != null) el.textContent = prices[key];
  });
  var saving = document.querySelector("[data-saving]");
  if (saving && prices.book != null && prices.app != null && prices.bundle != null) {
    saving.textContent = prices.book + prices.app - prices.bundle;
  }

  // Buy buttons: Payhip links go here (set in GR_CONFIG.links)
  document.querySelectorAll("[data-buy]").forEach(function (el) {
    var key = el.getAttribute("data-buy");
    el.setAttribute("href", links[key] || "#");
  });

  // Placeholder buttons must not jump or pretend to take payment
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  // Header shadow after scrolling
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Gentle fade/slide-in on scroll
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // small stagger for siblings in the same group
        var group = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); }) : [el];
        var i = Math.max(0, group.indexOf(el));
        el.style.setProperty("--d", Math.min(i, 4) * 0.09 + "s");
        el.classList.add("is-visible");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }


  // Placeholder forms (One Good Word, Try Day 1): no backend yet, so never pretend to submit
  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".gw-soon");
      if (note) note.hidden = false;
    });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
