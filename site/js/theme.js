(function () {
  const racine = document.documentElement;

  function modeInitial() {
    const sauvegarde = localStorage.getItem('theme');
    if (sauvegarde === 'clair' || sauvegarde === 'sombre') return sauvegarde;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'clair' : 'sombre';
  }

  function appliquer(mode) {
    racine.setAttribute('data-theme', mode);
    document.querySelectorAll('#but, .theme-btn').forEach(b => {
      b.textContent = mode === 'sombre' ? 'Mode clair' : 'Mode sombre';
    });
  }

  // Appliqué tout de suite, avant l'affichage de la page
  appliquer(modeInitial());

  document.addEventListener('DOMContentLoaded', () => {
    appliquer(racine.getAttribute('data-theme'));

    document.querySelectorAll('#but, .theme-btn').forEach(bouton => {
      bouton.addEventListener('click', () => {
        const nouveau = racine.getAttribute('data-theme') === 'sombre' ? 'clair' : 'sombre';
        localStorage.setItem('theme', nouveau);
        appliquer(nouveau);
      });
    });
  });
})();