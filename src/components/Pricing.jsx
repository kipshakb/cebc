import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Bi } from './ui';

const REASONS = [
  { cn: '拓展合作网络', en: 'Expand network', noteEn: 'Expand your business network' },
  { cn: '获取市场机会', en: 'Access opportunities', noteEn: 'Access market opportunities' },
  { cn: '参与高端活动', en: 'Exclusive events', noteEn: 'Join exclusive events and delegations' },
  { cn: '获得专业支持', en: 'Tailored support', noteEn: 'Receive tailored support' },
];

const INCLUDED = [
  { cn: '完整的企业会员权益', en: 'Full Corporate Member benefits' },
  { cn: '公司及产品展示', en: 'Company profile and product showcase' },
  { cn: '参与商务活动与项目对接', en: 'Access to business activities and matchmaking' },
  { cn: '获取市场信息与合作机会', en: 'Market insights and opportunities' },
  { cn: '享受会员专属服务优惠', en: 'Preferential rates for CEBC services' },
];

const Pricing = () => {
  const { language } = useLanguage();
  const en = language === 'en';

  return (
    <section id="pricing" className="section relative overflow-hidden bg-brand-deep">
      <div className="price-photo">
        <img src="/images/image.webp" alt="" loading="lazy" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002c62]/90 via-[#002c62]/75 to-[#002c62]/70 lg:bg-gradient-to-r lg:from-[#002c62]/90 lg:via-[#002c62]/65 lg:to-[#002c62]/10" />
      </div>

      <div className="wrap relative grid items-center gap-x-16 gap-y-12 lg:grid-cols-[7fr_5fr]">
        <div className="on-dark text-white">
          <p className="mb-3 font-medium text-gold-soft" lang="en">CEBC Corporate Membership</p>
          <h2 className="h2">{en ? 'Become a CEBC Corporate Member' : '成为CEBC企业会员'}</h2>
          <div className="mt-6 max-w-[36em]">
            <Bi
              as="p"
              className="lead"
              cn="加入连接中国与欧亚的商业网络，在更广阔的市场中发现合作机会。"
              en="Join a trusted business network connecting China and Eurasia and unlock new opportunities."
              enClassName="en-line mt-2"
            />
          </div>

          <ul className="mt-10 grid max-w-[620px] gap-x-10 gap-y-6 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <li key={reason.en}>
                <span className="block text-[19px] font-semibold leading-snug">{en ? reason.en : reason.cn}</span>
                {!en && <span className="en-line block" lang="en">{reason.noteEn}</span>}
              </li>
            ))}
          </ul>

          <p className="mt-12 text-[19px] font-semibold">{en ? 'Connect China & Eurasia, build a wider tomorrow' : '连接中国与欧亚，共创更广阔的未来'}</p>
          {!en && <p className="en-line" lang="en">A wider tomorrow together</p>}
        </div>

        <div className="rounded-l-[var(--hook)] bg-white p-[clamp(28px,3.4vw,52px)]">
          <Bi as="h3" className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-tight" cn="企业会员" en="Corporate Membership" enClassName="en-line mt-1" />

          <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-brand">
            <span className="text-[24px] font-semibold">RMB</span>
            <span className="text-[clamp(56px,6vw,88px)] font-semibold leading-none tracking-[-0.04em]">9,800</span>
            <span className="text-[18px] font-medium text-ink">{en ? '/ yr' : '/ 年'}</span>
          </p>
          {!en && <p className="en-line mt-2" lang="en">RMB 9,800 / 12 months</p>}

          <ul className="mt-8 flex flex-col gap-4">
            {INCLUDED.map((item) => (
              <li key={item.en} className="flex items-start gap-3">
                <svg className="mt-[5px] size-[18px] shrink-0 text-brand" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 9.5 4 4 8-9" /></svg>
                <span>
                  <span className="block font-medium leading-snug">{en ? item.en : item.cn}</span>
                  {!en && <span className="en-line block" lang="en">{item.en}</span>}
                </span>
              </li>
            ))}
          </ul>

          <a href="#application" className="btn btn-blue mt-9 w-full flex-col !gap-0">
            <span>{en ? 'Apply for Corporate Membership' : '申请成为企业会员'}</span>
            {!en && <span className="text-[14px] font-normal" lang="en">Apply for Corporate Membership</span>}
          </a>
          <p className="mt-5 text-center text-[16px]">
            <a href="#benefits" className="link">{en ? 'View Member Benefits' : '了解会员权益详情'}</a>
            {!en && <span className="en-line mt-1 block" lang="en">View Member Benefits</span>}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
