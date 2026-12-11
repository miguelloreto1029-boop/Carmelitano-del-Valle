(function () {
  'use strict';

  function text(el) {
      return (el.textContent || '').replace(/\s+/g, ' ').trim();
    }

    // Compatibility: make every "Inicio" link go to the new home file, even
    // on HTML files that still have the old relative link.
    function fixInicioLinks() {
      document.querySelectorAll('a').forEach(function (a) {
        if (text(a) === 'Inicio') {
          a.setAttribute('href', 'inicio.html');
          a.removeAttribute('aria-current');
        }
      });
      // The logo must always be a home link, even on HTML files that still
      // have the old relative link to the current page.
      document.querySelectorAll('a.brand').forEach(function (a) {
        a.setAttribute('href', 'inicio.html');
      });
    }
    fixInicioLinks();

  function setStatus(form, message) {
    let status = form.querySelector('.form-status');
    if (!status) {
      status = document.createElement('div');
      status.className = 'form-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      form.appendChild(status);
    }
    status.textContent = message;
    status.style.display = 'block';
    status.style.marginTop = '1rem';
    status.style.padding = '.9rem 1rem';
    status.style.background = '#e8f3ec';
    status.style.border = '1px solid #1f6b4f';
    status.style.borderRadius = '12px';
    status.style.color = '#07251c';
    status.style.fontWeight = '700';
    if (status.scrollIntoView) {
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Forms: give every submit a clear response instead of doing nothing.
  document.querySelectorAll('form').forEach(function (form) {
    if (form.dataset.fixButtonsBound === '1') return;
    form.dataset.fixButtonsBound = '1';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;

      const formText = text(form).toLowerCase();
      let message = 'Solicitud recibida. Gracias; el equipo te contactará por uno de los canales publicados.';

      if (form.id === 'buscar.html' || form.classList.contains('buscar-form') || /buscar/.test(formText)) {
        const input = form.querySelector('input, select');
        const query = input ? input.value.trim() : '';
        message = query
          ? 'Búsqueda recibida: “' + query + '”. Está preparada para procesarse cuando el buscador tenga backend.'
          : 'Escribe un término para buscar.';
      } else if (/matrícula|matricula|inscripción|inscripcion|solicitud/.test(formText)) {
        message = 'Solicitud recibida. Gracias; el equipo revisará tu información y te contactará.';
      }

      setStatus(form, message);
    });
  });

  // Submit buttons that are not attached to a form.
  document.querySelectorAll('button[type="submit"]').forEach(function (button) {
    if (button.form) return;
    button.addEventListener('click', function (event) {
      event.preventDefault();
      setStatus(document.body, 'Esta acción requiere el formulario o el backend correspondiente.');
    });
  });

  // Any button that promises to go home goes to the flat index.
  document.querySelectorAll('button').forEach(function (button) {
    if (button.classList.contains('snow-toggle') || button.classList.contains('menu-toggle')) return;
    const label = text(button).toLowerCase();
    if (/^(ir a )?(volver al )?(inicio)$/.test(label) ||
        label.indexOf('ir a inicio') !== -1 ||
        label.indexOf('volver al inicio') !== -1) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        window.location.href = 'index.html';
      });
    }
  });

  // Mobile menu: toggle the navigation and the header state.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-navigation');
  const header = document.querySelector('.site-header');
  if (menuButton && nav && header) {
    function setMenu(open) {
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
      header.classList.toggle('menu-open', open);
    }
    menuButton.addEventListener('click', function (event) {
      event.preventDefault();
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
  }

  // Gallery: open a lightbox for each image and support arrows/Escape.
  const gallery = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  if (gallery.length) {
    let lastFocused = null;

    function openGallery(index) {
      lastFocused = document.activeElement;
      const current = { index: index };

      const backdrop = document.createElement('div');
      backdrop.className = 'lightbox-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', 'Vista previa de imagen');
      backdrop.innerHTML =
        '<div class="lightbox">' +
          '<button type="button" class="lightbox-close" aria-label="Cerrar vista previa">×</button>' +
          '<img src="" alt="" />' +
          '<div class="lightbox-footer">' +
            '<p></p>' +
            '<div class="lightbox-nav">' +
              '<button type="button" class="lightbox-prev" aria-label="Imagen anterior">←</button>' +
              '<button type="button" class="lightbox-next" aria-label="Imagen siguiente">→</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';

      const lightboxImage = backdrop.querySelector('.lightbox img');
      const caption = backdrop.querySelector('.lightbox-footer p');

      function show() {
        const button = gallery[current.index];
        const image = button.querySelector('img');
        const captionText = (button.querySelector('.gallery-caption') || {}).textContent?.trim() || button.getAttribute('aria-label') || '';
        if (image) {
          lightboxImage.src = image.getAttribute('src');
          lightboxImage.alt = image.getAttribute('alt') || captionText;
        }
        caption.textContent = captionText;
      }

      function close() {
        document.removeEventListener('keydown', onKeydown);
        backdrop.remove();
        document.body.style.overflow = '';
        if (lastFocused && lastFocused.focus) lastFocused.focus();
      }

      function onKeydown(event) {
        if (event.key === 'Escape') {
          close();
        } else if (event.key === 'ArrowLeft') {
          current.index = (current.index - 1 + gallery.length) % gallery.length;
          show();
        } else if (event.key === 'ArrowRight') {
          current.index = (current.index + 1) % gallery.length;
          show();
        }
      }

      backdrop.querySelector('.lightbox-close').addEventListener('click', close);
      backdrop.querySelectorAll('.lightbox-prev').forEach(function (button) {
        button.addEventListener('click', function (event) {
          event.stopPropagation();
          current.index = (current.index - 1 + gallery.length) % gallery.length;
          show();
        });
      });
      backdrop.querySelectorAll('.lightbox-next').forEach(function (button) {
        button.addEventListener('click', function (event) {
          event.stopPropagation();
          current.index = (current.index + 1) % gallery.length;
          show();
        });
      });
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) close();
      });
      document.addEventListener('keydown', onKeydown);

      show();
    }

    gallery.forEach(function (button, index) {
      button.addEventListener('click', function () {
        openGallery(index);
      });
    });
  }
})();