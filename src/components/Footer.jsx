import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LINKS = [
  { href: '#hero', cn: '首页', en: 'Home' },
  { href: '#philosophy', cn: '关于我们', en: 'About Us' },
  { href: '#pricing', cn: '会员服务', en: 'Membership' },
  { href: '#eurasian-cooperation', cn: '欧亚合作', en: 'Eurasian Cooperation' },
  { href: '#application', cn: '申请加入', en: 'Apply Now' },
];

const CITIES = [
  { cn: '北京', en: 'Beijing' },
  { cn: '深圳', en: 'Shenzhen' },
  { cn: '阿斯塔纳', en: 'Astana' },
  { cn: '塔什干', en: 'Tashkent' },
];

const Footer = () => {
  const { language } = useLanguage();
  const en = language === 'en';

  // В китайской версии рядом с китайским названием стоит английское
  const pair = (item) => (en ? item.en : <>{item.cn} <span lang="en" className="text-white/75">{item.en}</span></>);

  return (
    <footer className="on-dark bg-brand text-white">
      <div className="wrap pb-8 pt-16 md:pt-24">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-[6fr_3fr_3fr]">
          <div className="max-w-[30em] md:col-span-2 lg:col-span-1">
            <a href="#hero" className="inline-block overflow-hidden rounded-l-[28px] bg-white px-4 py-2">
              <img src="/logo.png" alt="CEBC Logo" width="190" height="74" className="h-[74px] w-[190px] object-cover object-[0_53%]" />
            </a>
            {!en && <p className="lead mt-7">连接人脉，赋能商业，建立持久关系，并在中国与欧亚大陆创造全新机遇。</p>}
            <p className={en ? 'lead mt-7' : 'en-line mt-3'} lang="en">We connect people, empower businesses, build lasting relationships and create new opportunities across China and Eurasia.</p>
          </div>

          <div>
            <h2 className="text-[20px] font-semibold">{pair({ cn: '快速链接', en: 'Quick Links' })}</h2>
            <ul className="mt-4">
              {LINKS.map((link) => (
                <li key={link.href}><a href={link.href} className="inline-block py-1.5 underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-current">{pair(link)}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[20px] font-semibold">{pair({ cn: '联系我们', en: 'Contact Us' })}</h2>
            <p className="mt-4"><a href="mailto:info@cebc.org" className="inline-block py-1.5 font-semibold text-gold-soft underline decoration-current/40 underline-offset-4 hover:decoration-current">info@cebc.org</a></p>
            <ul className="mt-2">
              {CITIES.map((city) => <li key={city.en} className="py-1">{pair(city)}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-16 text-[15px] text-white/75" lang="en">© {new Date().getFullYear()} CEBC. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
