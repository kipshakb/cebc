import React, { useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useDragScroll } from '../hooks/useDragScroll';
import { Bi, Chevron, Words } from './ui';

const STATS = [
  { value: '40+', cn: '商务代表团', en: 'Business Delegations' },
  { value: '200+', cn: '企业对接', en: 'Company Meetings' },
  { value: '30+', cn: '国家和地区', en: 'Countries & Regions' },
  { value: '10+', cn: '大型活动', en: 'Major Events' }
];

const GALLERY = [
  { titleCn: '企业参访', titleEn: 'Company Visits', image: '/images/3-4.webp' },
  { titleCn: '政府及机构会议', titleEn: 'Government & Institutional Meetings', image: '/images/3-1.webp' },
  { titleCn: '国际论坛与重大活动', titleEn: 'International Forums & Events', image: '/images/1-1.webp' },
  { titleCn: '展会与市场拓展', titleEn: 'Exhibitions & Market Development', image: '/images/3-3.webp' },
  { titleCn: '项目考察', titleEn: 'Project Site Visits', image: '/images/1-3.webp' },
  { titleCn: '项目合作', titleEn: 'Project Cooperation', image: '/images/1-2.webp' },
  { titleCn: 'B2B 对接', titleEn: 'B2B Matchmaking', image: '/images/1-4.webp' },
  { titleCn: '商务及MBA代表团', titleEn: 'Business & MBA Delegations', image: '/images/3-2.webp' },
];

const PARTNERS = [
  {
    name: '2026 SCO Business Council Annual Meeting',
    logo: '/images/SCO_logo-01.webp'
  },
  {
    name: 'World Nomad Games (2024)',
    logo: '/images/wng%20logo.webp'
  },
  {
    name: 'RES 2026 Astana',
    logo: '/images/res.webp'
  },
  {
    name: 'GLA Global Logistics Conference',
    logo: '/images/gla.webp'
  },
  {
    name: 'C5+1 Business Forum',
    logo: '/images/c5+1.webp'
  },
  {
    name: 'GDTE (Guangzhou)',
    logo: '/images/gdte.webp'
  },
];

const Gallery = () => {
  const { language } = useLanguage();
  const en = language === 'en';
  const { ref, page, atStart, atEnd } = useDragScroll();
  const dialog = useRef(null);
  const [current, setCurrent] = useState(0);
  const title = (item) => (en ? item.titleEn : item.titleCn);

  const open = (index) => {
    setCurrent(index);
    dialog.current.showModal();
  };
  const step = (direction) => setCurrent((i) => (i + direction + GALLERY.length) % GALLERY.length);
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <>
      <div className="wrap mb-5 flex justify-end gap-2">
        <button type="button" className="round-btn" disabled={atStart} onClick={() => page(-1)} aria-label={en ? 'Previous photos' : '上一组照片'}><Chevron direction="left" /></button>
        <button type="button" className="round-btn" disabled={atEnd} onClick={() => page(1)} aria-label={en ? 'Next photos' : '下一组照片'}><Chevron /></button>
      </div>

      <ul ref={ref} className="strip">
        {GALLERY.map((item, i) => {
          const isWide = i % 3 === 0;
          return (
            <li key={item.image} className={isWide ? 'w-[clamp(290px,43vw,600px)]' : 'w-[clamp(240px,26vw,370px)]'}>
              <button type="button" className="zoom block w-full text-left" onClick={() => open(i)}>
                <span className={`block h-[clamp(240px,30vw,420px)] overflow-hidden ${i === 0 ? 'rounded-l-[var(--hook)]' : ''}`}>
                  <img src={item.image} alt="" loading="lazy" decoding="async" draggable="false" className="size-full object-cover" />
                </span>
                <span className="mt-3 block text-[18px] font-semibold leading-snug">{title(item)}</span>
                {!en && <span className="en-line block" lang="en">{item.titleEn}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Esc, возврат фокуса и блокировку фона даёт сам <dialog> */}
      <dialog ref={dialog} className="lightbox" aria-label={title(GALLERY[current])} onKeyDown={onKeyDown} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <img src={GALLERY[current].image} alt={title(GALLERY[current])} className="h-[min(70dvh,680px)] w-full bg-ink object-contain" />
        <div className="flex items-center justify-between gap-4 p-4">
          <p className="text-[17px] font-semibold leading-snug">
            {title(GALLERY[current])}
            {!en && <span className="en-line block font-normal" lang="en">{GALLERY[current].titleEn}</span>}
          </p>
          <div className="flex shrink-0 gap-2">
            <button type="button" className="round-btn" onClick={() => step(-1)} aria-label={en ? 'Previous photo' : '上一张'}><Chevron direction="left" /></button>
            <button type="button" className="round-btn" onClick={() => step(1)} aria-label={en ? 'Next photo' : '下一张'}><Chevron /></button>
            <button type="button" className="round-btn" onClick={() => dialog.current.close()} aria-label={en ? 'Close' : '关闭'}>
              <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

const EurasianCooperation = () => {
  const { language } = useLanguage();
  const en = language === 'en';

  return (
    <section id="eurasian-cooperation" className="section relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-[min(900px,70vw)] [mask-image:linear-gradient(#000_35%,transparent)]">
        <img src="/images/bg%20image.webp" alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-60" />
      </div>

      <div className="relative">
        <div className="wrap">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[7fr_4fr]">
            <div>
              <p className="mb-3 font-medium text-brand">{en ? 'CEBC in Eurasia: proven track record' : <>我们的实践 <span lang="en" className="ml-2 font-normal">CEBC in Eurasia</span></>}</p>
              <Bi as="h2" className="h2" cn="在欧亚的实际行动" en="CEBC in Action" enClassName="en-line mt-2 !text-ink/80" />
              <div className="mt-6 max-w-[42em]">
                <Bi
                  as="p"
                  className="lead"
                  cn="我们通过商务代表团、企业对接、政府及机构沟通、展会活动和项目合作，帮助中国企业在中亚及欧亚市场建立真实、长期的合作关系。"
                  en="Through business delegations, company matchmaking, institutional engagement, exhibitions and project cooperation, we help Chinese companies build real, long-term partnerships in Central Asia and the wider Eurasia region."
                  enClassName="en-line mt-2 !text-ink/80"
                />
              </div>
            </div>
            <div className="lg:self-end lg:justify-self-end">
              <p className="h3">
                {en ? <>From Dialogue to Partnership<br />From Projects to Shared Growth</> : <>从对话到合作<br />从项目到共同发展</>}
              </p>
              <p className="en-line mt-2 !text-ink/80" lang="en">
                {en ? 'Bridging regional commerce' : <>From dialogue to partnership<br />From projects to shared growth</>}
              </p>
              <Words lang="en" className="en-line mt-4 !text-ink/80" items={['Connect', 'Empower', 'Build', 'Create']} />
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-16 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.en} className="flex flex-col-reverse justify-end">
                <dt>
                  <span className="block font-medium">{en ? stat.en : stat.cn}</span>
                  {!en && <span className="en-line block !text-ink/80" lang="en">{stat.en}</span>}
                </dt>
                <dd className="mb-2 text-[clamp(44px,5vw,76px)] font-semibold leading-none tracking-[-0.03em] text-brand">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10"><Gallery /></div>

        <div className="wrap mt-16 md:mt-24">
          <Bi as="h3" className="h3" cn="部分项目与活动" en="Selected Projects & Engagements" />
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((partner) => (
              <li key={partner.name}>
                <img src={partner.logo} alt="" loading="lazy" decoding="async" className="h-24 w-full object-contain object-left" />
                <p className="mt-3 text-[15px] leading-snug" lang="en">{partner.name}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-slate">{en ? 'More cases coming soon' : '更多合作与案例，持续更新中'}</p>
        </div>
      </div>
    </section>
  );
};

export default EurasianCooperation;
