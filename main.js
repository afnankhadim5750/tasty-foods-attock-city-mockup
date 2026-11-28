/* Tasty Foods Attock City — interactions
   Mobile menu: instant toggle via the hidden attribute (no transform transition).
   FAQ accordion. Gallery lightbox with keyboard support. */
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-mobile-menu]");
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    // Start closed on small screens; open (visible) on desktop via CSS.
    if (window.matchMedia("(max-width: 860px)").matches) { setMenu(false); }
    toggle.addEventListener("click", function () {
      setMenu(nav.hidden);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && window.matchMedia("(max-width: 860px)").matches) {
        setMenu(false);
      }
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var answer = btn.parentElement.querySelector(".faq-a");
      var open = answer.hidden;
      // close the others
      document.querySelectorAll(".faq-a").forEach(function (a) { a.hidden = true; });
      document.querySelectorAll(".faq-q").forEach(function (b) {
        b.setAttribute("aria-expanded", "false");
        var sg = b.querySelector(".faq-sign");
        if (sg) { sg.textContent = "+"; }
      });
      answer.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var sign = btn.querySelector(".faq-sign");
      if (sign) { sign.textContent = open ? "\u2212" : "+"; }
    });
  });

  /* ---------- gallery lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var box = document.getElementById("lightbox");
  var img = document.getElementById("lightbox-img");
  var caption = document.getElementById("lightbox-caption");
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + items.length) % items.length;
    var item = items[current];
    img.src = item.getAttribute("data-full");
    img.alt = item.querySelector("img").alt;
    caption.textContent = item.getAttribute("data-caption") || "";
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  if (box && items.length) {
    items.forEach(function (item, i) {
      item.addEventListener("click", function () { open(i); });
    });
    document.getElementById("lightbox-close").addEventListener("click", close);
    document.getElementById("lightbox-prev").addEventListener("click", function () { show(current - 1); });
    document.getElementById("lightbox-next").addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (e) {
      if (e.target === box) { close(); }
    });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) { return; }
      if (e.key === "Escape") { close(); }
      if (e.key === "ArrowLeft") { show(current - 1); }
      if (e.key === "ArrowRight") { show(current + 1); }
    });
  }
})();
