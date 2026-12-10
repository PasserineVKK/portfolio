function initLearnerBoard() {
  const root = document.querySelector('[data-learner-board]');
  if (!(root instanceof HTMLElement) || root.dataset.boardReady === 'true') return;
  root.dataset.boardReady = 'true';

  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const formalSection = document.getElementById('formal-summary');
  const scrollToFormal = () => {
    if (!formalSection) return;
    formalSection.scrollIntoView({
      behavior: reduceMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  /* ------------------------------------------------------------------------
     1. RAW STICKY NOTE DIALOG
     ------------------------------------------------------------------------ */
  const noteDialog = document.getElementById('note-dialog');
  const noteSheet = noteDialog?.querySelector('[data-note-sheet]');
  const noteKicker = noteDialog?.querySelector('[data-note-kicker]');
  const noteTitle = noteDialog?.querySelector('[data-note-title]');
  const notePre = noteDialog?.querySelector('[data-note-pre]');
  const noteBody = noteDialog?.querySelector('[data-note-body]');
  const noteTriggers = [...root.querySelectorAll('[data-note-trigger]')];

  let activeNoteIndex = 0;
  let lastNoteTrigger = null;

  const renderNote = (index) => {
    const safeIndex = (index + noteTriggers.length) % noteTriggers.length;
    const btn = noteTriggers[safeIndex];
    if (!(btn instanceof HTMLElement)) return;
    activeNoteIndex = safeIndex;

    const rawTemplate = document.getElementById(btn.dataset.noteSource || '');
    const rawText = rawTemplate instanceof HTMLTemplateElement ? rawTemplate.content.textContent || '' : '';

    if (noteSheet instanceof HTMLElement) {
      noteSheet.dataset.tone = btn.dataset.noteTone || 'pink';
    }
    if (noteKicker) noteKicker.textContent = btn.dataset.noteKicker || '';
    if (noteTitle) noteTitle.textContent = btn.dataset.noteTitle || '';
    if (notePre) notePre.textContent = rawText;
    if (noteBody) noteBody.scrollTop = 0;
  };

  if (noteDialog instanceof HTMLDialogElement && noteTriggers.length > 0) {
    noteTriggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        lastNoteTrigger = btn;
        renderNote(idx);
        noteDialog.showModal();
      });
    });

    noteDialog.querySelector('[data-note-prev]')?.addEventListener('click', () => renderNote(activeNoteIndex - 1));
    noteDialog.querySelector('[data-note-next]')?.addEventListener('click', () => renderNote(activeNoteIndex + 1));
    noteDialog.querySelector('[data-note-close]')?.addEventListener('click', () => noteDialog.close());

    noteDialog.querySelector('[data-jump-formal]')?.addEventListener('click', () => {
      lastNoteTrigger = null;
      noteDialog.close();
      window.setTimeout(scrollToFormal, 60);
    });

    noteDialog.addEventListener('click', (event) => {
      if (event.target === noteDialog || event.target === noteDialog.querySelector('.board-modal-shell')) {
        noteDialog.close();
      }
    });

    noteDialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderNote(activeNoteIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderNote(activeNoteIndex + 1);
      }
    });

    noteDialog.addEventListener('close', () => {
      if (lastNoteTrigger instanceof HTMLElement) lastNoteTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     2. SMOOTH FLIP SHARED-ELEMENT ZOOM LIGHTBOX (CERT + 3 PHOTOS)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox-dialog');
  const lightboxFrame = lightbox?.querySelector('[data-lightbox-frame]');
  const lightboxImg = lightbox?.querySelector('[data-lightbox-img]');
  const lightboxMeta = lightbox?.querySelector('[data-lightbox-meta]');
  const lightboxLabel = lightbox?.querySelector('[data-lightbox-label]');
  const lightboxCaption = lightbox?.querySelector('[data-lightbox-caption]');
  const visualTriggers = [...root.querySelectorAll('[data-visual-trigger]')];

  let activeVisualIndex = 0;
  let lastVisualTrigger = null;
  let isAnimatingClose = false;

  const setLightboxContent = (index) => {
    const safeIndex = (index + visualTriggers.length) % visualTriggers.length;
    const btn = visualTriggers[safeIndex];
    if (!(btn instanceof HTMLElement)) return null;
    activeVisualIndex = safeIndex;

    const thumb = btn.querySelector('img');
    const src = btn.dataset.visualSrc || thumb?.currentSrc || thumb?.getAttribute('src') || '';
    const alt = btn.dataset.visualAlt || thumb?.getAttribute('alt') || '';

    if (lightboxImg instanceof HTMLImageElement) {
      lightboxImg.src = src;
      lightboxImg.alt = alt;
    }
    if (lightboxFrame instanceof HTMLElement) {
      lightboxFrame.dataset.zoomed = 'false';
    }
    if (lightboxMeta) lightboxMeta.textContent = btn.dataset.visualMeta || '';
    if (lightboxLabel) lightboxLabel.textContent = btn.dataset.visualLabel || '';
    if (lightboxCaption) lightboxCaption.textContent = btn.dataset.visualCaption || '';

    return { btn, thumb };
  };

  const animateFlipIn = (btn, thumb) => {
    if (reduceMotion() || !(lightboxFrame instanceof HTMLElement) || !(thumb instanceof HTMLElement)) return;

    const fromRect = thumb.getBoundingClientRect();
    const tilt = btn.dataset.visualTilt || '0deg';

    requestAnimationFrame(() => {
      const toRect = lightboxFrame.getBoundingClientRect();
      if (!toRect.width || !toRect.height) return;

      const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
      const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
      const sx = Math.max(0.15, fromRect.width / toRect.width);
      const sy = Math.max(0.15, fromRect.height / toRect.height);

      lightboxFrame.animate(
        [
          {
            transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy}) rotate(${tilt})`,
            opacity: 0.72,
          },
          {
            transform: 'translate3d(0, 0, 0) scale(1, 1) rotate(0deg)',
            opacity: 1,
          },
        ],
        {
          duration: 440,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      );
    });
  };

  const closeLightboxSmooth = (skipFlip = false) => {
    if (!(lightbox instanceof HTMLDialogElement) || !lightbox.open || isAnimatingClose) return;

    const btn = visualTriggers[activeVisualIndex];
    const thumb = btn?.querySelector('img');

    if (skipFlip || reduceMotion() || !(lightboxFrame instanceof HTMLElement) || !(thumb instanceof HTMLElement)) {
      lightbox.close();
      return;
    }

    const fromRect = lightboxFrame.getBoundingClientRect();
    const toRect = thumb.getBoundingClientRect();
    const inViewport = toRect.bottom > 0 && toRect.top < window.innerHeight;

    if (!inViewport || !fromRect.width || !fromRect.height) {
      lightbox.close();
      return;
    }

    isAnimatingClose = true;
    lightboxFrame.dataset.zoomed = 'false';

    const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
    const sx = Math.max(0.15, toRect.width / fromRect.width);
    const sy = Math.max(0.15, toRect.height / fromRect.height);
    const tilt = btn?.dataset.visualTilt || '0deg';

    const anim = lightboxFrame.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1, 1) rotate(0deg)', opacity: 1 },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy}) rotate(${tilt})`,
          opacity: 0.25,
        },
      ],
      {
        duration: 300,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    );

    anim.onfinish = () => {
      isAnimatingClose = false;
      if (lightbox.open) lightbox.close();
    };
    anim.oncancel = () => {
      isAnimatingClose = false;
    };
  };

  const switchVisual = (delta) => {
    setLightboxContent(activeVisualIndex + delta);
    if (!reduceMotion() && lightboxFrame instanceof HTMLElement) {
      lightboxFrame.animate(
        [
          { opacity: 0.4, transform: `translateX(${delta > 0 ? 22 : -22}px) scale(0.97)` },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ],
        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
  };

  if (lightbox instanceof HTMLDialogElement && visualTriggers.length > 0) {
    visualTriggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        lastVisualTrigger = btn;
        const result = setLightboxContent(idx);
        lightbox.showModal();
        if (result) animateFlipIn(result.btn, result.thumb);
      });
    });

    lightboxFrame?.addEventListener('click', () => {
      if (!(lightboxFrame instanceof HTMLElement)) return;
      lightboxFrame.dataset.zoomed = lightboxFrame.dataset.zoomed === 'true' ? 'false' : 'true';
    });

    lightbox.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => switchVisual(-1));
    lightbox.querySelector('[data-lightbox-next]')?.addEventListener('click', () => switchVisual(1));
    lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', () => closeLightboxSmooth());

    lightbox.querySelector('[data-jump-formal]')?.addEventListener('click', () => {
      lastVisualTrigger = null;
      closeLightboxSmooth(true);
      window.setTimeout(scrollToFormal, 60);
    });

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target === lightbox.querySelector('.board-modal-shell')) {
        closeLightboxSmooth();
      }
    });

    lightbox.addEventListener('cancel', (event) => {
      if (!reduceMotion() && !isAnimatingClose) {
        event.preventDefault();
        closeLightboxSmooth();
      }
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        switchVisual(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        switchVisual(1);
      }
    });

    lightbox.addEventListener('close', () => {
      const targetBtn = visualTriggers[activeVisualIndex] || lastVisualTrigger;
      if (lastVisualTrigger !== null && targetBtn instanceof HTMLElement) {
        targetBtn.focus();
      }
    });
  }
}

document.addEventListener('astro:page-load', initLearnerBoard);
initLearnerBoard();
