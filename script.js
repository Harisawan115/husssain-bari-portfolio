"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const backToTop = document.querySelector(".back-to-top");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelector("#current-year").textContent = new Date().getFullYear();

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const setActiveLink = () => {
    const marker = window.scrollY + 150;
    let activeId = sections[0]?.id;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) activeId = section.id;
    });
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };

  let scrollPending = false;
  window.addEventListener("scroll", () => {
    if (!scrollPending) {
      window.requestAnimationFrame(() => {
        setActiveLink();
        scrollPending = false;
      });
      scrollPending = true;
    }
  }, { passive: true });
  setActiveLink();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    document.querySelectorAll(".reveal, .skill-card").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal, .skill-card").forEach((element) => element.classList.add("is-visible"));
  }

  const typingTarget = document.querySelector("#typing-text");
  const roles = ["Aspiring Software Developer", "IT Student", "Curious Problem Solver"];
  if (reduceMotion) {
    typingTarget.textContent = roles[0];
  } else {
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    const typeNext = () => {
      const role = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      typingTarget.textContent = role.slice(0, characterIndex);
      let delay = deleting ? 38 : 65;
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      } else if (characterIndex >= roles[roleIndex].length) {
        deleting = true;
        delay = 1500;
      }
      window.setTimeout(typeNext, delay);
    };
    window.setTimeout(typeNext, 1800);
  }

  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const projectCards = [...document.querySelectorAll(".project-card")];
  const emptyMessage = document.querySelector("#filter-empty");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      projectCards.forEach((card) => {
        const visible = filter === "all" || card.dataset.tech.split(" ").includes(filter);
        card.classList.toggle("is-hidden", !visible);
        if (visible) visibleCount += 1;
      });
      emptyMessage.hidden = visibleCount > 0;
    });
  });

  const projectDialog = document.querySelector("#project-details");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogMessage = document.querySelector("#dialog-message");
  const closeDialog = () => {
    if (projectDialog.open) projectDialog.close();
  };
  document.querySelectorAll(".project-action").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      dialogTitle.textContent = link.dataset.project;
      dialogMessage.textContent = "This live demo link is a placeholder for a sample project concept.";
      projectDialog.showModal();
    });
  });
  projectDialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
  projectDialog.querySelector(".dialog-done").addEventListener("click", closeDialog);
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) closeDialog();
  });

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("error");
    if (!contactForm.reportValidity()) {
      formStatus.textContent = "Please check the required fields and try again.";
      formStatus.classList.add("error");
      return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();
    const body = `Hello Muhammad Hussain Bari,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
    const mailto = `mailto:hussain.bari88@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Opening your email app with your message...";
    window.location.href = mailto;
  });
});
