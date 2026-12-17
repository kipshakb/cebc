import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Bi, Words } from './ui';

const BENEFITS = [
  {
    id: "01",
    titleCn: "官方企业会员身份",
    titleEn: "Official Corporate Member Status",
    descCn: "获得CEBC企业会员资格及官方会员证书，确立在欧亚商业生态中的正式身份。",
    descEn: "Gain official CEBC corporate membership status and certificate in Eurasia.",
    image: "/images/2-1.webp",
  },
  {
    id: "02",
    titleCn: "企业与产品展示",
    titleEn: "Company & Product Visibility",
    descCn: "在CEBC官方平台与展会网络展示企业信息及最多6个产品或解决方案。",
    descEn: "Showcase company profile and up to 6 products or solutions across CEBC platforms.",
    image: "/images/2-2.webp",
  },
  {
    id: "03",
    titleCn: "CEBC商务网络",
    titleEn: "CEBC Business Network",
    descCn: "融入中国与欧亚的企业、机构与行业领军网络，共享跨境资源对接通道。",
    descEn: "Become part of a growing network of companies, institutions and industry leaders.",
    image: "/images/2-3.webp",
  },
  {
    id: "04",
    titleCn: "市场与商业动态",
    titleEn: "Market & Opportunity Updates",
    descCn: "定期获取精选中亚及欧亚市场动态、政策风向、招商项目与行业独家资讯。",
    descEn: "Receive curated market developments, policy updates, projects and business opportunities.",
    image: "/images/2-4.webp",
  },
  {
    id: "05",
    titleCn: "优先参与CEBC活动",
    titleEn: "Priority Invitations",
    descCn: "优先受邀参加商务对接会、政企闭门会议、国际论坛及重点展会VIP活动。",
    descEn: "Receive VIP priority invitations to B2B & B2G meetings, forums and exhibitions.",
    image: "/images/2-5.webp",
  },
  {
    id: "06",
    titleCn: "专业服务会员权益",
    titleEn: "Member Benefits for Services",
    descCn: "享受CEBC专业咨询与落地服务专属优惠（包含一次高管年度战略咨询）。",
    descEn: "Preferential member terms for CEBC advisory (includes one annual strategy consultation).",
    image: "/images/2-6.webp",
  }
];

const Benefits = () => {
  const { language } = useLanguage();
  const en = language === 'en';

  return (
    <section id="benefits" className="section bg-snow">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
          <div>
            <Bi as="h2" className="h2" cn="会员权益" en="Membership Benefits" enClassName="en-line mt-2" />
            <p className="lead mt-5">{en ? 'Membership: exclusive corporate privileges' : '会员体系：企业会员专属权益'}</p>
          </div>
          <div className="lg:self-end lg:justify-self-end">
            <Words className="h3 text-brand lg:flex-col" items={en ? ['More Connections', 'More Opportunities', 'Greater Value'] : ['更多连接', '更多机会', '更大价值']} />
            {!en && <Words className="en-line mt-2" lang="en" items={['More Connections', 'More Opportunities', 'Greater Value']} />}
          </div>
        </div>

        <ul className="mt-12 grid gap-x-12 gap-y-12 md:mt-16 lg:grid-cols-2 lg:gap-y-14">
          {BENEFITS.map((item) => (
            <li key={item.id} className="grid gap-x-7 gap-y-5 sm:grid-cols-[minmax(200px,44%)_1fr] sm:items-center">
              <img src={item.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-l-[48px] object-cover" />
              <div>
                <h3 className="h3">{en ? item.titleEn : item.titleCn}</h3>
                {!en && <p className="en-line mt-0.5" lang="en">{item.titleEn}</p>}
                <p className="mt-3 text-[16px]">{en ? item.descEn : item.descCn}</p>
                <a href="#pricing" className="link mt-3 inline-block text-[16px]" aria-label={`${en ? 'Learn more' : '了解更多'}: ${en ? item.titleEn : item.titleCn}`}>
                  {en ? 'Learn more' : '了解更多'}
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col gap-10 md:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <a href="#pricing" className="btn btn-blue self-start">{en ? 'View Membership Packages & Pricing' : '查看会员级别与入会方案'}</a>
          <div className="flex flex-col gap-1 lg:items-end">
            {!en && <Words className="text-[18px] font-semibold" items={['立足中国', '连接欧亚', '共创更广阔的未来']} />}
            <Words className="en-line" lang="en" items={['Rooted in China', 'Connecting Eurasia', 'Building a broader tomorrow']} />
            <p className="en-line" lang="en">Connecting across Eurasia</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
