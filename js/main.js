/* ==========================================================================
   SGEI CORPORATIVO — main.js
   Navegación, animaciones, contadores, testimonios, FAQ, galería/lightbox,
   formularios -> WhatsApp.
   ========================================================================== */
(function () {
  'use strict';

  const CONFIG = {
    whatsappNumber: '528184990525', // Código de país + número. Cambiar aquí si el número cambia.
    phone: '+52 81 8499 0525',
    email: 'info@sgei.com.mx'
  };

  /* Header al hacer scroll */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScrollHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    document.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();
  }

  /* Menú móvil */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        document.body.style.overflow = '';
      });
    });
  }

  /* Reveal on scroll */
  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: .15, rootMargin: '0px 0px -60px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  /* Contadores animados */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const animateCount = (el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString('es-MX') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: .4 });
    counters.forEach((el) => cio.observe(el));
  }

  /* Carrusel de testimonios */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsWrap = document.getElementById('tDots');
  if (slides.length && dotsWrap) {
    let current = 0, autoTimer;
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 't-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1));
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('.t-dot');
    function goToSlide(index) {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      resetAutoplay();
    }
    function resetAutoplay() { clearInterval(autoTimer); autoTimer = setInterval(() => goToSlide(current + 1), 6500); }
    const nextBtn = document.getElementById('tNext');
    const prevBtn = document.getElementById('tPrev');
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(current + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(current - 1));
    resetAutoplay();
  }

  /* FAQ acordeón */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (q) q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach((el) => el.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* Timeline interactivo (diferenciadores / proceso) */
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const timelinePanels = document.querySelectorAll('.timeline-panel');
  if (timelineSteps.length) {
    timelineSteps.forEach((step) => {
      step.addEventListener('click', () => {
        const target = step.getAttribute('data-step');
        timelineSteps.forEach((s) => s.classList.remove('is-active'));
        timelinePanels.forEach((p) => p.classList.remove('is-active'));
        step.classList.add('is-active');
        const panel = document.querySelector('.timeline-panel[data-step="' + target + '"]');
        if (panel) panel.classList.add('is-active');
      });
    });
  }

  /* Carrusel de clientes: flechas */
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.client-carousel');
    const prev = carousel.querySelector('[data-carousel-prev]');
    const next = carousel.querySelector('[data-carousel-next]');
    if (!track) return;
    const scrollAmount = () => track.querySelector('.client-card')?.offsetWidth + 22 || 320;
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
  });

  /* Lightbox de galería */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxContent = document.getElementById('lightboxContent');
    const lightboxClose = document.getElementById('lightboxClose');
    function openLightbox(type, src) {
      lightboxContent.innerHTML = '';
      if (type === 'video') {
        const video = document.createElement('video');
        video.src = src; video.controls = true; video.autoplay = true; video.playsInline = true;
        lightboxContent.appendChild(video);
      } else {
        const img = document.createElement('img');
        img.src = src; img.alt = 'Imagen de la galería SGEI';
        lightboxContent.appendChild(img);
      }
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() { lightbox.classList.remove('is-open'); lightboxContent.innerHTML = ''; document.body.style.overflow = ''; }
    document.querySelectorAll('[data-lightbox]').forEach((item) => {
      item.addEventListener('click', () => openLightbox(item.getAttribute('data-lightbox'), item.getAttribute('data-src')));
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }

  /* Toast */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3500);
  }

  /* Formulario de cotización -> WhatsApp */
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quoteForm.checkValidity()) { quoteForm.reportValidity(); return; }
      const data = new FormData(quoteForm);
      const nombre = (data.get('nombre') || '').trim();
      const empresa = (data.get('empresa') || '').trim();
      const telefono = (data.get('telefono') || '').trim();
      const correo = (data.get('correo') || '').trim();
      const servicio = data.get('servicio') || 'Sin especificar';
      const sector = (data.get('sector') || '').trim() || 'Sin especificar';
      const ciudad = (data.get('ciudad') || '').trim();
      const guardias = (data.get('guardias') || '').trim() || 'Por definir';
      const comentarios = (data.get('comentarios') || '').trim() || 'Ninguno';

      const message =
        'Hola SGEI, quiero solicitar una cotización de seguridad privada:\n\n' +
        '🏢 Nombre / Empresa: ' + nombre + (empresa ? ' - ' + empresa : '') + '\n' +
        '📞 Teléfono: ' + telefono + '\n' +
        '✉️ Correo: ' + correo + '\n' +
        '🛡️ Servicio de interés: ' + servicio + '\n' +
        '🏭 Sector: ' + sector + '\n' +
        '📍 Ciudad / Ubicación: ' + ciudad + '\n' +
        '👥 Número de elementos requeridos: ' + guardias + '\n' +
        '💬 Comentarios: ' + comentarios;

      const url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
      showToast('Abriendo WhatsApp con tu solicitud de cotización…');
      setTimeout(() => window.open(url, '_blank', 'noopener'), 500);
    });
  }

  /* Formulario de contacto rápido -> WhatsApp */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      const data = new FormData(contactForm);
      const nombre = (data.get('nombre') || '').trim();
      const telefono = (data.get('telefono') || '').trim();
      const correo = (data.get('correo') || '').trim();
      const mensaje = (data.get('mensaje') || '').trim();
      const message =
        'Hola SGEI, tengo una consulta:\n\n' +
        '👤 Nombre: ' + nombre + '\n' +
        '📞 Teléfono: ' + telefono + '\n' +
        '✉️ Correo: ' + correo + '\n' +
        '💬 Mensaje: ' + mensaje;
      const url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
      showToast('Abriendo WhatsApp con tu mensaje…');
      setTimeout(() => window.open(url, '_blank', 'noopener'), 500);
    });
  }

  /* Formulario de bolsa de trabajo -> WhatsApp */
  const jobForm = document.getElementById('jobForm');
  if (jobForm) {
    jobForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!jobForm.checkValidity()) { jobForm.reportValidity(); return; }
      const data = new FormData(jobForm);
      const nombre = (data.get('nombre') || '').trim();
      const telefono = (data.get('telefono') || '').trim();
      const puesto = data.get('puesto') || 'Sin especificar';
      const experiencia = (data.get('experiencia') || '').trim() || 'No especificada';
      const message =
        'Hola SGEI, quiero postularme a la bolsa de trabajo:\n\n' +
        '👤 Nombre: ' + nombre + '\n' +
        '📞 Teléfono: ' + telefono + '\n' +
        '💼 Puesto de interés: ' + puesto + '\n' +
        '📋 Experiencia: ' + experiencia;
      const url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
      showToast('Abriendo WhatsApp con tu postulación…');
      setTimeout(() => window.open(url, '_blank', 'noopener'), 500);
    });
  }

  /* Volver arriba */
  const toTop = document.getElementById('toTop');
  if (toTop) {
    document.addEventListener('scroll', () => toTop.classList.toggle('is-visible', window.scrollY > 700), { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* Año dinámico */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
