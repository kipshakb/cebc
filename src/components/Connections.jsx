import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Connections = () => {
  const { language } = useLanguage();

  const connections = [
    {
      title: "高层会晤",
      titleEn: "Government & Business Meetings",
      desc: "对接政府机构、行业协会、重要企业，促进务实合作。",
      descEn: "Engage with government bodies, industry associations and leading companies to advance practical cooperation.",
      image: "/images/3-1.webp"
    },
    {
      title: "商务代表团",
      titleEn: "Business Delegations",
      desc: "组织企业考察、商务访问和定制化对接活动。",
      descEn: "Organize tailored business delegations, company visits and matchmaking programs.",
      image: "/images/3-2.webp"
    },
    {
      title: "行业论坛与展会",
      titleEn: "Industry Events & Exhibitions",
      desc: "汇聚行业领袖、专家学者和企业，分享趋势，创造合作机遇。",
      descEn: "Bring together industry leaders, experts and companies to share insights and create new opportunities.",
      image: "/images/3-3.webp"
    },
    {
      title: "企业与项目访问",
      titleEn: "Company & Project Visits",
      desc: "深入企业与项目现场，了解实际需求，推动解决方案落地。",
      descEn: "Visit companies and project sites to understand real needs and facilitate solutions.",
      image: "/images/3-4.webp"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white font-sans" id="connections">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16">
          <div className="flex items-start mb-6 lg:mb-0">
            <div className="mr-6 hidden md:block mt-3">
              <span className="text-[16px] md:text-[20px] font-bold text-gray-400">04</span>
            </div>
            <div>
              <div className="h-[2px] w-[30px] bg-[#F1A424] mb-4"></div>
              <h2 className="text-[36px] md:text-[64px] font-bold text-[#0A1B3F] mb-2 tracking-tight leading-tight">
                {language === 'en' ? 'Real Connections Create Real Opportunities' : '真实的连接 带来更多机会'}
              </h2>
              {language === 'cn' && <p className="text-[16px] md:text-[24px] text-gray-500 font-medium tracking-wide">Real Connections Create Real Opportunities</p>}
            </div>
          </div>
          
          <div className="lg:text-right border-l-[3px] border-[#F1A424] pl-5 lg:border-l-0 lg:border-r-[3px] lg:pl-0 lg:pr-5">
            <p className="text-[18px] md:text-[22px] font-medium text-[#0A1B3F]">
              {language === 'en' ? 'Turning connections into real outcomes.' : '通过务实的合作，推动更多项目落地。'}
            </p>
            {language === 'cn' && (
              <p className="text-[14px] md:text-[16px] text-gray-500 mt-2">
                Turning connections into real outcomes.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {connections.map((item, index) => (
            <div key={index} className="flex flex-col group cursor-pointer">
              <div className="h-[180px] md:h-[220px] overflow-hidden mb-4 md:mb-6">
                <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              
              <h3 className="text-[16px] md:text-[24px] font-bold text-[#0A1B3F] mb-2">{language === 'en' ? item.titleEn : item.title}</h3>
              {language === 'cn' && <h4 className="text-[14px] md:text-[16px] text-gray-500 mb-4">{item.titleEn}</h4>}
              {language === 'en' && <div className="mb-4"></div>}
              
              <p className="text-[14px] md:text-[18px] text-gray-700 leading-[1.7]">
                {language === 'en' ? item.descEn : item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Connections;
