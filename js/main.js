/**
 * IMRO International — site interactions
 */
(function () {
  "use strict";

  function qs(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function qsa(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  /* Mobile nav: close on link / CTA click */
  function initNavCollapse() {
    var nav = qs("#navbarImro");
    if (!nav || typeof bootstrap === "undefined") return;
    var collapse = qs("#navbarNavImro", nav);
    if (!collapse) return;
    qsa("a.nav-link:not(.dropdown-toggle), a.dropdown-item, a.btn-cta-nav", collapse).forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 992 && collapse.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(collapse).hide();
        }
      });
    });
  }

  /* Navbar: compact shadow when scrolled */
  function initNavbarScroll() {
    var nav = qs(".navbar-imro");
    if (!nav) return;
    function tick() {
      if (window.scrollY > 12) nav.classList.add("navbar-imro--scrolled");
      else nav.classList.remove("navbar-imro--scrolled");
    }
    window.addEventListener("scroll", tick, { passive: true });
    tick();
  }

  /* Back to top */
  function initBackToTop() {
    var btn = qs(".back-to-top");
    if (!btn) return;
    function toggle() {
      if (window.scrollY > 300) btn.classList.add("is-visible");
      else btn.classList.remove("is-visible");
    }
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Animated counters */
  function initCounters() {
    var stats = qsa("[data-count]");
    if (!stats.length) return;
    var started = false;

    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1800;
      var start = 0;
      var startTime = null;

      function step(ts) {
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var current = Math.floor(start + (target - start) * eased);
        el.textContent = current + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }

    function onIntersect(entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !started) {
          started = true;
          stats.forEach(animate);
          obs.disconnect();
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(onIntersect, { threshold: 0.25 });
      var section = qs(".stats-section");
      if (section) obs.observe(section);
    } else {
      stats.forEach(animate);
    }
  }

  /* Contact form validation */
  function initContactForm() {
    var form = qs("#contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      qsa("[required]", form).forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.classList.add("is-invalid");
        } else {
          field.classList.remove("is-invalid");
        }
      });

      var email = qs("#email", form);
      if (email && email.value.trim()) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email.value.trim())) {
          valid = false;
          email.classList.add("is-invalid");
        }
      }

      var feedback = qs("#formFeedback", form);
      if (!valid) {
        if (feedback) {
          feedback.textContent = "Please fill all required fields correctly.";
          feedback.className = "text-danger small mt-2";
        }
        return;
      }

      if (feedback) {
        feedback.textContent =
          "Thank you. Your inquiry has been noted. We typically respond within 24 hours on business days. (This is a demo — connect the form to your email or backend.)";
        feedback.className = "text-success small mt-2";
      }
      form.reset();
    });

    qsa("input, textarea, select", form).forEach(function (el) {
      el.addEventListener("input", function () {
        el.classList.remove("is-invalid");
      });
    });
  }

  /* Project filters */
  function initProjectFilters() {
    var tabs = qsa('[data-project-filter]');
    var cards = qsa("[data-project-card]");
    if (!tabs.length || !cards.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function (e) {
        e.preventDefault();
        var filter = tab.getAttribute("data-project-filter");
        tabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        cards.forEach(function (card) {
          var cat = card.getAttribute("data-category") || "";
          if (filter === "all" || cat === filter) {
            card.style.display = "";
            card.hidden = false;
          } else {
            card.style.display = "none";
            card.hidden = true;
          }
        });
      });
    });
  }

  /* AOS */
  function initAOS() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 700,
        once: true,
        offset: 60,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavCollapse();
    initNavbarScroll();
    initBackToTop();
    initCounters();
    initContactForm();
    initProjectFilters();
    initAOS();
  });
})();
