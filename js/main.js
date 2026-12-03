const menuButton = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const isExpanded = mobileMenu.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isExpanded));
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subjectField = contactForm.querySelector("#sujet");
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
