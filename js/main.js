const menuButton = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuButton && mobileMenu) {
  const closeMenu = () => {
    mobileMenu.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = mobileMenu.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isExpanded));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("menu-open")) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 48rem)").matches) {
      closeMenu();
    }
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subjectField = contactForm.querySelector("#sujet");

    if (
      !(subjectField instanceof HTMLSelectElement) ||
      subjectField.selectedOptions.length === 0
    ) {
      return;
    }

    const subject = subjectField.selectedOptions[0].text;
    const body = [
      `Nom : ${formData.get("nom")}`,
      `Adresse e-mail : ${formData.get("email")}`,
      `Objet : ${subject}`,
      "",
      String(formData.get("message")),
    ].join("\n");

    const mailtoUrl =
      `mailto:Erinedumez@hotmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  });
}
