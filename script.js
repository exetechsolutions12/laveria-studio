const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = newsletterForm.querySelector(".form-message");
    if (message) message.textContent = "Thanks for your interest! Newsletter sign-up will be available when the shop launches.";
    newsletterForm.reset();
  });
}
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = contactForm.querySelector(".form-message");
    if (message) message.textContent = "Thank you for your message. The contact form will be connected before launch.";
  });
}


const shopDropdowns = document.querySelectorAll(".nav-dropdown");
shopDropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".nav-dropdown-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!event.target.closest(".dropdown-chevron")) {
      const target = dropdown.querySelector(".nav-dropdown-menu .nav-category");
      if (target) window.location.href = target.href;
      return;
    }
    const willOpen = !dropdown.classList.contains("open");
    shopDropdowns.forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
    dropdown.classList.toggle("open", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
  });
});
document.addEventListener("click", (event) => {
  if (![...shopDropdowns].some((dropdown) => dropdown.contains(event.target))) {
    shopDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("open");
      dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    shopDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("open");
      dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
});
