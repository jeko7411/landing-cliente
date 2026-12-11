/* ==========================================================================
   VILLALVA CONSULTING GROUP — Lógica Interactiva
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Año dinámico en footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Barra de progreso de lectura & efecto navbar al hacer scroll
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }
    if (navbar) {
      navbar.classList.toggle('nav-scrolled', scrollTop > 20);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollTop > 500);
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Menú móvil responsive
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function toggleMobileMenu() {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden', !isHidden);
    iconClose.classList.toggle('hidden', isHidden);
  }

  if (mobileBtn) {
    mobileBtn.addEventListener('click', toggleMobileMenu);
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) toggleMobileMenu();
      });
    });
  }

  // 4. Filtro interactivo de Servicios
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('#services-grid article');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('bg-brand-institucional', 'text-white', 'shadow-sm');
        b.classList.add('bg-white', 'text-brand-institucional', 'border', 'border-brand-institucional/15');
      });
      btn.classList.remove('bg-white', 'text-brand-institucional', 'border', 'border-brand-institucional/15');
      btn.classList.add('bg-brand-institucional', 'text-white', 'shadow-sm');

      const filter = btn.getAttribute('data-filter');
      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filter === 'all' || category === filter) ? 'flex' : 'none';
      });
    });
  });

  // 5. Envío del formulario a WhatsApp y Correo
  const diagnosticForm = document.getElementById('diagnostic-form');
  const sendEmailBtn = document.getElementById('send-email-btn');

  if (diagnosticForm) {
    diagnosticForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('client-name').value.trim();
      const type = document.getElementById('client-type').value;
      const service = document.getElementById('service-interest').value;
      const message = document.getElementById('client-message').value.trim();

      const whatsappText =
        `Hola *Villalva Consulting Group*, me gustaría agendar un diagnóstico estratégico.%0A%0A` +
        `• *Nombre:* ${encodeURIComponent(name)}%0A` +
        `• *Perfil:* ${encodeURIComponent(type)}%0A` +
        `• *Servicio de interés:* ${encodeURIComponent(service)}%0A` +
        `• *Consulta:* ${encodeURIComponent(message)}`;

      const whatsappUrl = `https://wa.me/593983953688?text=${whatsappText}`;
      showFeedback('Redirigiendo a WhatsApp con los datos de tu diagnóstico...');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', function () {
      const name = document.getElementById('client-name').value.trim() || 'Cliente';
      const type = document.getElementById('client-type').value;
      const service = document.getElementById('service-interest').value;
      const message = document.getElementById('client-message').value.trim() || 'Deseo información para agendar un diagnóstico.';

      const subject = encodeURIComponent(`Solicitud de Diagnóstico - ${service} (${name})`);
      const body = encodeURIComponent(
        `Estimada Daniela Villalva / Villalva Consulting Group,\n\n` +
        `Solicito agendar una consulta estratégica con los siguientes datos:\n` +
        `- Nombre: ${name}\n` +
        `- Tipo de cliente: ${type}\n` +
        `- Servicio de interés: ${service}\n` +
        `- Detalle de la consulta: ${message}\n\n` +
        `Saludos cordiales.`
      );

      showFeedback('Abriendo tu cliente de correo electrónico...');
      window.location.href = `mailto:contabilidad@villalvagroup?subject=${subject}&body=${body}`;
    });
  }

  // 6. Acordeón de Preguntas Frecuentes (FAQ)
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // 7. Animaciones sutiles al hacer scroll (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));
});

// Funciones globales invocadas desde botones inline
function selectServiceForContact(serviceName) {
  const selectEl = document.getElementById('service-interest');
  if (selectEl) {
    for (let i = 0; i < selectEl.options.length; i++) {
      if (selectEl.options[i].value === serviceName) {
        selectEl.selectedIndex = i;
        break;
      }
    }
  }
  const contactSection = document.getElementById('contacto');
  if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const nameInput = document.getElementById('client-name');
    if (nameInput) nameInput.focus();
  }, 600);
}

function showFeedback(msg) {
  const feedbackBanner = document.getElementById('feedback-banner');
  const feedbackText = document.getElementById('feedback-text');
  if (!feedbackBanner || !feedbackText) return;
  feedbackText.textContent = msg;
  feedbackBanner.classList.remove('hidden');
  setTimeout(() => {
    feedbackBanner.classList.add('hidden');
  }, 5000);
}

function copyEmail() {
  const email = 'contabilidad@villalvagroup';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showFeedback('Correo copiado: ' + email);
    });
  } else {
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showFeedback('Correo copiado: ' + email);
  }
}
