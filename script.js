(function () {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form (front-end only: opens user's email client as fallback)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      const consent = form.consent.checked;

      status.className = 'form-status';
      status.textContent = '';

      if (!name || !email || !message) {
        status.classList.add('err');
        status.textContent = 'Por favor, completa los campos obligatorios.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add('err');
        status.textContent = 'Introduce un email válido.';
        return;
      }
      if (!consent) {
        status.classList.add('err');
        status.textContent = 'Debes aceptar la política de privacidad.';
        return;
      }

      const subject = encodeURIComponent(`Consulta web — ${name}`);
      const body = encodeURIComponent(
        `Nombre: ${name}\nEmail: ${email}\nTeléfono: ${phone || '—'}\n\nMensaje:\n${message}`
      );
      window.location.href = `mailto:contacto@raquelbalcazar.com?subject=${subject}&body=${body}`;

      status.classList.add('ok');
      status.textContent = 'Abriendo tu cliente de correo… Si no se abre, escríbeme directamente a contacto@raquelbalcazar.com';
      form.reset();
    });
  }

  // Reveal-on-scroll for cards / sections
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    document.querySelectorAll('.card, .stat, .timeline-list li').forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
