import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMarkets } from '../contexts/MarketsContext';
import { MAP_DOTS, MAP_POINTS } from '../data/eurasiaMap';
import { MARKETS } from '../data/markets';
import { useHeroScene } from '../hooks/useHeroScene';
import { Words } from './ui';

const ORIGIN = MAP_POINTS.shenzhen;

// Подпись рядом с точкой: [сдвиг x, сдвиг y, выравнивание], чтобы соседние города не перекрывались
const LABELS = {
  china: [16, 6, 'start'],
  kazakhstan: [0, -18, 'middle'],
  uzbekistan: [-16, 2, 'end'],
  kyrgyzstan: [16, 0, 'start'],
  tajikistan: [12, 20, 'start'],
  turkmenistan: [-12, 20, 'end'],
  russia: [14, -12, 'start'],
  belarus: [-4, -18, 'middle'],
  caucasus: [-16, 6, 'end'],
};

const PINS = MARKETS.filter((market) => LABELS[market.value]).map((market) => ({
  ...market,
  point: MAP_POINTS[market.value === 'china' ? 'beijing' : market.value],
}));

const routePath = ([x, y]) => {
  const [ox, oy] = ORIGIN;
  const lift = Math.hypot(x - ox, y - oy) * 0.2;
  return `M${ox} ${oy}Q${(x + ox) / 2} ${(y + oy) / 2 - lift} ${x} ${y}`;
};

const Hero = () => {
  const { language } = useLanguage();
  const { markets, toggleMarket } = useMarkets();
  const en = language === 'en';

  const section = useRef(null);
  const stage = useRef(null);
  const copy = useRef(null);
  const photo = useRef(null);
  const layer = useRef(null);
  const svg = useRef(null);
  const isScene = useHeroScene({ section, stage, copy, photo, layer, svg, origin: ORIGIN });

  // Вне сцены маршруты прочерчиваются один раз, когда карта появилась на экране
  const [isMapSeen, setIsMapSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsMapSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className={`hero on-dark ${isScene ? 'is-scene' : ''}`}>
      <div ref={section} className="hero-track">
      <div ref={stage} className="hero-stage">
        <div ref={copy} className={`hero-copy ${isScene ? '' : 'wrap'}`}>
          <h1 className="hero-title">
            <span className="block">{en ? 'Join CEBC' : '加入CEBC'}</span>
            <span className="block text-balance text-[0.62em] leading-[1.2] tracking-[-0.02em]">{en ? 'Connect China and Eurasia' : '连接中国与欧亚'}</span>
            {!en && <span lang="en" className="mt-3 block text-[max(0.25em,16px)] font-normal leading-[1.4] tracking-normal text-white/85">Join CEBC, Connect China and Eurasia</span>}
          </h1>
          <p className="lead mt-6 max-w-[34em] text-white/90">
            {en
              ? 'Become a CEBC Corporate Member to join a pragmatic, professional, and sustainable business community. Connect with government bodies, enterprises, and industry partners across China and Eurasia.'
              : '成为CEBC企业会员，融入一个务实、专业、可持续的商业社区，与中国及欧亚地区的政府机构、企业和行业伙伴建立联系，把握更多合作与发展机会。'}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#pricing" className="btn btn-gold">{en ? 'Become a Corporate Member' : '成为企业会员'}</a>
            <a href="#benefits" className="btn btn-line">{en ? 'Explore Benefits' : '了解会员权益'}</a>
          </div>
          <Words
            className="mt-10 text-[15px] text-white/80"
            items={en
              ? ['Wider market', 'Closer cooperation', 'Longer-term opportunities']
              : ['更广阔的市场', '更紧密的合作', '更长远的机遇']}
          />
        </div>

        <div ref={photo} className="hero-photo">
          <img src="/images/Shenzhen-hiteck-4.webp" alt={en ? 'Shenzhen Civic Center and the city skyline' : '深圳市民中心与城市天际线'} fetchPriority="high" />
        </div>

        <div ref={layer} className={`map-layer ${isScene ? '' : 'wrap'}`}>
          <div className="map-panel">
            <h2 className="text-[clamp(30px,2.9vw,40px)] font-semibold leading-[1.2] tracking-[-0.02em]">
              {en ? <>From China<br />to a wider Eurasia</> : <>从中国走向欧亚<br />共创更广阔的未来</>}
            </h2>
            {en
              ? <p className="en-line mt-4">A shared tomorrow</p>
              : <p className="en-line mt-4" lang="en">From China to a wider Eurasia<br />A shared tomorrow</p>}

            <fieldset className="map-choice mt-8">
              <legend className="mb-3 text-[15px] text-white/85">{en ? 'Select Markets' : '请选择关注市场'}</legend>
              <div className="flex flex-wrap gap-2">
                {MARKETS.map((market) => {
                  const isOn = markets.includes(market.value);
                  return (
                    <button key={market.value} type="button" aria-pressed={isOn} onClick={() => toggleMarket(market.value)} className={`chip ${isOn ? 'is-on' : ''}`}>
                      {en ? market.en : market.cn}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <a href="#application" className="map-cta btn btn-gold mt-6 self-start">{en ? 'Become a Member' : '成为会员'}</a>
          </div>

          <svg
            ref={svg}
            className={`map-svg ${markets.length ? 'has-choice' : ''}`}
            viewBox={isScene ? '0 0 1600 900' : '520 170 960 540'}
            preserveAspectRatio={isScene ? 'xMidYMid slice' : 'xMidYMid meet'}
            style={isScene ? undefined : { '--draw': isMapSeen ? 0 : 1 }}
            aria-hidden="true"
          >
            <g className="map-dots"><path d={MAP_DOTS} /></g>
            {PINS.map((pin) => (
              <path key={pin.value} className={`route ${markets.includes(pin.value) ? 'is-on' : ''}`} d={routePath(pin.point)} pathLength="1" />
            ))}
            {!isScene && <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="13" fill="#f0a800" />}
            {PINS.map(({ value, cn, en: enName, point: [x, y] }) => {
              const [dx, dy, anchor] = LABELS[value];
              return (
                <g key={value} className={`pin ${markets.includes(value) ? 'is-on' : ''}`} onClick={() => toggleMarket(value)}>
                  <circle className="pin-hit" cx={x} cy={y} r="16" />
                  <circle className="pin-dot" cx={x} cy={y} r="5" />
                  <text x={x + dx} y={y + dy} textAnchor={anchor}>{en ? enName : cn}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      </div>
      <Facts />
    </section>
  );
};

const FACTS = [
  { valueCn: '100+', valueEn: '100+', cn: '会员与合作伙伴', en: 'Members & Partners' },
  { valueCn: '5', valueEn: '5', cn: '中亚国家', en: 'Central Asian Countries' },
  { valueCn: '丰富的', valueEn: 'Abundant', cn: '商业机会', en: 'Opportunities' },
  { valueCn: '强大的', valueEn: 'Strong', cn: '专家网络', en: 'Expert Network' },
];

const Facts = () => {
  const { language } = useLanguage();
  const en = language === 'en';
  return (
    <div className="relative z-10 bg-brand-deep">
      <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.en} className="flex flex-col-reverse justify-end">
            <dt className="text-[15px] text-white/80">{en ? fact.en : fact.cn}</dt>
            <dd className="text-[clamp(28px,2.6vw,40px)] font-semibold leading-tight">{en ? fact.valueEn : fact.valueCn}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default Hero;
