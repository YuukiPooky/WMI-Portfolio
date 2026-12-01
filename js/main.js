document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector("#menu-btn");
  const mobileMenu = document.querySelector("#mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  const contactForm = document.querySelector("#contact-form");

  if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const subjectField = contactForm.querySelector("#sujet");
      const subject = subjectField.options[subjectField.selectedIndex].text;
      const body = [
        `Nom : ${formData.get("nom")}`,
        `Adresse e-mail : ${formData.get("email")}`,
        `Objet : ${subject}`,
        "",
        String(formData.get("message")),
      ].join("\n");

      window.location.href = `mailto:Erinedumez@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
});
