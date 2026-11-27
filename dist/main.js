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

  function closeNav() {
    if (!nav || !nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
    }
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    /* Following a link closes the panel. This matters most for a same-page
       anchor such as the Book Intro CTA on contact.html: the open panel is
       in normal flow, so it makes the sticky header 533px tall on a phone
       and pushes the page down with it. Jumping to #enquiry-form while it is
       open parks the form underneath the menu, and closing the menu
       afterwards then shifts the page up by the panel's height, leaving the
       form off screen entirely. Closing here runs before the browser
       computes the jump, so the header is back to its normal height and the
       target's scroll-margin-top lands correctly. */
    nav.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (a && nav.contains(a)) closeNav();
    });
  }

  function closeDrop(instant) {
    if (!drop || !dropToggle) return;
    if (instant) {
      /* Suppress the close transition for this dismissal only. */
      drop.setAttribute("data-instant", "");
      setTimeout(function () { drop.removeAttribute("data-instant"); }, 80);
    }
    drop.removeAttribute("data-open");
    dropToggle.setAttribute("aria-expanded", "false");
  }

  if (drop && dropToggle) {
    dropToggle.addEventListener("click", function () {
      var open = drop.getAttribute("data-open") === "true";
      if (open) { closeDrop(true); }
      else {
        drop.setAttribute("data-open", "true");
        dropToggle.setAttribute("aria-expanded", "true");
      }
    });
    /* Hovering opens the panel in CSS; keep aria in step with it. The CSS
       holds the panel open for 200ms after the pointer leaves, so aria waits
       the same amount rather than claiming it is shut while it is visible. */
    var leaveTimer = null;
    drop.addEventListener("mouseenter", function () {
      if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
      dropToggle.setAttribute("aria-expanded", "true");
    });
    drop.addEventListener("mouseleave", function () {
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(function () {
        leaveTimer = null;
        if (drop.getAttribute("data-open") !== "true") {
          dropToggle.setAttribute("aria-expanded", "false");
        }
      }, 200);
    });
    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) closeDrop(true);
    });
  }

  /* Arrow keys open the panel and walk its items. */
  if (drop && dropToggle) {
    var items = function () {
      return Array.prototype.slice.call(drop.querySelectorAll(".ss-drop-menu a"));
    };
    dropToggle.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "Down") return;
      e.preventDefault();
      /* The event bubbles to the .ss-drop handler below, which would then
         see focus already on item 1 and advance to item 2. */
      e.stopPropagation();
      drop.setAttribute("data-open", "true");
      dropToggle.setAttribute("aria-expanded", "true");
      var list = items();
      if (list.length) list[0].focus();
    });
    drop.addEventListener("keydown", function (e) {
      var list = items();
      var i = list.indexOf(document.activeElement);
      if (i === -1) return;
      if (e.key === "ArrowDown" || e.key === "Down") {
        e.preventDefault();
        list[(i + 1) % list.length].focus();
      } else if (e.key === "ArrowUp" || e.key === "Up") {
        e.preventDefault();
        if (i === 0) dropToggle.focus();
        else list[i - 1].focus();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" && e.keyCode !== 27) return;
    /* If focus is inside the panel, or the panel is open, Escape closes it
       and puts focus back on the trigger. */
    var wasOpen = drop && drop.getAttribute("data-open") === "true";
    var insidePanel = drop && drop.contains(document.activeElement);
    closeDrop(true);
    if ((wasOpen || insidePanel) && dropToggle) {
      dropToggle.focus();
      return;
    }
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
