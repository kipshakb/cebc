import { useEffect, useState } from 'react';

const SCENE_QUERY = '(min-width: 1100px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const PIN_SIZE = 84; // диаметр фото, когда оно стало точкой на карте

const clamp = (value) => Math.min(1, Math.max(0, value));
const span = (p, from, to) => clamp((p - from) / (to - from));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

// Прокрутка ведёт фото Шэньчжэня с первого экрана в его точку на карте.
// Стили пишутся прямо в элементы: состояние React на каждый кадр не меняется.
export const useHeroScene = ({ section, stage, copy, photo, layer, svg, origin }) => {
  const [isScene, setIsScene] = useState(() => window.matchMedia(SCENE_QUERY).matches);

  useEffect(() => {
    const query = window.matchMedia(SCENE_QUERY);
    const onChange = () => setIsScene(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isScene) return undefined;

    const els = { copy: copy.current, photo: photo.current, layer: layer.current, svg: svg.current };
    let base;
    let frame = 0;

    const measure = () => {
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = els.photo;
      const layerTop = els.layer.offsetTop;
      const { width, height } = els.svg.getBoundingClientRect();
      // preserveAspectRatio="xMidYMid slice" для viewBox 1600×900
      const k = Math.max(width / 1600, height / 900);
      base = {
        w, h,
        dx: (width - 1600 * k) / 2 + origin[0] * k - (x + w / 2),
        dy: layerTop + (height - 900 * k) / 2 + origin[1] * k - (y + h / 2),
        hook: parseFloat(getComputedStyle(document.documentElement).fontSize) * 7,
      };
    };

    const draw = () => {
      frame = 0;
      const total = section.current.offsetHeight - stage.current.offsetHeight;
      const p = clamp(-section.current.getBoundingClientRect().top / total);
      const { w, h, dx, dy, hook } = base;

      const q = easeInOut(span(p, 0, 0.62));
      const side = Math.min(w, h);
      const scale = (PIN_SIZE / side) ** q;
      const left = hook + (side / 2 - hook) * q;
      const right = (side / 2) * q;
      els.photo.style.transform = `translate(${dx * q}px, ${dy * q}px) scale(${scale})`;
      els.photo.style.clipPath = `inset(${((h - side) / 2) * q}px ${((w - side) / 2) * q}px round ${left}px ${right}px ${right}px ${left}px)`;

      const leave = span(p, 0.03, 0.22);
      els.copy.style.opacity = 1 - leave;
      els.copy.style.transform = `translateY(${-32 * leave}px)`;
      els.copy.inert = leave > 0.6;

      const enter = span(p, 0.2, 0.46);
      els.layer.style.opacity = enter;
      els.layer.inert = enter < 0.6;
      els.layer.style.setProperty('--draw', 1 - easeInOut(span(p, 0.5, 0.9)));
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const onResize = () => { measure(); schedule(); };

    measure();
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      [els.copy, els.photo, els.layer].forEach((el) => {
        el.removeAttribute('style');
        el.inert = false;
      });
    };
  }, [isScene, section, stage, copy, photo, layer, svg, origin]);

  return isScene;
};
