(function () {
  "use strict";

  var yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.getElementById("primary-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
  }

  var dropdown = document.querySelector(".dropdown");
  var dropdownToggle = document.querySelector(".dropdown-toggle");
  var dropdownMenu = document.getElementById("programs-menu");

  function closeDropdown() {
    if (!dropdownMenu || !dropdownToggle) return;
    dropdownMenu.classList.remove("is-open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }

  function openDropdown() {
    if (!dropdownMenu || !dropdownToggle) return;
    dropdownMenu.classList.add("is-open");
    dropdownToggle.setAttribute("aria-expanded", "true");
  }

  if (dropdown && dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", function () {
      var isOpen = dropdownToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target)) {
        closeDropdown();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeDropdown();
        dropdownToggle.focus();
      }
    });
  }

  function handleFormSubmit(formId, statusId, message) {
    var form = document.getElementById(formId);
    var status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      status.textContent = message;
      form.reset();
    });
  }

  handleFormSubmit(
    "trial-form",
    "trial-form-status",
    "Thanks! We will text or call you shortly to schedule your free trial."
  );

  var track = document.getElementById("discipline-track");
  var dotsWrap = document.getElementById("discipline-dots");

  if (track && dotsWrap) {
    var dots = Array.prototype.slice.call(dotsWrap.querySelectorAll(".carousel-dot"));
    var cards = Array.prototype.slice
      .call(track.children)
      .filter(function (card) { return card.getAttribute("aria-hidden") !== "true"; });

    dots.forEach(function (dot, index) {
      dot.addEventListener("click", function () {
        var card = cards[index];
        if (card) {
          track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
        }
      });
    });

    var scrollTimer;
    track.addEventListener("scroll", function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        var trackLeft = track.scrollLeft;
        var closestIndex = 0;
        var closestDistance = Infinity;
        cards.forEach(function (card, index) {
          var distance = Math.abs((card.offsetLeft - track.offsetLeft) - trackLeft);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });
        dots.forEach(function (dot, index) {
          var isActive = index === closestIndex;
          dot.classList.toggle("is-active", isActive);
          dot.setAttribute("aria-selected", String(isActive));
        });
      }, 100);
    });
  }
})();

/* ---------------------------------------------------------------
   Site header (two-bar design, added 2026-11-21)
   Hamburger panel below 900px, Programs dropdown on click/keyboard,
   Escape closes. Hover opening is pure CSS; this layer exists so the
   trigger is a real button with a truthful aria-expanded.
   Selectors are ss-* so none of the older header code above can
   collide with them.
   --------------------------------------------------------------- */
(function () {
  var burger = document.getElementById("ss-burger");
  var nav = document.getElementById("ss-nav");
  var drop = document.querySelector(".ss-drop");
  var dropToggle = document.querySelector(".ss-drop-toggle");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  function closeDrop() {
    if (!drop || !dropToggle) return;
    drop.removeAttribute("data-open");
    dropToggle.setAttribute("aria-expanded", "false");
  }

  if (drop && dropToggle) {
    dropToggle.addEventListener("click", function () {
      var open = drop.getAttribute("data-open") === "true";
      if (open) { closeDrop(); }
      else {
        drop.setAttribute("data-open", "true");
        dropToggle.setAttribute("aria-expanded", "true");
      }
    });
    // Hovering opens the panel in CSS; keep aria in step with it.
    drop.addEventListener("mouseenter", function () {
      dropToggle.setAttribute("aria-expanded", "true");
    });
    drop.addEventListener("mouseleave", function () {
      if (drop.getAttribute("data-open") !== "true") {
        dropToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) closeDrop();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" && e.keyCode !== 27) return;
    closeDrop();
    if (nav && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      if (burger) {
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open menu");
        burger.focus();
      }
    }
  });
})();
