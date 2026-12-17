import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const NAV_LINKS = [
  { cn: '首页', en: 'Home', target: 'hero' },
  { cn: '关于我们', en: 'About Us', target: 'philosophy' },
  { cn: '中国企业', en: 'Chinese Companies', target: 'chinese-companies' },
  { cn: '欧亚合作', en: 'Eurasian Cooperation', target: 'eurasian-cooperation' },
  { cn: '会员服务', en: 'Membership', target: 'benefits', also: ['pricing'] },
  { cn: '联系我们', en: 'Contact Us', target: 'application' },
];

// Раздел, который сейчас под шапкой
const useActiveSection = () => {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const ids = NAV_LINKS.flatMap((link) => [link.target, ...(link.also ?? [])]);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (!hit) return;
        const link = NAV_LINKS.find((l) => l.target === hit.target.id || l.also?.includes(hit.target.id));
        if (link) setActive(link.target);
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
};

const LanguageSwitch = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex items-center text-[15px]">
      {[['cn', 'CN'], ['en', 'EN']].map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={language === value}
          onClick={() => setLanguage(value)}
          className={`min-h-11 min-w-11 transition-colors duration-150 ${language === value ? 'font-semibold text-brand' : 'text-slate hover:text-brand'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

const Navbar = () => {
  const { language } = useLanguage();
  const active = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef(null);
  const markerRef = useRef(null);

  // Черта под активным пунктом переезжает к новому, а не перерисовывается
  useLayoutEffect(() => {
    const place = () => {
      const link = listRef.current?.querySelector('[aria-current="true"]');
      if (!link || !markerRef.current) return;
      markerRef.current.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active, language]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <nav className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6" aria-label={language === 'en' ? 'Main' : '主导航'}>
        <div className="flex items-center gap-5">
          <a href="#hero" onClick={() => setIsOpen(false)} className="block">
            {/* У файла логотипа большие поля, поэтому показывается его середина */}
            <img src="/logo.png" alt="CEBC Logo" width="180" height="70" className="h-[70px] w-[180px] object-cover object-[0_53%] -ml-4" />
          </a>
          <div className="hidden flex-col text-[10px] font-medium leading-[1.3] text-slate min-[1440px]:flex" lang="en">
            <span>Connect</span>
            <span>Empower</span>
            <span>Build</span>
            <span>Create</span>
          </div>
        </div>

        <div ref={listRef} className="relative hidden h-full items-center gap-7 text-[15px] xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              aria-current={active === link.target ? 'true' : undefined}
              className={`flex h-full items-center whitespace-nowrap transition-colors duration-150 ${active === link.target ? 'text-brand' : 'text-ink hover:text-brand'}`}
            >
              {language === 'en' ? link.en : link.cn}
            </a>
          ))}
          <span ref={markerRef} aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-[100px] origin-left bg-gold transition-transform duration-300 ease-out" />
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageSwitch />
          <a href="#application" className="btn btn-blue !min-h-11 whitespace-nowrap !px-5 !text-[15px]">
            {language === 'en' ? 'Become a Member' : '成为会员'}
          </a>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center text-ink"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={language === 'en' ? (isOpen ? 'Close menu' : 'Open menu') : (isOpen ? '关闭菜单' : '打开菜单')}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[2px] w-6 bg-current transition-transform duration-200 ease-out ${isOpen ? 'top-[7px] rotate-45' : 'top-[2px]'}`} />
              <span className={`absolute left-0 h-[2px] w-6 bg-current transition-transform duration-200 ease-out ${isOpen ? 'top-[7px] -rotate-45' : 'top-[12px]'}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-h))] overflow-y-auto border-t border-line bg-white pb-6 transition-[opacity,transform] duration-200 ease-out xl:hidden ${isOpen ? '' : 'pointer-events-none -translate-y-2 opacity-0'}`}
      >
        <div className="wrap flex flex-col pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={() => setIsOpen(false)}
              className={`py-3.5 text-[20px] font-medium ${active === link.target ? 'text-brand' : 'text-ink'}`}
            >
              {language === 'en' ? link.en : link.cn}
            </a>
          ))}
          <a href="#application" onClick={() => setIsOpen(false)} className="btn btn-blue mt-4">
            {language === 'en' ? 'Become a Member' : '成为会员'}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
