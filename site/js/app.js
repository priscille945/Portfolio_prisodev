document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");
    const icon = toggle.querySelector("i");

    toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen);

        // change l'icône : barres <-> croix
        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    });

    // Ferme le menu quand on clique sur un lien
    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }
        });
    });

const form = document.querySelector('.contact-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const donnees = {
    nom: form.querySelector('[name="nom"]').value,
    email: form.querySelector('[name="email"]').value,
    sujet: form.querySelector('[name="sujet"]').value,
    message: form.querySelector('[name="message"]').value,
  };

  try {
    const reponse = await fetch('http://127.0.0.1:8000/api/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donnees),
    });
    const resultat = await reponse.json();

    if (reponse.ok) {
      alert(resultat.succes);
      form.reset();
    } else {
      alert(resultat.erreur);
    }
  } catch (erreur) {
    alert("Impossible de contacter le serveur.");
  }
});

 });

