(function () {
  // ================= ДАННЫЕ ДЛЯ ГАЛЕРЕЙ БРЕНДИНГА =================
  var GALLERIES = {
    pinkup: {
      title: 'Pink Up — Логобук и фирменный стиль',
      pdf: 'assets/logobook-pink-up.pdf',
      slides: [
        'assets/pinkup-1.jpg',
        'assets/pinkup-2.jpg',
        'assets/pinkup-3.jpg',
        'assets/pinkup-4.jpg',
        'assets/pinkup-5.jpg',
        'assets/pinkup-6.jpg',
        'assets/pinkup-7.jpg'
      ]
    },
    mebel: {
      title: 'Мебельный стиль — Фирменный стиль',
      slides: [
        'assets/mebel-1.jpg',
        'assets/mebel-2.jpg',
        'assets/mebel-3.jpg'
      ]
    }
  };

  // ================= УМНАЯ НАВИГАЦИЯ ПРИ СКРОЛЛЕ =================
  var stickyNav = document.getElementById('sticky-nav');
  var navLinks = document.querySelectorAll('.sticky-link');
  var sectionIds = ['learning', 'services', 'work', 'contacts'];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);

  function updateStickyNav() {
    if (!stickyNav) return;
    if (window.scrollY > 420) {
      stickyNav.classList.add('is-visible');
    } else {
      stickyNav.classList.remove('is-visible');
    }

    var currentId = '';
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      if (link.getAttribute('data-nav') === currentId) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  window.addEventListener('scroll', updateStickyNav, { passive: true });
  updateStickyNav();

  // ================= ПЕРЕКЛЮЧАТЕЛЬ ВКЛАДОК ПОРТФОЛИО =================
  var tabs = document.querySelectorAll('.work-tab');
  var panels = document.querySelectorAll('.work-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-tab');

      tabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(function (p) {
        p.classList.remove('is-active');
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      var activePanel = document.querySelector('[data-panel="' + target + '"]');
      if (activePanel) activePanel.classList.add('is-active');
    });
  });

  // ================= МОДАЛЬНОЕ ОКНО (ГАЛЕРЕИ) =================
  var modal = document.getElementById('portfolio-modal');
  var modalTitle = document.getElementById('modal-title');
  var modalBody = document.getElementById('modal-body');
  var modalFooter = document.getElementById('modal-footer');

  var currentGallery = null;
  var currentSlideIndex = 0;

  function openModal() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalBody.innerHTML = '';
    modalFooter.innerHTML = '';
    currentGallery = null;
  }

  function renderGallerySlide() {
    if (!currentGallery) return;
    var src = currentGallery.slides[currentSlideIndex];
    modalBody.innerHTML = '<img src="' + src + '" alt="' + currentGallery.title + '">';

    var pdfHtml = currentGallery.pdf
      ? '<a href="' + currentGallery.pdf + '" target="_blank" rel="noopener noreferrer" class="modal-pdf-link">Открыть полный PDF ↗</a>'
      : '<span></span>';

    modalFooter.innerHTML =
      '<div class="gallery-controls">' +
        '<button type="button" class="gallery-btn" id="slide-prev">←</button>' +
        '<span class="gallery-counter">' + (currentSlideIndex + 1) + ' / ' + currentGallery.slides.length + '</span>' +
        '<button type="button" class="gallery-btn" id="slide-next">→</button>' +
      '</div>' +
      pdfHtml;

    document.getElementById('slide-prev').addEventListener('click', function () {
      currentSlideIndex = (currentSlideIndex - 1 + currentGallery.slides.length) % currentGallery.slides.length;
      renderGallerySlide();
    });

    document.getElementById('slide-next').addEventListener('click', function () {
      currentSlideIndex = (currentSlideIndex + 1) % currentGallery.slides.length;
      renderGallerySlide();
    });
  }

  document.querySelectorAll('[data-gallery]').forEach(function (card) {
    card.addEventListener('click', function () {
      var key = card.getAttribute('data-gallery');
      if (!GALLERIES[key]) return;
      currentGallery = GALLERIES[key];
      currentSlideIndex = 0;
      modalTitle.textContent = currentGallery.title;
      renderGallerySlide();
      openModal();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (currentGallery && e.key === 'ArrowRight') {
      currentSlideIndex = (currentSlideIndex + 1) % currentGallery.slides.length;
      renderGallerySlide();
    }
    if (currentGallery && e.key === 'ArrowLeft') {
      currentSlideIndex = (currentSlideIndex - 1 + currentGallery.slides.length) % currentGallery.slides.length;
      renderGallerySlide();
    }
  });

  // ================= АНИМАЦИИ ПОЯВЛЕНИЯ =================
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.documentElement.classList.add('js-ready');

  var loadEls = document.querySelectorAll('[data-load-reveal]');
  requestAnimationFrame(function () {
    loadEls.forEach(function (el) {
      var delay = parseInt(el.getAttribute('data-load-reveal'), 10) || 0;
      setTimeout(function () {
        el.classList.add('is-visible');
      }, delay);
    });
  });

  var scrollEls = document.querySelectorAll('[data-scroll-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var target = entry.target;
        var stagger = parseInt(target.getAttribute('data-stagger'), 10) || 0;

        setTimeout(function () {
          target.classList.add('is-visible');
          target.querySelectorAll('.reveal-rise, .reveal-clip-top').forEach(function (child) {
            var childStagger = parseInt(child.getAttribute('data-stagger'), 10) || 0;
            setTimeout(function () {
              child.classList.add('is-visible');
            }, childStagger);
          });
        }, stagger);

        observer.unobserve(target);
      });
    }, { threshold: 0.12 });

    scrollEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    scrollEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
