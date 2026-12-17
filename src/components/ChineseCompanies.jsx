import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Bi } from './ui';

const SERVICES = [
  {
    id: '01',
    titleCn: '市场进入支持',
    titleEn: 'Market Entry Support',
    descCn: '市场调研、进入策略、本地政策解读与资源精准对接',
    descEn: 'Market research, entry strategy, local policies & resource matchmaking',
    image: '/images/1-1.webp'
  },
  {
    id: '02',
    titleCn: 'B2B & B2G 商务拓展',
    titleEn: 'B2B & B2G Business Development',
    descCn: '客户开发、战略伙伴寻找、高层商务对接与政府机构沟通',
    descEn: 'Client development, partner search, B2B meetings & institutional outreach',
    image: '/images/3-1.webp'
  },
  {
    id: '03',
    titleCn: '商务及MBA代表团',
    titleEn: 'Business & MBA Delegations',
    descCn: '海外企业参访、定制化商务考察、高管研修与MBA交流项目',
    descEn: 'Enterprise visits, customized business tours & executive exchange programs',
    image: '/images/3-2.webp'
  },
  {
    id: '04',
    titleCn: 'PR、市场推广及产品发布',
    titleEn: 'PR, Marketing & Product Launch',
    descCn: '区域品牌塑造、主流媒体传播、多语种本地化营销与发布会执行',
    descEn: 'Regional branding, media coverage, localized marketing & launch events',
    image: '/images/1-2.webp'
  },
  {
    id: '05',
    titleCn: '展会及市场拓展支持',
    titleEn: 'Exhibition & Market Expansion',
    descCn: '国际重点展会规划、展位设计搭建、专业买家邀约与现场展洽',
    descEn: 'Trade show planning, booth build, buyer invitations & onsite support',
    image: '/images/3-3.webp'
  },
  {
    id: '06',
    titleCn: '战略咨询及专项项目',
    titleEn: 'Strategic Consulting & Projects',
    descCn: '跨境投资研报、行业可行性论证、产业落地与合规风险支持',
    descEn: 'Cross-border investment reports, feasibility analysis & compliance advisory',
    image: '/images/3-4.webp'
  }
];

const ChineseCompanies = () => {
  const { language } = useLanguage();
  const en = language === 'en';
  // previous остаётся под новым фото, пока оно раскрывается
  const [{ open, previous }, setView] = useState({ open: 0, previous: 0 });
  const [hasSwitched, setHasSwitched] = useState(false);

  const show = (index) => {
    if (index === open) return;
    setHasSwitched(true);
    setView({ open: index, previous: open });
  };

  return (
    <section id="chinese-companies" className="bg-white">
      <div className="section wrap">
        <div className="max-w-[900px]">
          <Bi
            as="h2"
            className="h2"
            cn="为中国企业提供全方位支持"
            en="A full range of support for Chinese companies"
            enClassName="en-line mt-3"
          />
          <div className="mt-6 max-w-[42em]">
            <Bi
              as="p"
              className="lead"
              cn="从市场进入到项目落地，CEBC为中国企业在中亚及更广泛的欧亚市场提供专业、务实、可执行的本地支持。"
              en="From market entry to local execution, CEBC provides practical and result-oriented support for Chinese companies in Central Asia and the wider Eurasia region."
              enClassName="en-line mt-2"
            />
          </div>
        </div>

        <div className="mt-12 grid items-start gap-x-16 gap-y-10 md:mt-16 lg:grid-cols-[6fr_5fr]">
          <div>
            <h3 className="mb-2 text-[17px] text-slate">{en ? 'Our services for Chinese enterprises' : <>我们的服务 <span lang="en">Our services</span></>}</h3>
            <ul>
              {SERVICES.map((service, i) => {
                const isOpen = i === open;
                return (
                  <li key={service.id} className="border-b border-line">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-${service.id}`}
                      onClick={() => show(i)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span>
                        <span className={`h3 block transition-colors duration-150 ${isOpen ? 'text-brand' : 'text-ink group-hover:text-brand'}`}>{en ? service.titleEn : service.titleCn}</span>
                        {!en && <span className="en-line mt-0.5 block" lang="en">{service.titleEn}</span>}
                      </span>
                      <span className="relative block size-5 shrink-0 text-brand" aria-hidden="true">
                        <span className="absolute left-0 top-[9px] h-[2px] w-5 bg-current" />
                        <span className={`absolute left-0 top-[9px] h-[2px] w-5 bg-current transition-transform duration-200 ease-out ${isOpen ? '' : 'rotate-90'}`} />
                      </span>
                    </button>
                    <div id={`service-${service.id}`} className={`fold ${isOpen ? 'is-open' : ''}`}>
                      <div>
                        <p className="max-w-[36em]">{en ? service.descEn : service.descCn}</p>
                        <img src={service.image} alt="" loading="lazy" decoding="async" className="hook-frame mt-5 h-[220px] w-full object-cover sm:h-[320px] lg:hidden" />
                        <a href="#application" className="link mb-6 mt-4 inline-block">{en ? 'Learn more' : '了解更多'}</a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="sticky top-[calc(var(--nav-h)+32px)] hidden lg:block">
            <div className="hook-frame relative aspect-[5/6] max-h-[calc(100svh-var(--nav-h)-180px)] w-full bg-snow">
              <img src={SERVICES[previous].image} alt="" className="absolute inset-0 size-full object-cover" />
              <img key={open} src={SERVICES[open].image} alt={en ? SERVICES[open].titleEn : SERVICES[open].titleCn} className={`absolute inset-0 size-full object-cover ${hasSwitched ? 'wipe' : ''}`} />
            </div>
            <div className="mt-6 flex justify-between gap-8">
              <p className="h3">{en ? <>Connecting Opportunities<br />Building Tomorrow</> : <>连接机遇<br />共建未来</>}</p>
              <p className="en-line self-end text-right" lang="en">{en ? 'CEBC Eurasia Network' : <>Connecting Opportunities<br />Building Tomorrow</>}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="on-dark bg-brand text-white">
        <div className="grid lg:grid-cols-[1fr_44%]">
          <div className="px-[max(clamp(20px,4vw,56px),calc((100vw-1360px)/2+56px))] py-14 md:py-20 lg:pr-10">
            <Bi
              as="h3"
              className="text-[clamp(26px,2.9vw,42px)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance"
              cn="准备拓展中亚及欧亚市场？"
              en="Ready to expand into Central Asia & Eurasia?"
              enClassName="en-line mt-2"
            />
            <p className="lead mt-5 max-w-[34em] text-white/90">
              {en ? 'Start your Eurasia journey with the CEBC team.' : '与CEBC团队建立联系，开启您的中亚及欧亚市场拓展之旅。'}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#application" className="btn btn-gold">{en ? 'Submit Request' : '提交项目需求'}</a>
              <a href="#benefits" className="btn btn-line">{en ? 'Explore Services' : '了解更多服务'}</a>
            </div>
          </div>
          <img src="/images/1-4.webp" alt="" loading="lazy" decoding="async" className="ml-5 h-[240px] w-[calc(100%-20px)] rounded-l-[var(--hook)] object-cover sm:h-[320px] lg:ml-0 lg:h-full lg:w-full" />
        </div>
      </div>
    </section>
  );
};

export default ChineseCompanies;
