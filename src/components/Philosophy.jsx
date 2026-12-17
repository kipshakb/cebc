import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Bi, Words } from './ui';

const PILLARS = [
  { id: 'connect', letter: 'C', cn: '连接', en: 'Connect', descCn: '连接关键人物与资源', descEn: 'Connect with the right people', image: '/images/1-1.webp' },
  { id: 'empower', letter: 'E', cn: '赋能', en: 'Empower', descCn: '获取市场洞察与支持', descEn: 'Empower your business with local access', image: '/images/1-2.webp' },
  { id: 'build', letter: 'B', cn: '共建', en: 'Build', descCn: '建立长期合作关系', descEn: 'Build long-term relationships', image: '/images/1-3.webp' },
  { id: 'create', letter: 'C', cn: '共创', en: 'Create', descCn: '共同创造商业机会', descEn: 'Create new opportunities together', image: '/images/1-4.webp' },
];

const WIDE_QUERY = '(min-width: 900px)';

const Philosophy = () => {
  const { language } = useLanguage();
  const en = language === 'en';
  const [open, setOpen] = useState(0);

  // На узком экране все панели уже раскрыты, поэтому там это не кнопки
  const [isWide, setIsWide] = useState(() => window.matchMedia(WIDE_QUERY).matches);
  useEffect(() => {
    const query = window.matchMedia(WIDE_QUERY);
    const onChange = () => setIsWide(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  const Panel = isWide ? 'button' : 'div';

  return (
    <section id="philosophy" className="section relative overflow-hidden">
      <img src="/images/philosophy_bg.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_60%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/30 to-white/60" />

      <div className="wrap relative">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div>
            <Bi as="h2" className="h2" cn="我们的理念" en="Our Philosophy" enClassName="en-line mt-2" />
            <div className="mt-6 max-w-[38em]">
              <Bi
                as="p"
                className="lead font-medium"
                cn="以连接为起点，与伙伴共创更大的商业价值。"
                en="We connect people, empower businesses, build lasting relationships and create new opportunities across China and Eurasia."
                enClassName="en-line mt-2 !text-ink/80"
              />
            </div>
          </div>
          <div className="lg:self-end lg:justify-self-end">
            <p className="h3">
              {en ? <>From China<br />to a wider Eurasia</> : <>从中国走向欧亚<br />共创更广阔的未来</>}
            </p>
            <p className="en-line mt-2 !text-ink/80" lang="en">
              {en ? 'A shared tomorrow' : <>From China to a wider Eurasia<br />A shared tomorrow</>}
            </p>
          </div>
        </div>

        <div className="panels mt-12 md:mt-16" style={{ '--cols': PILLARS.map((_, i) => (i === open ? '2.6fr' : '1fr')).join(' ') }}>
          {PILLARS.map((pillar, i) => (
            <Panel key={pillar.id} className="panel on-dark" {...(isWide && { type: 'button', 'aria-expanded': i === open, onClick: () => setOpen(i) })}>
              <img src={pillar.image} alt="" loading="lazy" decoding="async" />
              <span className="panel-body">
                <span className="panel-letter" aria-hidden="true">{pillar.letter}</span>
                <span className="mt-4 block text-[22px] font-semibold leading-tight">{en ? pillar.en : pillar.cn}</span>
                {!en && <span className="block text-[15px] text-white/85" lang="en">{pillar.en}</span>}
                <span className="panel-more mt-3 block min-h-[3.6em] md:min-h-[4.4em]">
                  <span className="block text-[18px] font-medium leading-snug">{en ? pillar.descEn : pillar.descCn}</span>
                  {!en && <span className="mt-1 block text-[15px] leading-snug text-white/85" lang="en">{pillar.descEn}</span>}
                </span>
              </span>
            </Panel>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 md:mt-16">
          <Words lang="en" className="text-[clamp(20px,2.2vw,32px)] font-semibold leading-tight text-brand" items={['We connect.', 'Empower.', 'Build.', 'Create.']} />
          {!en && <Words className="text-[17px] text-ink/85" items={['连接中国与欧亚', '共创更广阔的未来']} />}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
