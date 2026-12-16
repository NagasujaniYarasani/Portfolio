(() => {
  const { AbortController, document, location, requestAnimationFrame, setTimeout, clearTimeout } = globalThis;
  const entrance = document.getElementById('intro-entrance');
  if (!entrance || (location.hash && location.hash !== '#intro')) return;

  const events = new AbortController();
  let fallback;

  function dismiss() {
    entrance.hidden = true;
    clearTimeout(fallback);
    events.abort();
  }

  entrance.addEventListener('animationend', (event) => {
    if (event.target === entrance) dismiss();
  }, { signal: events.signal });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') dismiss();
  }, { signal: events.signal });
  document.addEventListener('pointerdown', dismiss, { once: true, signal: events.signal });

  function show() {
    entrance.hidden = false;
    fallback = setTimeout(dismiss, 2400);

    // Give the initial frame a chance to paint before starting the exit timeline.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!entrance.hidden) entrance.dataset.playing = '';
    }));
  }

  if (document.visibilityState === 'visible') show();
  else document.addEventListener('visibilitychange', show, { once: true, signal: events.signal });
})();
