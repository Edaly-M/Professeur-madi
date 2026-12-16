
// =============================
// ANNEE AUTOMATIQUE
// =============================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =============================
// FORMULAIRE DE CONTACT
// =============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("form-message");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Merci de remplir tous les champs obligatoires.";
            return;
        }

        const emailSubject = encodeURIComponent(
            "Demande de contact - " + subject
        );

        const emailBody = encodeURIComponent(
            "Bonjour Professeur Madi,\n\n" +
            "Nom : " + name + "\n" +
            "Email : " + email + "\n" +
            "Téléphone : " + phone + "\n" +
            "Sujet : " + subject + "\n\n" +
            "Message :\n" + message
        );

        const mailtoLink =
            "mailto:Madi8090@hotmail.fr" +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        formMessage.textContent =
            "Votre logiciel de messagerie va s'ouvrir pour envoyer votre demande.";

        window.location.href = mailtoLink;

    });

}
