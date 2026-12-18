(() => {
  const root = document.documentElement;
  const cards = Array.from(document.querySelectorAll('[data-project-card]'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const filterGroup = document.querySelector('.filter-controls');
  const count = document.querySelector('[data-project-count]');
  const dialog = document.querySelector('.project-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogContent = document.querySelector('[data-dialog-content]');
  const closeButton = document.querySelector('[data-dialog-close]');
  const supportsDialog = Boolean(dialog && typeof dialog.showModal === 'function');
  let activeFilter = 'all';
  const additionalHeading = document.querySelector('.additional-heading');
  let returnFocusTo = null;
  let activeStudy = null;
  let skipHistoryOnClose = false;

  const rigGraphic = document.querySelector('.rig-graphic');
  const rigToggle = document.querySelector('[data-rig-animation-toggle]');
  if (rigGraphic && rigToggle) {
    const stillSource = rigGraphic.getAttribute('src');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);
    let paused = false;
    const updateRigAnimation = () => {
      const animate = visible && !document.hidden && !motionPreference.matches && !paused;
      const source = animate ? rigGraphic.dataset.animatedSrc : stillSource;
      if (rigGraphic.getAttribute('src') !== source) rigGraphic.setAttribute('src', source);
      rigToggle.hidden = motionPreference.matches;
      rigToggle.textContent = paused ? 'Play animation' : 'Pause animation';
    };
    rigToggle.addEventListener('click', () => {
      paused = !paused;
      updateRigAnimation();
    });
    document.addEventListener('visibilitychange', updateRigAnimation);
    motionPreference.addEventListener('change', updateRigAnimation);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        updateRigAnimation();
      });
      observer.observe(rigGraphic);
    }
    updateRigAnimation();
  }

  const updateCount = (visible) => {
    if (!count) return;
    count.textContent = `Showing ${visible} of ${cards.length} projects`;
  };

  const applyFilter = (filter) => {
    activeFilter = filter;
    let visible = 0;

    const update = () => {
      cards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      if (additionalHeading) additionalHeading.hidden = filter !== 'all';
    };
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(update);
      visible = cards.filter((card) => filter === 'all' || (card.dataset.categories || '').split(/\s+/).includes(filter)).length;
    } else {
      update();
    }

    filters.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.setAttribute('aria-checked', String(isActive));
      button.tabIndex = isActive ? 0 : -1;
      button.classList.toggle('is-active', isActive);
    });
    updateCount(visible);
  };

  const makeIdsUnique = (container) => {
    const idMap = new Map();
    container.querySelectorAll('[id]').forEach((element) => {
      const oldId = element.id;
      const newId = `${oldId}-dialog`;
      idMap.set(oldId, newId);
      element.id = newId;
    });

    container.querySelectorAll('*').forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        let value = attribute.value;
        if (['aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'for'].includes(attribute.name)) {
          value = value.split(/\s+/).map((id) => idMap.get(id) || id).join(' ');
        }
        value = value.replace(/url\(#([^)]+)\)/g, (match, id) => `url(#${idMap.get(id) || id})`);
        if ((attribute.name === 'href' || attribute.name === 'xlink:href') && value.startsWith('#')) {
          const id = value.slice(1);
          value = `#${idMap.get(id) || id}`;
        }
        if (value !== attribute.value) element.setAttribute(attribute.name, value);
      });
    });
  };

  const studyId = (card) => card.dataset.projectId || card.id;
  const pageUrl = () => `${location.pathname}${location.search}`;

  const openCaseStudy = (trigger, { history: mode = 'push', id } = {}) => {
    const card = id
      ? cards.find((item) => studyId(item) === id)
      : trigger.closest('[data-project-card]');
    const source = card && card.querySelector('.case-content');
    const title = card && card.querySelector('h3');
    if (!supportsDialog || !source || !title) return false;

    const copy = source.cloneNode(true);
    makeIdsUnique(copy);
    dialogTitle.textContent = title.textContent.trim();
    dialogContent.replaceChildren(copy);
    returnFocusTo = trigger || null;
    activeStudy = studyId(card);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    closeButton.focus();

    if (mode === 'push') history.pushState({ study: activeStudy }, '', `#${activeStudy}`);
    else if (mode === 'initial') history.replaceState({ study: activeStudy, initial: true }, '');
    else if (mode === 'adopt' && !(history.state && history.state.study)) history.replaceState({ study: activeStudy }, '');
    return true;
  };

  const closeDialogFromHistory = () => {
    if (!dialog.open) return;
    skipHistoryOnClose = true;
    dialog.close();
  };

  const syncStudyWithHash = (mode) => {
    const id = decodeURIComponent(location.hash.slice(1));
    const known = id && cards.some((card) => studyId(card) === id);
    if (!known) {
      closeDialogFromHistory();
      return;
    }
    if (dialog.open && activeStudy === id) return;
    openCaseStudy(null, { history: mode, id });
  };

  if (filterGroup) filterGroup.hidden = false;
  filters.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
    button.addEventListener('keydown', (event) => {
      const currentIndex = filters.indexOf(button);
      const directions = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(event.key in directions)) return;
      event.preventDefault();
      const nextIndex = (currentIndex + directions[event.key] + filters.length) % filters.length;
      const nextButton = filters[nextIndex];
      applyFilter(nextButton.dataset.filter || 'all');
      nextButton.focus();
    });
  });

  if (supportsDialog) {
    root.classList.add('js-ready');
    document.querySelectorAll('[data-open-details]').forEach((button) => {
      button.hidden = false;
      button.addEventListener('click', () => openCaseStudy(button));
    });
    document.querySelectorAll('[data-open-study]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        openCaseStudy(link, { id: link.dataset.openStudy });
      });
    });
    document.querySelectorAll('[data-load-video]').forEach((button) => {
      button.hidden = false;
    });

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      // Removing the iframe releases the player and stops playback.
      dialogContent.replaceChildren();
      const triggerCard = returnFocusTo && returnFocusTo.closest('[data-project-card]');
      const triggerIsVisible = returnFocusTo && !returnFocusTo.hidden && triggerCard && !triggerCard.hidden;
      const target = triggerIsVisible ? returnFocusTo : filters.find((button) => button.dataset.filter === 'all');
      if (target) target.focus({ preventScroll: true });
      returnFocusTo = null;
      activeStudy = null;
      if (skipHistoryOnClose) {
        skipHistoryOnClose = false;
        return;
      }
      const state = history.state;
      if (state && state.study && !state.initial) history.back();
      else if (location.hash) history.replaceState(null, '', pageUrl());
    });
    window.addEventListener('popstate', () => syncStudyWithHash('adopt'));
    syncStudyWithHash('initial');

    dialogContent.addEventListener('click', (event) => {
      const playButton = event.target.closest('[data-load-video]');
      if (!playButton) return;

      const videoId = playButton.dataset.videoId;
      const shell = playButton.closest('.video-shell');
      if (!videoId || !shell) return;

      const iframe = document.createElement('iframe');
      iframe.className = 'video-iframe';
      iframe.title = 'Iron Echoes project overview video';
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      shell.replaceChildren(iframe);
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  updateCount(cards.length);
})();

