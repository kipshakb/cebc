import { useCallback, useEffect, useRef, useState } from 'react';

const swallowClick = (e) => {
  e.stopPropagation();
  e.preventDefault();
};

const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Лента листается пальцем и тачпадом как обычно, а мышью её можно тянуть.
export const useDragScroll = () => {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const el = ref.current;
    let drag = null;

    const updateEdges = () => {
      const atStart = el.scrollLeft < 4;
      const atEnd = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      setEdges((prev) => (prev.atStart === atStart && prev.atEnd === atEnd ? prev : { atStart, atEnd }));
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false, lastX: e.clientX, lastT: e.timeStamp, speed: 0 };
    };

    const onMove = (e) => {
      if (!drag) return;
      const delta = e.clientX - drag.x;
      if (!drag.moved && Math.abs(delta) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        el.classList.add('is-dragging');
      }
      el.scrollLeft = drag.left - delta;
      const dt = e.timeStamp - drag.lastT;
      if (dt > 0) drag.speed = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastT = e.timeStamp;
    };

    const onUp = (e) => {
      if (!drag) return;
      const { moved, speed, lastT } = drag;
      drag = null;
      if (!moved) return;
      // Отпускание после протягивания не должно открывать фото под курсором
      window.addEventListener('click', swallowClick, { capture: true, once: true });
      setTimeout(() => {
        el.classList.remove('is-dragging');
        window.removeEventListener('click', swallowClick, { capture: true });
        if (!isCalm() && e.timeStamp - lastT < 60 && Math.abs(speed) > 0.2) {
          el.scrollBy({ left: -speed * 320, behavior: 'smooth' });
        }
      }, 0);
    };

    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', updateEdges);
    };
  }, []);

  const page = useCallback((direction) => {
    ref.current.scrollBy({ left: direction * ref.current.clientWidth * 0.7, behavior: isCalm() ? 'auto' : 'smooth' });
  }, []);

  return { ref, page, ...edges };
};
