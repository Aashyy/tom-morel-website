function changerPage(pageId) {
  // 1. Cache toutes les pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  // 2. Désactive le style "actif" sur tous les boutons du menu
  const boutons = document.querySelectorAll('.nav-btn');
  boutons.forEach(bouton => bouton.classList.remove('active'));

  // 3. Affiche la page cliquée
  document.getElementById(pageId).classList.add('active');

  // 4. Met en valeur le bouton cliqué dans le menu
  boutons.forEach(bouton => {
    if (bouton.getAttribute('onclick').includes(pageId)) {
      bouton.classList.add('active');
    }
  });
}
