
// Modale personnalisée pour l'achat
function acheter(nomProduit) {
  afficherModale(`Vous avez sélectionné : <strong>${nomProduit}</strong><br>Merci pour votre confiance !`);
}

function afficherModale(message) {
  let modale = document.getElementById('modaleAchat');
  if (!modale) {
    modale = document.createElement('div');
    modale.id = 'modaleAchat';
    modale.style.position = 'fixed';
    modale.style.top = '0';
    modale.style.left = '0';
    modale.style.width = '100vw';
    modale.style.height = '100vh';
    modale.style.background = 'rgba(0,0,0,0.4)';
    modale.style.display = 'flex';
    modale.style.alignItems = 'center';
    modale.style.justifyContent = 'center';
    modale.style.zIndex = '9999';
    modale.innerHTML = `<div style="background:#fff;padding:30px 40px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,0.15);text-align:center;max-width:90vw;">
      <div id='modaleMessage'></div>
      <button id='fermerModale' style="margin-top:20px;padding:10px 30px;border-radius:8px;background:#c59d5f;color:#fff;border:none;cursor:pointer;">Fermer</button>
    </div>`;
    document.body.appendChild(modale);
    document.getElementById('fermerModale').onclick = () => modale.remove();
  }
  document.getElementById('modaleMessage').innerHTML = message;
  modale.style.display = 'flex';
}

// Validation du formulaire de contact
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('formContact');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nom = document.getElementById('nom').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!nom || !email || !message) {
        afficherModale('Veuillez remplir tous les champs du formulaire.');
        return;
      }
      // Ici, vous pouvez ajouter l'envoi réel du message (API, mailto, etc.)
      afficherModale('Merci pour votre message ! Nous vous répondrons rapidement.');
      form.reset();
    });
  }
  // Filtres produits (Tous / Nouveau / Best-seller)
  const filterContainer = document.querySelector('.product-filters');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  if (filterContainer && filterButtons.length && productCards.length) {
    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach(b => b.classList.toggle('is-active', b === btn));
      filterButtons.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      productCards.forEach(card => {
        const tags = (card.getAttribute('data-tags') || '').split(',').map(s => s.trim());
        const show = filter === 'all' || tags.includes(filter);
        if (show) {
          // First unhide (display) then animate in
          card.style.display = '';
          requestAnimationFrame(() => {
            card.classList.remove('is-filtered-out');
          });
        } else {
          // Animate out then hide display after transition
          card.classList.add('is-filtered-out');
          const duration = 250; // ms must match CSS
          setTimeout(() => { card.style.display = 'none'; }, duration);
        }
      });
    });
  }
});
