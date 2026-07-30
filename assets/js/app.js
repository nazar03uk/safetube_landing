(function () {
  "use strict";

  var pageKey = document.documentElement.getAttribute("data-page") || "index";
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var lastFocusedElement = null;

  function setLanguage(language) {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      /* ignore storage failures */
    }

    applyTranslations(language, pageKey);
    renderFeatureCards(language);
    renderHowItWorks(language);
    renderFaq(language);
    renderLegalSections(language, "privacyPage", "privacy-sections");
    renderLegalSections(language, "termsPage", "terms-sections");
    updatePlayStoreLinks(language);
    buildJsonLd(language);
    initFaqAccordion();
    updateActiveNavLink();
  }

  function openMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    lastFocusedElement = document.activeElement;
    mobileNav.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    var firstLink = mobileNav.querySelector("a, button");
    if (firstLink) firstLink.focus();
  }

  function closeMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    } else {
      menuToggle.focus();
    }
  }

  function initMobileMenu() {
    if (!menuToggle || !mobileNav) return;

    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  function initLanguageSwitcher() {
    document.querySelectorAll(".lang-switch__btn").forEach(function (button) {
      button.addEventListener("click", function () {
        var language = button.getAttribute("data-lang");
        if (language === "uk" || language === "en") {
          setLanguage(language);
        }
      });
    });
  }

  function initFaqAccordion() {
    var triggers = document.querySelectorAll(".faq-item__trigger");
    triggers.forEach(function (trigger) {
      trigger.replaceWith(trigger.cloneNode(true));
    });

    document.querySelectorAll(".faq-item__trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        var panelId = trigger.getAttribute("aria-controls");
        var panel = document.getElementById(panelId);

        document.querySelectorAll(".faq-item__trigger").forEach(function (other) {
          if (other !== trigger) {
            other.setAttribute("aria-expanded", "false");
            var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var targetId = anchor.getAttribute("href").slice(1);
        var target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        closeMobileMenu();
      });
    });
  }

  function updateActiveNavLink() {
    var sections = ["features", "how-it-works", "privacy-preview", "faq", "contact-preview"];
    var links = document.querySelectorAll("[data-nav-link]");
    if (!links.length) return;

    function onScroll() {
      var current = "";
      sections.forEach(function (id) {
        var section = document.getElementById(id);
        if (!section) return;
        var offset = section.getBoundingClientRect().top;
        if (offset <= 120) current = id;
      });

      links.forEach(function (link) {
        var href = link.getAttribute("href") || "";
        var isActive = href === "#" + current;
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  initMobileMenu();
  initLanguageSwitcher();
  initFaqAccordion();
  initSmoothScroll();
  updateActiveNavLink();
})();
