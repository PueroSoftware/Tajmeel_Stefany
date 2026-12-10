(function () {
  'use strict';

  const html = `
  <div class="contact-bubble" id="contactBubble" aria-label="Abrir opciones de contacto" role="button" tabindex="0">
    <i class="bi bi-chat-dots-fill"></i>
  </div>

  <div class="contact-modal" id="contactModal" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle">
    <div class="contact-modal-content">
      <button class="close-modal" id="closeModal" aria-label="Cerrar modal de contacto">
        <i class="bi bi-x-lg"></i>
      </button>
      <h3 id="contactModalTitle" class="mb-4">¡Contáctanos!</h3>
      <div class="contact-options">
        <a href="https://wa.me/593964039291?text=Hola,%20me%20interesa%20información%20sobre%20sus%20productos"
           class="contact-option whatsapp-option" target="_blank" rel="noopener">
          <i class="bi bi-whatsapp"></i>
          <span>WhatsApp</span>
        </a>
        <a href="https://t.me/StephaniaChehin"
           class="contact-option telegram-option" target="_blank" rel="noopener">
          <i class="bi bi-telegram"></i>
          <span>Telegram</span>
        </a>
      </div>
    </div>
  </div>`;

  function init() {
    // Evita duplicar la burbuja si el script se carga dos veces
    if (document.getElementById('contactBubble')) return;
    document.body.insertAdjacentHTML('beforeend', html);

    const bubble = document.getElementById('contactBubble');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeModal');

    const openModal = () => {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      modal.classList.remove('show');
      document.body.style.overflow = '';
    };

    bubble.addEventListener('click', openModal);
    bubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
    });
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();