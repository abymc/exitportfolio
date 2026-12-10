/**
 * EXIT — Master Script
 * Logic, interactions, dynamic rendering from content.js,
 * fullscreen drawing canvas (persisting across pages via sessionStorage),
 * and color customization.
 */

(function () {
  'use strict';

  // Ensure content is loaded
  const content = window.EXIT_CONTENT;
  if (!content) {
    console.error('EXIT_CONTENT not found. Make sure js/content.js is loaded first.');
    return;
  }

  /* ========================================================
     1. INITIAL HYDRATION FROM CONTENT.JS
     ======================================================== */
  function initContent() {
    // --- Navigation ---
    const logoImg = document.getElementById('nav-logo-img');
    if (logoImg && content.navigation) {
      logoImg.src = content.navigation.logo || 'img/logo_reduccion.png';
      logoImg.alt = content.navigation.logoAlt || 'EXIT Logo';
    }

    // Set active link according to current page
    updateActiveNavLink();

    // --- Home Page ---
    const heroTitle = document.getElementById('exit-hero-title');
    const heroTagline = document.getElementById('exit-hero-tagline');
    if (heroTitle && content.home && content.home.mainTitle) {
      heroTitle.textContent = content.home.mainTitle;
    }
    if (heroTagline && content.home && content.home.tagline) {
      heroTagline.textContent = content.home.tagline;
    }

    // --- Nosotros Section (on Home Page) ---
    const nosotrosTitle = document.getElementById('nosotros-title');
    if (nosotrosTitle && content.nosotros && content.nosotros.title) {
      nosotrosTitle.textContent = content.nosotros.title;
    }

    const paragraphsContainer = document.getElementById('nosotros-paragraphs');
    if (paragraphsContainer && content.nosotros && content.nosotros.paragraphs) {
      paragraphsContainer.innerHTML = '';
      content.nosotros.paragraphs.forEach((pText) => {
        const p = document.createElement('p');
        p.className = 'exit-nosotros-paragraph';
        p.textContent = pText;
        paragraphsContainer.appendChild(p);
      });
    }

    const membersTitle = document.getElementById('nosotros-members-title');
    if (membersTitle && content.nosotros && content.nosotros.membersTitle) {
      membersTitle.textContent = content.nosotros.membersTitle;
    }

    // Exactly 5 Members: Sabri, Haru, Mika, Pedro, Tomi with alternating speech bubbles
    const membersGrid = document.getElementById('exit-members-grid');
    if (membersGrid && content.nosotros && content.nosotros.members) {
      membersGrid.innerHTML = '';
      content.nosotros.members.forEach((member) => {
        const phrases = (Array.isArray(member.phrases) && member.phrases.length > 0)
          ? member.phrases
          : (Array.isArray(member.dialogues) && member.dialogues.length > 0 ? member.dialogues : ["Frase 1", "Frase 2", "Frase 3"]);

        let currentPhraseIndex = -1;

        const memberEl = document.createElement('div');
        memberEl.className = 'exit-member-item';
        memberEl.dataset.memberName = member.name;

        // Speech bubble element
        const speechBubble = document.createElement('div');
        speechBubble.className = 'exit-member-speech-bubble';
        speechBubble.setAttribute('role', 'status');
        speechBubble.setAttribute('aria-live', 'polite');
        speechBubble.innerHTML = `<span class="bubble-text"></span>`;

        // Avatar box (interactive button)
        const avatarBox = document.createElement('div');
        avatarBox.className = 'exit-member-avatar-box';
        avatarBox.setAttribute('role', 'button');
        avatarBox.setAttribute('tabindex', '0');
        avatarBox.setAttribute('aria-label', `Tocar para ver frase de ${member.name}`);
        avatarBox.innerHTML = `
          <img src="${member.image}" alt="${member.name}" loading="lazy" width="200" height="200">
        `;

        // Member name
        const nameSpan = document.createElement('span');
        nameSpan.className = 'exit-member-name';
        nameSpan.textContent = member.name;

        // Function to advance dialogue
        const advanceDialogue = () => {
          // Desactivar automáticamente todos los demás globos de diálogo
          document.querySelectorAll('.exit-member-speech-bubble.is-visible').forEach((otherBubble) => {
            if (otherBubble !== speechBubble) {
              otherBubble.classList.remove('is-visible', 'is-pop');
            }
          });

          currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
          const bubbleText = speechBubble.querySelector('.bubble-text');
          if (bubbleText) {
            bubbleText.textContent = phrases[currentPhraseIndex];
          }

          speechBubble.classList.add('is-visible');

          // Trigger pop animation
          speechBubble.classList.remove('is-pop');
          void speechBubble.offsetWidth; // trigger reflow
          speechBubble.classList.add('is-pop');
        };

        // Events
        avatarBox.addEventListener('click', (e) => {
          e.stopPropagation();
          advanceDialogue();
        });

        speechBubble.addEventListener('click', (e) => {
          e.stopPropagation();
          advanceDialogue();
        });

        avatarBox.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            advanceDialogue();
          }
        });

        memberEl.appendChild(speechBubble);
        memberEl.appendChild(avatarBox);
        memberEl.appendChild(nameSpan);
        membersGrid.appendChild(memberEl);
      });

      // Dismiss open speech bubbles when clicking outside
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.exit-member-item')) {
          document.querySelectorAll('.exit-member-speech-bubble.is-visible').forEach((bubble) => {
            bubble.classList.remove('is-visible', 'is-pop');
          });
        }
      });
    }

    // Spoiler Video Section
    const spoilerBadge = document.getElementById('spoiler-badge-text');
    if (spoilerBadge && content.nosotros && content.nosotros.spoiler) {
      spoilerBadge.textContent = content.nosotros.spoiler.badge || 'SPOILER:';
    }
    const spoilerVideo = document.getElementById('spoiler-video');
    if (spoilerVideo && content.nosotros && content.nosotros.spoiler && content.nosotros.spoiler.video) {
      const source = spoilerVideo.querySelector('source');
      if (source) source.src = content.nosotros.spoiler.video;
      spoilerVideo.load();
    }
    const spoilerPortfolioBtn = document.getElementById('spoiler-portfolio-btn');
    if (spoilerPortfolioBtn && content.nosotros && content.nosotros.spoiler) {
      spoilerPortfolioBtn.textContent = content.nosotros.spoiler.buttonText || 'PORTFOLIO';
      spoilerPortfolioBtn.href = content.nosotros.spoiler.buttonHref || 'portfolio.html';
    }

    // --- Portfolio Page ---
    const portfolioTitle = document.getElementById('portfolio-title');
    const portfolioDesc = document.getElementById('portfolio-desc');
    if (portfolioTitle && content.portfolio && content.portfolio.title) {
      portfolioTitle.textContent = content.portfolio.title;
    }
    if (portfolioDesc && content.portfolio && content.portfolio.description) {
      portfolioDesc.textContent = content.portfolio.description;
    }

    // Render Portfolio Category Tabs (if on portfolio page)
    if (document.getElementById('portfolio-categories-container')) {
      renderPortfolioCategories();
    }

    // --- Contacto Page ---
    const contactoTitle = document.getElementById('contacto-title');
    const contactoBanner = document.getElementById('contacto-banner-text');
    if (contactoTitle && content.contacto && content.contacto.title) {
      contactoTitle.textContent = content.contacto.title;
    }
    if (contactoBanner && content.contacto && content.contacto.bannerText) {
      contactoBanner.innerHTML = content.contacto.bannerText.replace(/\n/g, '<br>');
    }

    // Contact Info Card
    if (content.contacto && content.contacto.infoCard) {
      const infoCard = content.contacto.infoCard;
      const statusEl = document.getElementById('contacto-status-text');
      if (statusEl) statusEl.textContent = infoCard.statusBadge;

      const headingEl = document.getElementById('contacto-info-heading');
      if (headingEl) headingEl.textContent = infoCard.heading;

      const mailLabelEl = document.getElementById('label-mail-directo');
      if (mailLabelEl) mailLabelEl.textContent = infoCard.emailLabel;

      const mailValEl = document.getElementById('contacto-mail-val');
      if (mailValEl) {
        mailValEl.textContent = infoCard.email;
        mailValEl.href = `mailto:${infoCard.email}`;
      }

      const dirLabelEl = document.getElementById('label-direccion');
      if (dirLabelEl) dirLabelEl.textContent = infoCard.addressLabel;

      const dirValEl = document.getElementById('contacto-direccion-val');
      if (dirValEl) dirValEl.textContent = infoCard.address;

      const redesLabelEl = document.getElementById('label-redes');
      if (redesLabelEl) redesLabelEl.textContent = infoCard.socialLabel;

      const socialsContainer = document.getElementById('contacto-socials-row');
      if (socialsContainer && infoCard.socials) {
        socialsContainer.innerHTML = '';
        infoCard.socials.forEach((social) => {
          const btn = document.createElement('a');
          btn.className = 'exit-social-btn';
          btn.href = social.url;
          btn.target = '_blank';
          btn.rel = 'noopener noreferrer';
          btn.textContent = social.name;
          socialsContainer.appendChild(btn);
        });
      }

      const hoursLabelEl = document.getElementById('label-horarios');
      if (hoursLabelEl) hoursLabelEl.textContent = infoCard.hoursLabel;

      const hoursContainer = document.getElementById('contacto-hours-val');
      if (hoursContainer && infoCard.hours) {
        hoursContainer.innerHTML = '';
        infoCard.hours.forEach((hLine) => {
          const p = document.createElement('p');
          p.textContent = hLine;
          hoursContainer.appendChild(p);
        });
      }
    }

    // Contact Form Card
    if (content.contacto && content.contacto.form) {
      const formConfig = content.contacto.form;
      const formHeading = document.getElementById('contacto-form-heading');
      if (formHeading) formHeading.textContent = formConfig.heading;

      const submitBtn = document.getElementById('btn-submit-form');
      if (submitBtn) {
        const textSpan = submitBtn.querySelector('.btn-text');
        if (textSpan) textSpan.textContent = formConfig.submitText;
      }
    }
  }

  function updateActiveNavLink() {
    const path = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll('.exit-nav-link');
    navLinks.forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      let isMatch = false;

      if (path.endsWith('portfolio.html') && href.includes('portfolio.html')) {
        isMatch = true;
      } else if (path.endsWith('contacto.html') && href.includes('contacto.html')) {
        isMatch = true;
      } else if ((path.endsWith('index.html') || path.endsWith('/') || path === '') && href.includes('index.html')) {
        isMatch = true;
      }

      link.classList.toggle('active', isMatch);
    });
  }

  /* ========================================================
     2. EXIT COLOR SELECTOR (PESTAÑA FÍSICA / GRÁFICA)
     Section 8 Master Prompt:
     - Independent piece near screen edge (left).
     - PESTAÑA -> abre selector -> aparecen colores -> seleccionar -> cambia EXIT
     - Supports mouse, touch, keyboard, focus visible, reduced motion.
     - Persists color choice via sessionStorage!
     ======================================================== */
  function initColorSelector() {
    const tabWrapper = document.getElementById('exit-color-tab-wrapper');
    const tabToggle = document.getElementById('color-tab-toggle');
    const closeBtn = document.getElementById('color-panel-close');
    const swatchesContainer = document.getElementById('color-swatches-container');
    const heroTitle = document.getElementById('exit-hero-title');
    const activeIndicator = document.getElementById('tab-active-indicator');

    const paletteConfig = content.home && content.home.colorSelector;
    if (!paletteConfig) return;

    // Retrieve saved color or default
    const savedColor = sessionStorage.getItem('exit_accent_color');
    let currentColor = savedColor || paletteConfig.defaultColor || '#EA1A41';

    applyExitColor(currentColor);

    if (!tabWrapper || !tabToggle || !swatchesContainer) return;

    // Render swatches
    swatchesContainer.innerHTML = '';
    paletteConfig.colors.forEach((col, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exit-swatch-btn' + (col.hex.toLowerCase() === currentColor.toLowerCase() ? ' is-active' : '');
      btn.style.backgroundColor = col.hex;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', col.hex.toLowerCase() === currentColor.toLowerCase() ? 'true' : 'false');
      btn.setAttribute('aria-label', `Color ${col.name}: ${col.hex}`);
      btn.dataset.hex = col.hex;

      btn.addEventListener('click', () => {
        selectColor(col.hex);
      });

      // Keyboard navigation
      btn.addEventListener('keydown', (e) => {
        const swatches = Array.from(swatchesContainer.querySelectorAll('.exit-swatch-btn'));
        let nextIndex = index;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          nextIndex = (index + 1) % swatches.length;
          swatches[nextIndex].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          nextIndex = (index - 1 + swatches.length) % swatches.length;
          swatches[nextIndex].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectColor(col.hex);
        } else if (e.key === 'Escape') {
          togglePalette(false);
          tabToggle.focus();
        }
      });

      swatchesContainer.appendChild(btn);
    });

    function applyExitColor(hex) {
      currentColor = hex;
      document.documentElement.style.setProperty('--exit-accent-color', hex);
      sessionStorage.setItem('exit_accent_color', hex);
      if (heroTitle) {
        heroTitle.style.color = hex;
      }
      if (activeIndicator) {
        activeIndicator.style.backgroundColor = hex;
      }
    }

    function selectColor(hex) {
      applyExitColor(hex);
      const swatches = swatchesContainer.querySelectorAll('.exit-swatch-btn');
      swatches.forEach((s) => {
        const isActive = s.dataset.hex.toLowerCase() === hex.toLowerCase();
        s.classList.toggle('is-active', isActive);
        s.setAttribute('aria-checked', isActive ? 'true' : 'false');
      });
    }

    function togglePalette(forceState) {
      const willOpen = typeof forceState === 'boolean' ? forceState : !tabWrapper.classList.contains('is-open');
      tabWrapper.classList.toggle('is-open', willOpen);
      tabToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

      if (willOpen) {
        const activeSwatch = swatchesContainer.querySelector('.exit-swatch-btn.is-active') ||
                             swatchesContainer.querySelector('.exit-swatch-btn');
        if (activeSwatch) activeSwatch.focus();
      }
    }

    tabToggle.addEventListener('click', () => togglePalette());
    if (closeBtn) {
      closeBtn.addEventListener('click', () => togglePalette(false));
    }

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!tabWrapper.contains(e.target)) {
        if (tabWrapper.classList.contains('is-open')) {
          togglePalette(false);
        }
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && tabWrapper.classList.contains('is-open')) {
        togglePalette(false);
        tabToggle.focus();
      }
    });
  }

  /* ========================================================
     3. PORTFOLIO DYNAMIC FILTERING & PROJECT RENDERING
     Section 10 Master Prompt:
     1. MOTION GRAPHICS (6 projects)
     2. 3D (6 projects)
     3. WEB (3 projects + VISITAR button)
     4. TRATAMIENTO FOTOGRÁFICO (6 projects + Ejemplo.png)
     ======================================================== */
  let activeCategory = 'motion-graphics';

  function renderPortfolioCategories() {
    const container = document.getElementById('portfolio-categories-container');
    if (!container || !content.portfolio || !content.portfolio.categories) return;

    container.innerHTML = '';
    content.portfolio.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exit-cat-btn' + (cat.id === activeCategory ? ' active' : '');
      btn.textContent = cat.name;
      btn.dataset.category = cat.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat.id === activeCategory ? 'true' : 'false');

      btn.addEventListener('click', () => {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;

        container.querySelectorAll('.exit-cat-btn').forEach((b) => {
          const isCurrent = b.dataset.category === activeCategory;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        });

        renderPortfolioProjects(activeCategory);
      });

      container.appendChild(btn);
    });

    renderPortfolioProjects(activeCategory);
  }

  function renderPortfolioProjects(categoryId) {
    const grid = document.getElementById('exit-projects-grid');
    if (!grid || !content.portfolio) return;

    const projects = (content.portfolio.projects && content.portfolio.projects[categoryId]) || [];
    const catConfig = content.portfolio.categories.find((c) => c.id === categoryId);
    const catName = catConfig ? catConfig.name : categoryId.toUpperCase();

    grid.innerHTML = '';

    // Adjust grid layout based on item count
    grid.classList.toggle('exit-projects-grid--few', projects.length <= 2);

    projects.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'exit-project-card';

      // Category Tag
      const badge = document.createElement('span');
      badge.className = 'exit-project-tag';
      badge.textContent = `[ ${catName} ]`;
      card.appendChild(badge);

      // Media Container
      const mediaBox = document.createElement('div');
      mediaBox.className = 'exit-project-media';

      if (categoryId === '3d') {
        const video = document.createElement('video');
        video.className = 'exit-project-video';
        video.src = proj.video || 'Videos/360 car.mp4';
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.setAttribute('muted', '');
        video.setAttribute('autoplay', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('loop', '');

        mediaBox.appendChild(video);

        // Ensure autoplay starts smoothly
        const attemptPlay = () => {
          const promise = video.play();
          if (promise !== undefined) {
            promise.catch((err) => {
              console.log('3D video autoplay deferred:', err);
            });
          }
        };
        attemptPlay();
        video.addEventListener('loadeddata', attemptPlay, { once: true });
        video.addEventListener('canplay', attemptPlay, { once: true });

      } else if (categoryId === 'motion-graphics') {
        const video = document.createElement('video');
        video.className = 'exit-project-video';
        video.src = proj.video || 'Videos/Reel.mp4';
        video.poster = proj.poster || 'img/Ejemplo.png';
        video.preload = 'none';
        video.playsInline = true;

        const playOverlay = document.createElement('div');
        playOverlay.className = 'exit-video-overlay-play';
        playOverlay.setAttribute('aria-label', `Reproducir video de ${proj.title}`);
        playOverlay.innerHTML = `<span class="play-icon-badge" aria-hidden="true">▶</span>`;

        mediaBox.appendChild(video);
        mediaBox.appendChild(playOverlay);

      } else if (categoryId === 'web') {
        const img = document.createElement('img');
        img.src = proj.image || 'img/Ejemplo.png';
        img.alt = `${proj.title} Web Preview`;
        img.loading = 'lazy';
        mediaBox.appendChild(img);

      } else if (categoryId === 'foto-montaje') {
        const img = document.createElement('img');
        img.src = proj.image || 'img/Ejemplo.png';
        img.alt = `${proj.title} Tratamiento Fotográfico`;
        img.loading = 'lazy';
        mediaBox.appendChild(img);

      } else if (categoryId === 'branding') {
        const img = document.createElement('img');
        img.src = (Array.isArray(proj.images) && proj.images[0]) ? proj.images[0] : (proj.image || 'img/Ejemplo.png');
        img.alt = `${proj.title} Branding`;
        img.loading = 'lazy';
        mediaBox.appendChild(img);
      }

      card.appendChild(mediaBox);

      // Card Information
      const infoBox = document.createElement('div');
      infoBox.className = 'exit-project-info';

      const title = document.createElement('h3');
      title.className = 'exit-project-title';
      title.textContent = proj.title || 'PENDIENTE';
      infoBox.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'exit-project-desc';
      desc.textContent = proj.description || 'PENDIENTE';
      infoBox.appendChild(desc);

      // Click card to enlarge into a modal window
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openProjectModal(proj, categoryId, catName);
      });

      card.appendChild(infoBox);
      grid.appendChild(card);
    });
  }

  /* ========================================================
     3.1 PROJECT EXPANSION LIGHTBOX WINDOW
     Cuando se toca un recuadro de los trabajos este se agranda
     automáticamente y genera una ventana modal.
     ======================================================== */
  function openProjectModal(proj, categoryId, catName) {
    const modal = document.getElementById('exit-project-modal');
    if (!modal) return;

    const catBadge = document.getElementById('modal-project-category');
    const titleEl = document.getElementById('modal-project-title');
    const descEl = document.getElementById('modal-project-desc');
    const mediaStage = document.getElementById('modal-project-media');
    const actionsEl = document.getElementById('modal-project-actions');

    if (catBadge) catBadge.textContent = `[ ${catName} ]`;
    if (titleEl) titleEl.textContent = proj.title || 'PENDIENTE';
    if (descEl) descEl.textContent = proj.description || 'PENDIENTE';

    if (mediaStage) {
      mediaStage.innerHTML = '';
      if (categoryId === 'motion-graphics' || categoryId === '3d') {
        const video = document.createElement('video');
        video.src = proj.video || 'Videos/Reel.mp4';
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.loop = true;
        if (categoryId === 'motion-graphics') {
          video.poster = proj.poster || 'img/Ejemplo.png';
        }
        if (categoryId === '3d') {
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute('muted', '');
        }
        mediaStage.appendChild(video);
        video.play().catch(() => {});
      } else if (Array.isArray(proj.images) && proj.images.length > 1) {
        // ── Carrusel genérico (foto-montaje, branding, etc.) ──────────
        const slides = proj.images;
        let currentSlide = 0;

        const carousel = document.createElement('div');
        carousel.className = 'fm-carousel';

        const imgEl = document.createElement('img');
        imgEl.src = slides[currentSlide];
        imgEl.alt = `${proj.title || 'Proyecto'} — imagen 1`;
        imgEl.className = 'fm-carousel-img';

        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'fm-carousel-dots';
        const dots = slides.map((_, i) => {
          const d = document.createElement('button');
          d.className = 'fm-carousel-dot' + (i === 0 ? ' is-active' : '');
          d.setAttribute('aria-label', `Imagen ${i + 1}`);
          d.addEventListener('click', () => goTo(i));
          dotsWrap.appendChild(d);
          return d;
        });

        function goTo(idx) {
          currentSlide = idx;
          imgEl.src = slides[currentSlide];
          imgEl.alt = `${proj.title || 'Proyecto'} — imagen ${currentSlide + 1}`;
          dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
        }

        const btnPrev = document.createElement('button');
        btnPrev.type = 'button';
        btnPrev.className = 'fm-carousel-btn fm-carousel-prev';
        btnPrev.setAttribute('aria-label', 'Imagen anterior');
        btnPrev.innerHTML = '&#8592;';
        btnPrev.addEventListener('click', (e) => {
          e.stopPropagation();
          goTo((currentSlide - 1 + slides.length) % slides.length);
        });

        const btnNext = document.createElement('button');
        btnNext.type = 'button';
        btnNext.className = 'fm-carousel-btn fm-carousel-next';
        btnNext.setAttribute('aria-label', 'Siguiente imagen');
        btnNext.innerHTML = '&#8594;';
        btnNext.addEventListener('click', (e) => {
          e.stopPropagation();
          goTo((currentSlide + 1) % slides.length);
        });

        carousel.appendChild(btnPrev);
        carousel.appendChild(imgEl);
        carousel.appendChild(btnNext);
        carousel.appendChild(dotsWrap);
        mediaStage.appendChild(carousel);
      } else {
        const img = document.createElement('img');
        img.src = proj.image || 'img/Ejemplo.png';
        img.alt = proj.title || 'Proyecto';
        mediaStage.appendChild(img);
      }
    }

    if (actionsEl) {
      actionsEl.innerHTML = '';
      if (categoryId === 'web') {
        const visitBtn = document.createElement('a');
        visitBtn.className = 'exit-btn-visitar';
        visitBtn.href = proj.url || '#';
        visitBtn.target = '_blank';
        visitBtn.rel = 'noopener noreferrer';
        visitBtn.textContent = proj.buttonText || 'VISITAR';
        actionsEl.appendChild(visitBtn);
      }
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('exit-project-modal');
    if (!modal) return;

    const video = modal.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initProjectModal() {
    const modal = document.getElementById('exit-project-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('modal-project-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  }

  /* ========================================================
     4. CONTACT FORM INTERACTION
     ======================================================== */
  function initContactForm() {
    const form = document.getElementById('exit-contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-input-nombre');
      const emailInput = document.getElementById('form-input-correo');
      const messageInput = document.getElementById('form-input-mensaje');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        feedback.className = 'form-feedback-message is-error';
        feedback.textContent = 'POR FAVOR, COMPLETÁ TODOS LOS CAMPOS REQUERIDOS.';
        return;
      }

      const successMsg = (content.contacto && content.contacto.form && content.contacto.form.successMessage) ||
        '¡MENSAJE ENVIADO! NOS PONDREMOS EN CONTACTO PRONTO.';
      feedback.className = 'form-feedback-message is-success';
      feedback.textContent = successMsg;

      form.reset();

      setTimeout(() => {
        feedback.style.display = 'none';
      }, 7000);
    });
  }

  /* ========================================================
     5. FULLSCREEN DRAWING CANVAS & TOOL MODAL (DIBUJAR)
     Section 14 Master Prompt & Reference Image 2:
     - Available on ALL pages via the corner DIBUJAR button.
     - Fullscreen canvas over the entire web.
     - Mouse, touch, trackpad.
     - El dibujo sobrevive a la navegación entre HOME, PORTFOLIO, CONTACTO!
       (saved and restored seamlessly via sessionStorage).
     - Tools: PINCEL, GOMA, COLORES (6), GROSOR (4 sizes including spray), BORRAR, SALIR.
     ======================================================== */
  function initDrawingSystem() {
    const drawWrapper = document.getElementById('exit-draw-wrapper');
    const canvas = document.getElementById('exit-draw-canvas');
    const modal = document.getElementById('exit-draw-modal');
    const cornerButtons = document.querySelectorAll('[data-action="open-dibujar"]');
    const salirBtn = document.getElementById('btn-salir-dibujar');
    const borrarBtn = document.getElementById('btn-borrar-dibujar');
    const toolBrushBtn = document.getElementById('tool-brush');
    const toolEraserBtn = document.getElementById('tool-eraser');
    const colorsContainer = document.getElementById('draw-colors-container');
    const sizesContainer = document.getElementById('draw-sizes-container');

    if (!canvas || !modal) return;

    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let isDrawingModeActive = false;
    let currentTool = 'brush';
    let currentColor = '#F238A7';
    let currentSizeConfig = { size: 10, type: 'solid' };

    // Offscreen buffer for resize protection
    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');

    // Document-aware canvas resize: covers full scrollable height
    function resizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const docWidth = Math.max(
        document.documentElement.scrollWidth,
        document.body.scrollWidth,
        window.innerWidth
      );
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight
      );

      if (canvas.width > 0 && canvas.height > 0) {
        offscreenCanvas.width = canvas.width;
        offscreenCanvas.height = canvas.height;
        offscreenCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = docWidth * dpr;
      canvas.height = docHeight * dpr;
      canvas.style.width = docWidth + 'px';
      canvas.style.height = docHeight + 'px';

      ctx.scale(dpr, dpr);

      if (offscreenCanvas.width > 0) {
        ctx.drawImage(offscreenCanvas, 0, 0, offscreenCanvas.width / dpr, offscreenCanvas.height / dpr);
      }
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('load', resizeCanvas);
    resizeCanvas();

    const pageName = window.location.pathname.split('/').pop() || 'index.html';
    const storageKey = 'exit_drawing_' + pageName;

    // RESTORE DRAWING FROM SESSIONSTORAGE (Persists on the page)
    function restoreDrawing() {
      const savedDataUrl = sessionStorage.getItem(storageKey);
      if (savedDataUrl) {
        const img = new Image();
        img.onload = () => {
          const dpr = window.devicePixelRatio || 1;
          ctx.drawImage(img, 0, 0, img.width / dpr, img.height / dpr);
        };
        img.src = savedDataUrl;
      }
    }

    restoreDrawing();

    function persistDrawing() {
      try {
        const dataUrl = canvas.toDataURL();
        sessionStorage.setItem(storageKey, dataUrl);
      } catch (err) {
        console.warn('Canvas persist error:', err);
      }
    }

    // Render 6 Color Swatches
    const drawColors = (content.dibujar && content.dibujar.colors) || [
      { hex: '#F238A7' }, { hex: '#7A00FF' }, { hex: '#EA1A41' },
      { hex: '#1E54FF' }, { hex: '#CFF665' }, { hex: '#F2980C' }
    ];

    if (colorsContainer) {
      colorsContainer.innerHTML = '';
      drawColors.forEach((col, idx) => {
        const hex = typeof col === 'string' ? col : col.hex;
        const swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = 'draw-color-swatch' + (idx === 0 ? ' active' : '');
        swatch.style.backgroundColor = hex;
        swatch.setAttribute('role', 'radio');
        swatch.setAttribute('aria-checked', idx === 0 ? 'true' : 'false');
        swatch.setAttribute('aria-label', `Color ${hex}`);

        swatch.addEventListener('click', () => {
          currentColor = hex;
          if (currentTool === 'eraser') {
            setTool('brush');
          }
          colorsContainer.querySelectorAll('.draw-color-swatch').forEach((s) => {
            const isMatch = s === swatch;
            s.classList.toggle('active', isMatch);
            s.setAttribute('aria-checked', isMatch ? 'true' : 'false');
          });
        });

        colorsContainer.appendChild(swatch);
      });
    }

    // Render 4 Stroke Sizes (small, medium, large, spray)
    const drawSizes = (content.dibujar && content.dibujar.sizes) || [
      { id: 'small', size: 4, type: 'solid' },
      { id: 'medium', size: 10, type: 'solid' },
      { id: 'large', size: 24, type: 'solid' },
      { id: 'spray', size: 30, type: 'spray' }
    ];

    if (sizesContainer) {
      sizesContainer.innerHTML = '';
      drawSizes.forEach((szConfig, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'draw-size-btn' + (idx === 1 ? ' active' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', idx === 1 ? 'true' : 'false');
        btn.setAttribute('aria-label', `Grosor ${szConfig.label || szConfig.id}`);

        if (szConfig.type === 'spray') {
          const sprayBox = document.createElement('span');
          sprayBox.className = 'size-preview-spray';
          const dotsCoords = [
            [-6, -6], [0, -8], [7, -5],
            [-8, 2], [2, 0], [9, 3],
            [-4, 7], [5, 8]
          ];
          dotsCoords.forEach(([dx, dy]) => {
            const p = document.createElement('span');
            p.className = 'spray-particle';
            p.style.transform = `translate(${dx}px, ${dy}px)`;
            sprayBox.appendChild(p);
          });
          btn.appendChild(sprayBox);
        } else {
          const dot = document.createElement('span');
          dot.className = `size-preview-dot dot-${szConfig.id}`;
          btn.appendChild(dot);
        }

        btn.addEventListener('click', () => {
          currentSizeConfig = szConfig;
          sizesContainer.querySelectorAll('.draw-size-btn').forEach((b) => {
            const isMatch = b === btn;
            b.classList.toggle('active', isMatch);
            b.setAttribute('aria-checked', isMatch ? 'true' : 'false');
          });
        });

        sizesContainer.appendChild(btn);
      });
    }

    // Tool switching
    function setTool(toolName) {
      currentTool = toolName;
      if (toolBrushBtn && toolEraserBtn) {
        toolBrushBtn.classList.toggle('active', toolName === 'brush');
        toolBrushBtn.setAttribute('aria-pressed', toolName === 'brush' ? 'true' : 'false');
        toolEraserBtn.classList.toggle('active', toolName === 'eraser');
        toolEraserBtn.setAttribute('aria-pressed', toolName === 'eraser' ? 'true' : 'false');
      }
    }

    if (toolBrushBtn) {
      toolBrushBtn.addEventListener('click', () => setTool('brush'));
    }
    if (toolEraserBtn) {
      toolEraserBtn.addEventListener('click', () => setTool('eraser'));
    }

    // Clear Canvas
    if (borrarBtn) {
      borrarBtn.addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        offscreenCtx.clearRect(0, 0, offscreenCanvas.width, offscreenCanvas.height);
        sessionStorage.removeItem(storageKey);
      });
    }

    // Open / Close Drawing Mode
    function setDrawingActive(active) {
      isDrawingModeActive = active;
      if (drawWrapper) {
        drawWrapper.classList.toggle('is-drawing-active', active);
        drawWrapper.setAttribute('aria-hidden', active ? 'false' : 'true');
      }
      if (modal) {
        modal.classList.toggle('is-visible', active);
      }

      // The DIBUJAR button disappears when drawing is active, and reappears when closed
      const floatingBtn = document.getElementById('exit-btn-dibujar-floating');
      if (floatingBtn) {
        floatingBtn.classList.toggle('is-hidden', active);
      }

      if (active) {
        resizeCanvas();
      }
    }

    cornerButtons.forEach((btn) => {
      btn.addEventListener('click', () => setDrawingActive(true));
    });
    if (salirBtn) {
      salirBtn.addEventListener('click', () => setDrawingActive(false));
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isDrawingModeActive) {
        setDrawingActive(false);
      }
    });

    // Save canvas drawing before page navigation
    window.addEventListener('beforeunload', () => {
      persistDrawing();
    });

    /* --- Drawing Pointer Events with Document-relative Coordinates --- */
    let lastX = 0;
    let lastY = 0;

    function getCoords(e) {
      // Anchored to the exact document coordinates so drawings stay in the page zone
      const pageX = e.pageX !== undefined ? e.pageX : (e.clientX + window.scrollX);
      const pageY = e.pageY !== undefined ? e.pageY : (e.clientY + window.scrollY);
      return {
        x: pageX,
        y: pageY
      };
    }

    function startDraw(e) {
      if (!isDrawingModeActive) return;
      if (modal.contains(e.target)) return;

      isDrawing = true;
      const { x, y } = getCoords(e);
      lastX = x;
      lastY = y;

      if (currentSizeConfig.type === 'spray' && currentTool === 'brush') {
        drawSpray(x, y);
      } else {
        drawStroke(x, y, true);
      }
    }

    function moveDraw(e) {
      if (!isDrawing || !isDrawingModeActive) return;
      const { x, y } = getCoords(e);

      if (currentSizeConfig.type === 'spray' && currentTool === 'brush') {
        drawSpray(x, y);
      } else {
        drawStroke(x, y, false);
      }

      lastX = x;
      lastY = y;
    }

    function endDraw() {
      if (!isDrawing) return;
      isDrawing = false;
      ctx.beginPath();
      persistDrawing();
    }

    function drawStroke(x, y, isStart) {
      ctx.save();
      if (currentTool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = currentSizeConfig.size * 2;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = currentSizeConfig.size;
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      if (isStart) {
        ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
      } else {
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawSpray(x, y) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = currentColor;
      const density = 25;
      const radius = currentSizeConfig.size;

      for (let i = 0; i < density; i++) {
        const offsetAngle = Math.random() * Math.PI * 2;
        const offsetRadius = Math.random() * radius;
        const px = x + Math.cos(offsetAngle) * offsetRadius;
        const py = y + Math.sin(offsetAngle) * offsetRadius;
        const pSize = Math.random() * 2 + 1;

        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Expose toggle function for draggable button
    window.exitToggleDrawing = function () {
      setDrawingActive(!isDrawingModeActive);
    };

    window.addEventListener('pointerdown', startDraw);
    window.addEventListener('pointermove', moveDraw);
    window.addEventListener('pointerup', endDraw);
    window.addEventListener('pointercancel', endDraw);
  }

  /* ========================================================
     6. FLOATING DRAGGABLE DIBUJAR BUTTON
     User can freely drag and move the button anywhere across the screen.
     Persists position across pages via sessionStorage.
     If simply clicked (no drag), toggles DIBUJAR mode.
     ======================================================== */
  function initDraggableButton() {
    const btn = document.getElementById('exit-btn-dibujar-floating');
    if (!btn) return;

    // Restore saved position if available
    const savedLeft = sessionStorage.getItem('exit_btn_left');
    const savedTop = sessionStorage.getItem('exit_btn_top');
    if (savedLeft !== null && savedTop !== null) {
      const leftVal = parseFloat(savedLeft);
      const topVal = parseFloat(savedTop);
      if (leftVal >= 0 && leftVal <= window.innerWidth - 60 && topVal >= 0 && topVal <= window.innerHeight - 40) {
        btn.style.left = leftVal + 'px';
        btn.style.top = topVal + 'px';
        btn.style.right = 'auto';
      }
    }

    let isDragging = false;
    let hasMoved = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    btn.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;

      const rect = btn.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      initialLeft = rect.left;
      initialTop = rect.top;
      hasMoved = false;
      isDragging = true;

      btn.setPointerCapture(e.pointerId);
    });

    btn.addEventListener('pointermove', (e) => {
      if (!isDragging) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!hasMoved && Math.hypot(dx, dy) > 5) {
        hasMoved = true;
        btn.classList.add('is-dragging');
      }

      if (hasMoved) {
        const btnWidth = btn.offsetWidth;
        const btnHeight = btn.offsetHeight;
        const navHeight = 70;

        let newLeft = initialLeft + dx;
        let newTop = initialTop + dy;

        // Clamp to stay inside viewport
        const minLeft = 10;
        const maxLeft = window.innerWidth - btnWidth - 10;
        const minTop = navHeight + 8;
        const maxTop = window.innerHeight - btnHeight - 10;

        newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
        newTop = Math.max(minTop, Math.min(newTop, maxTop));

        btn.style.left = newLeft + 'px';
        btn.style.top = newTop + 'px';
        btn.style.right = 'auto';
      }
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      btn.classList.remove('is-dragging');

      try {
        btn.releasePointerCapture(e.pointerId);
      } catch (err) {}

      if (hasMoved) {
        const rect = btn.getBoundingClientRect();
        sessionStorage.setItem('exit_btn_left', rect.left);
        sessionStorage.setItem('exit_btn_top', rect.top);
      } else {
        if (typeof window.exitToggleDrawing === 'function') {
          window.exitToggleDrawing();
        }
      }
    }

    btn.addEventListener('pointerup', endDrag);
    btn.addEventListener('pointercancel', endDrag);
  }

  /* ========================================================
     6. LEFT SIDEBAR MINIS (PORTFOLIO & CONTACTO)
     5 mini icons arranged from top to bottom on the left side.
     Each mini has 3 dialogues cycling on each click.
     Dialogues appear as a comic text cloud pointing right.
     Deactivates any other active bubble when one is clicked.
     ======================================================== */
  function initSidebarMinis() {
    const container = document.getElementById('exit-sidebar-minis');
    if (!container || !content.nosotros || !content.nosotros.members) return;

    const isPortfolio = window.location.pathname.toLowerCase().includes('portfolio.html');
    const isContacto = window.location.pathname.toLowerCase().includes('contacto.html');

    container.innerHTML = '';

    content.nosotros.members.forEach((member) => {
      // Determine phrases: strictly separate per page (never shared with Home)
      let phrases = null;
      if (isPortfolio) {
        if (content.portfolio && Array.isArray(content.portfolio.minis)) {
          const match = content.portfolio.minis.find(m => m.name && m.name.toUpperCase() === member.name.toUpperCase());
          if (match && Array.isArray(match.phrases) && match.phrases.length > 0) {
            phrases = match.phrases;
          }
        }
        if (!phrases && Array.isArray(member.portfolioPhrases) && member.portfolioPhrases.length > 0) {
          phrases = member.portfolioPhrases;
        }
        if (!phrases) {
          phrases = ["Frase 1", "Frase 2", "Frase 3"];
        }
      } else if (isContacto) {
        if (content.contacto && Array.isArray(content.contacto.minis)) {
          const match = content.contacto.minis.find(m => m.name && m.name.toUpperCase() === member.name.toUpperCase());
          if (match && Array.isArray(match.phrases) && match.phrases.length > 0) {
            phrases = match.phrases;
          }
        }
        if (!phrases && Array.isArray(member.contactoPhrases) && member.contactoPhrases.length > 0) {
          phrases = member.contactoPhrases;
        }
        if (!phrases) {
          phrases = ["Frase 1", "Frase 2", "Frase 3"];
        }
      } else {
        phrases = (Array.isArray(member.phrases) && member.phrases.length > 0)
          ? member.phrases
          : ["Frase 1", "Frase 2", "Frase 3"];
      }

      let currentPhraseIndex = -1;

      // Outer wrapper
      const itemEl = document.createElement('div');
      itemEl.className = 'exit-sidebar-mini-item';
      itemEl.dataset.memberName = member.name;

      // Icon button
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exit-sidebar-mini-btn';
      btn.setAttribute('aria-label', `Diálogos de ${member.name}`);
      btn.setAttribute('title', member.name);
      btn.innerHTML = `<img src="${member.image}" alt="${member.name}" width="60" height="60" loading="lazy">`;

      // Speech Cloud (Nube de texto)
      const cloud = document.createElement('div');
      cloud.className = 'exit-sidebar-speech-cloud';
      cloud.setAttribute('role', 'status');
      cloud.setAttribute('aria-live', 'polite');
      cloud.innerHTML = `
        <span class="cloud-text"></span>
        <span class="cloud-name-badge">${member.name}</span>
      `;

      // Function to advance dialogue
      const advanceDialogue = () => {
        // Deactivate all other active speech clouds and active buttons
        document.querySelectorAll('.exit-sidebar-speech-cloud.is-visible').forEach((otherCloud) => {
          if (otherCloud !== cloud) {
            otherCloud.classList.remove('is-visible', 'is-pop');
          }
        });
        document.querySelectorAll('.exit-sidebar-mini-btn.is-active').forEach((otherBtn) => {
          if (otherBtn !== btn) {
            otherBtn.classList.remove('is-active');
          }
        });

        // Also deactivate member speech bubbles if present
        document.querySelectorAll('.exit-member-speech-bubble.is-visible').forEach((otherBubble) => {
          otherBubble.classList.remove('is-visible', 'is-pop');
        });

        // Advance phrase index
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        const textSpan = cloud.querySelector('.cloud-text');
        if (textSpan) {
          textSpan.textContent = phrases[currentPhraseIndex];
        }

        btn.classList.add('is-active');
        cloud.classList.add('is-visible');

        // Trigger micro pop animation
        cloud.classList.remove('is-pop');
        void cloud.offsetWidth; // trigger reflow
        cloud.classList.add('is-pop');
      };

      // Events
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        advanceDialogue();
      });

      cloud.addEventListener('click', (e) => {
        e.stopPropagation();
        advanceDialogue();
      });

      itemEl.appendChild(btn);
      itemEl.appendChild(cloud);
      container.appendChild(itemEl);
    });

    // Close open speech cloud when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.exit-sidebar-mini-item')) {
        document.querySelectorAll('.exit-sidebar-speech-cloud.is-visible').forEach((c) => {
          c.classList.remove('is-visible', 'is-pop');
        });
        document.querySelectorAll('.exit-sidebar-mini-btn.is-active').forEach((b) => {
          b.classList.remove('is-active');
        });
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.exit-sidebar-speech-cloud.is-visible').forEach((c) => {
          c.classList.remove('is-visible', 'is-pop');
        });
        document.querySelectorAll('.exit-sidebar-mini-btn.is-active').forEach((b) => {
          b.classList.remove('is-active');
        });
      }
    });
  }

  /* ========================================================
     MAIN INITIALIZATION
     ======================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initContent();
    initColorSelector();
    initSidebarMinis();
    initContactForm();
    initDrawingSystem();
    initDraggableButton();
    initProjectModal();
  });

})();
