import { useEffect } from 'react';

export function usePortfolioMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = globalThis.matchMedia('(prefers-reduced-motion: no-preference)');
    const hover = globalThis.matchMedia('(hover: hover) and (pointer: fine)');
    const entrance = document.getElementById('intro-entrance');
    const waitingForEntrance = new Set();
    function reveal(target) {
      const order = Number(target.dataset.reveal) || 0;
      const delay = target.closest('.hero') ? Math.min(order, 7) * 55 : (order % 3) * 90;
      target.style.setProperty('--reveal-delay', delay + 'ms');
      target.dataset.revealed = '';
    }
    const observer = globalThis.IntersectionObserver && new globalThis.IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        if (target.closest('.hero') && entrance && !entrance.hidden) waitingForEntrance.add(target);
        else reveal(target);
        observer.unobserve(target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    // Hero typography starts after the independent branded entrance has cleared.
    // No hidden-by-default CSS: content also works when observers are unavailable.
    const entranceObserver = new globalThis.MutationObserver(() => {
      if (!entrance.hidden) return;
      waitingForEntrance.forEach(reveal);
      waitingForEntrance.clear();
      entranceObserver.disconnect();
    });
    if (entrance && !entrance.hidden) entranceObserver.observe(entrance, { attributes: true, attributeFilter: ['hidden'] });
    root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((element) => observer?.observe(element));

    const listeners = new globalThis.AbortController();
    let frame = 0;
    let activeCard;
    let point;

    function clearTilt() {
      globalThis.cancelAnimationFrame(frame);
      frame = 0;
      activeCard?.style.removeProperty('--tilt-x');
      activeCard?.style.removeProperty('--tilt-y');
      activeCard = undefined;
      point = undefined;
    }

    function tilt(event) {
      if (!motion.matches || !hover.matches || event.pointerType !== 'mouse') return;
      const { currentTarget: card } = event;
      // Let the viewport reveal finish before measuring the stationary hit frame.
      if (card.getAnimations().some(animation => animation.playState === 'running')) return;
      if (activeCard !== card) clearTilt();
      activeCard = card;
      point = [event.clientX, event.clientY];
      if (frame) return;

      frame = globalThis.requestAnimationFrame(() => {
        frame = 0;
        const box = card.getBoundingClientRect();
        const [clientX, clientY] = point;
        const angle = (position, start, size) => Math.max(-2, Math.min(2, ((position - start) / size - 0.5) * 4));
        card.style.setProperty('--tilt-x', -angle(clientY, box.top, box.height) + 'deg');
        card.style.setProperty('--tilt-y', angle(clientX, box.left, box.width) + 'deg');
      });
    }

    const options = { passive: true, signal: listeners.signal };
    root.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', tilt, options);
      card.addEventListener('pointerleave', clearTilt, options);
      card.addEventListener('pointercancel', clearTilt, options);
    });
    motion.addEventListener('change', clearTilt, options);
    hover.addEventListener('change', clearTilt, options);
    globalThis.addEventListener('scroll', clearTilt, options);
    globalThis.addEventListener('resize', clearTilt, options);

    return () => {
      observer?.disconnect();
      entranceObserver.disconnect();
      waitingForEntrance.clear();
      listeners.abort();
      clearTilt();
    };
  }, [rootRef]);
}
