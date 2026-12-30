document.addEventListener('DOMContentLoaded', () => {
  const projets = {
    portfolio: {
      titre: 'Portfolio Professionnel',
      image: 'assets/img3.png',
      description: "Portfolio personnel responsive pour présenter mon parcours, mes compétences et mes réalisations.",
      fonctionnalites: ['Design responsive', 'Menu hamburger mobile', 'Mode clair/sombre'],
      tags: ['HTML5', 'CSS3', 'JavaScript']
    },
    todo: {
      titre: 'Application To-Do List',
      image: '',
      description: "Application web permettant d'ajouter, modifier, supprimer et organiser efficacement les tâches.",
      fonctionnalites: ['Ajouter une tâche', 'Modifier une tâche', 'Supprimer une tâche'],
      tags: ['HTML5', 'CSS3', 'JavaScript']
    },
    kitchen: {
      titre: "La Kitchen d'Afrique",
      image: 'assets/images/img6.png',
      description: "Site vitrine moderne présentant les menus, les spécialités culinaires, les réservations et les horaires.",
      fonctionnalites: ['Présentation des menus', 'Spécialités culinaires', 'Réservations', 'Horaires'],
      tags: ['HTML5', 'CSS3', 'JavaScript']
    },
    eventpass: {
      titre: 'Event Pass',
      image: '',
      description: "Plateforme de réservation de tickets pour assister aux concerts des artistes, conçue dans un contexte européen.",
      fonctionnalites: ['Réservation de tickets', 'Liste des concerts', 'Base de données MySQL'],
      tags: ['HTML5', 'CSS', 'MySQL']
    },
    qr: {
      titre: 'Dynamic QR & Tracking System',
      image: '',
      description: "Création et gestion de QR Codes dynamiques modifiables à tout moment, avec suivi des scans et statistiques.",
      fonctionnalites: ['QR Codes dynamiques', 'Suivi des scans', 'Tableau de bord de statistiques'],
      tags: ['PHP', 'Laravel']
    },
    pharos: {
      titre: 'PHAROS Bénin',
      image: 'assets/images/img8.png',
      description: "Plateforme de mise en relation entre hôteliers et voyageurs, réalisée pour ma soutenance de licence.",
      fonctionnalites: ['Réservation de chambres', 'Espace hôtelier', 'Visibilité des établissements'],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'React.js', 'Django']
    },
    transport: {
      titre: 'BeninTransport',
      image: 'assets/images/img7.png',
      description: "Plateforme de mise en relation entre transporteurs et clients pour la livraison de marchandises au Bénin.",
      fonctionnalites: ['Recherche de moyens de transport', 'Profil transporteur', 'Mise en relation client/transporteur'],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'React']
    },
    monbudget: {
      titre: 'MonBudget+',
      image: 'assets/images/img9.png',
      description: "Application de gestion financière personnelle pour suivre ses dépenses et son épargne.",
      fonctionnalites: ['Suivi des dépenses', 'Épargne', 'Historique'],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'React']
    },
    supermarche: {
      titre: 'Gestion de supermarché',
      image: 'assets/images/img5.png',
      description: "Plateforme de gestion d'un supermarché en ligne.",
      fonctionnalites: ['Gestion des produits', 'Entrées et sorties', 'Suivi du stock'],
      tags: ['HTML5', 'Bootstrap', 'JavaScript']
    }
  };

  const modale = document.getElementById('modale');
  const fermer = document.getElementById('modale-fermer');
  const image = document.getElementById('modale-image');
  const titre = document.getElementById('modale-titre');
  const description = document.getElementById('modale-description');
  const liste = document.getElementById('modale-liste');
  const tags = document.getElementById('modale-tags');

  function ouvrir(cle) {
    const p = projets[cle];
    if (!p) {
      console.warn('Projet introuvable :', cle);
      return;
    }

    if (p.image) {
      image.src = p.image;
      image.alt = p.titre;
      image.style.display = '';
    } else {
      image.style.display = 'none';
    }

    titre.textContent = p.titre;
    description.textContent = p.description;

    liste.innerHTML = '';
    p.fonctionnalites.forEach(f => {
      const li = document.createElement('li');
      li.textContent = f;
      liste.appendChild(li);
    });

    tags.innerHTML = '';
    p.tags.forEach(t => {
      const span = document.createElement('span');
      span.textContent = t;
      tags.appendChild(span);
    });

    modale.classList.add('ouverte');
    modale.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function fermerModale() {
    modale.classList.remove('ouverte');
    modale.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-projet]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      ouvrir(btn.dataset.projet);
    });
  });

  fermer.addEventListener('click', fermerModale);

  modale.addEventListener('click', e => {
    if (e.target === modale) fermerModale();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fermerModale();
  });
});