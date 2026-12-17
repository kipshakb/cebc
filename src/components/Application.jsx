import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useMarkets } from '../contexts/MarketsContext';
import { MARKETS } from '../data/markets';
import { Bi, Words } from './ui';

const TEXT_FIELDS = [
  { name: 'companyName', type: 'text', required: true, max: 200, auto: 'organization', cn: '公司名称', en: 'Company Name', hintCn: '请输入公司名称', hintEn: 'Enter company name' },
  { name: 'contactPerson', type: 'text', required: true, max: 100, auto: 'name', cn: '联系人', en: 'Contact Person', hintCn: '请输入姓名', hintEn: 'Enter name' },
  { name: 'position', type: 'text', required: true, max: 100, auto: 'organization-title', cn: '职位', en: 'Position', hintCn: '请输入职位', hintEn: 'Enter position' },
  { name: 'email', type: 'email', required: true, max: 254, auto: 'email', cn: '邮箱', en: 'Email', hintCn: '请输入邮箱', hintEn: 'Enter email' },
  { name: 'mobile', type: 'tel', required: true, max: 40, auto: 'tel', cn: '手机', en: 'Mobile', hintCn: '请输入手机号码', hintEn: 'Enter mobile number' },
  { name: 'website', type: 'text', max: 300, auto: 'url', cn: '公司网站', en: 'Company Website', hintCn: '请输入公司网站', hintEn: 'Enter company website' },
];

const INDUSTRIES = [
  { value: 'manufacturing', cn: '制造与工业', en: 'Manufacturing & Industrial' },
  { value: 'energy', cn: '能源与矿业', en: 'Energy & Mining' },
  { value: 'tech', cn: '科技与互联网', en: 'Technology & Internet' },
  { value: 'finance', cn: '金融服务', en: 'Financial Services' },
  { value: 'logistics', cn: '物流与交通', en: 'Logistics & Transportation' },
  { value: 'other', cn: '其他', en: 'Other' },
];

const Application = () => {
  const { language } = useLanguage();
  const en = language === 'en';
  const { markets, toggleMarket } = useMarkets();
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    position: '',
    email: '',
    mobile: '',
    website: '',
    industry: '',
    needs: '',
    refCode: '' // поле-ловушка для ботов, людям не видно
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null); // null | 'invalid' | 'failed'
  const isSendingRef = useRef(false);
  const successRef = useRef(null);

  // Блок с благодарностью короче формы: без прокрутки он остался бы за пределами экрана
  useEffect(() => {
    if (isSubmitted) successRef.current?.scrollIntoView({ block: 'center' });
  }, [isSubmitted]);

  const errorText = {
    invalid: en
      ? 'Please check that all fields are filled in correctly.'
      : '请检查各项信息是否填写正确。',
    failed: en
      ? 'We could not submit your application. Please try again or email us at info@cebc.org.'
      : '申请提交失败，请重试，或发送邮件至 info@cebc.org 与我们联系。'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSendingRef.current) return;

    isSendingRef.current = true;
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, markets })
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setError(response.status === 400 ? 'invalid' : 'failed');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('failed');
    } finally {
      isSendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="application" className="section on-dark bg-brand-deep text-white">
        <div ref={successRef} role="status" className="wrap">
          <svg className="size-16 text-gold" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="tick" pathLength="1" d="m12 34 14 14 28-32" />
          </svg>
          <h2 className="h2 mt-6 max-w-[20em]">{en ? 'Thank you for your application.' : '感谢您申请加入CEBC。我们的团队将审核您的申请并尽快与您联系。'}</h2>
          <p className="lead mt-5 max-w-[40em] text-white/90" lang="en">{en ? 'Our team will review your application and contact you regarding the next steps.' : 'Thank you for your interest in joining CEBC. Our team will review your application and contact you regarding the next steps.'}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="application" className="section bg-white">
      <div className="wrap grid items-start gap-x-20 gap-y-14 lg:grid-cols-[4fr_7fr]">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
          <h2 className="text-[clamp(30px,2.9vw,42px)] font-semibold leading-[1.18] tracking-[-0.02em]">
            {en ? <>Join CEBC<br />Unlock New Opportunities</> : <>加入CEBC<br />开启更广阔的合作机会</>}
          </h2>
          {!en && <p className="en-line mt-3" lang="en">Join CEBC<br />Unlock New Opportunities</p>}
          <div className="mt-6">
            <Bi
              as="p"
              className="lead"
              cn="填写简要信息，申请成为CEBC会员。我们的团队将与您联系，介绍会员权益与后续流程。"
              en="Fill in the form below. Our team will contact you to share membership benefits and the next steps."
              enClassName="en-line mt-2"
            />
          </div>
          <img src="/images/pricing_bg.webp" alt="" loading="lazy" decoding="async" className="hook-frame mt-10 aspect-[4/3] w-full object-cover" />
        </div>

        <div>
          <p className="mb-2 font-medium text-brand" lang="en">Membership Application</p>
          <Bi as="h3" className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-tight" cn="申请成为CEBC会员" en="Apply for CEBC Membership" enClassName="en-line mt-1" />
          {!en && <Words className="mt-4 font-medium" items={['连接', '赋能', '共建', '共创']} />}
          <Words className={`en-line ${en ? 'mt-3' : ''}`} lang="en" items={['Connect', 'Empower', 'Build', 'Create']} />

          <form onSubmit={handleSubmit} className="mt-9 flex flex-col gap-7">
            <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
              {TEXT_FIELDS.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="mb-2 block text-[16px] font-medium">
                    {en ? field.en : field.cn}{field.required && <span className="text-[#b34700]"> *</span>}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    maxLength={field.max}
                    autoComplete={field.auto}
                    placeholder={en ? field.hintEn : field.hintCn}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="field"
                  />
                </div>
              ))}
              <div className="md:col-span-2">
                <label htmlFor="industry" className="mb-2 block text-[16px] font-medium">{en ? 'Industry' : '所属行业'}</label>
                <select id="industry" name="industry" value={formData.industry} onChange={handleChange} className="field">
                  <option value="" disabled>{en ? 'Select Industry' : '请选择行业'}</option>
                  {INDUSTRIES.map((item) => <option key={item.value} value={item.value}>{en ? item.en : item.cn}</option>)}
                </select>
              </div>
            </div>

            <fieldset>
              <legend className="mb-3 text-[16px] font-medium">{en ? 'Markets of Interest' : '关注市场'}</legend>
              <div className="flex flex-wrap gap-2">
                {MARKETS.map((market) => {
                  const isOn = markets.includes(market.value);
                  const cnLabel = market.value === 'other' ? market.cn : `${market.cn} (${market.en})`;
                  return (
                    <label key={market.value} className={`chip ${isOn ? 'is-on' : ''}`}>
                      <input type="checkbox" name="markets" value={market.value} checked={isOn} onChange={() => toggleMarket(market.value)} className="sr-only" />
                      {en ? market.en : cnLabel}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <label htmlFor="needs" className="text-[16px] font-medium">{en ? 'What are you looking for in Eurasia?' : '您在欧亚地区的主要需求'}</label>
                <span className="text-[14px] tabular-nums text-slate">{formData.needs.length}/300</span>
              </div>
              <textarea
                id="needs"
                name="needs"
                maxLength={300}
                rows="4"
                value={formData.needs}
                placeholder={en ? 'Briefly describe your needs (e.g., finding partners, market research, projects, etc.)' : '请简单描述您的需求（如：寻找合作伙伴、了解市场、参与项目等）'}
                className="field resize-y"
                onChange={handleChange}
              />
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="refCode">Reference code</label>
              <input type="text" id="refCode" name="refCode" tabIndex={-1} autoComplete="off" value={formData.refCode} onChange={handleChange} />
            </div>

            <div>
              {error && (
                <p role="alert" className="mb-4 rounded-[6px] bg-red-50 px-4 py-3 text-[16px] text-red-800">
                  {errorText[error]}
                </p>
              )}
              <button type="submit" disabled={isSubmitting} className="btn btn-blue w-full flex-col !gap-0 disabled:cursor-progress disabled:opacity-70">
                {isSubmitting ? (
                  <span>{en ? 'Submitting…' : '提交中…'}</span>
                ) : (
                  <>
                    <span>{en ? 'Submit Application' : '提交申请'}</span>
                    {!en && <span className="text-[14px] font-normal" lang="en">Submit Application</span>}
                  </>
                )}
              </button>
              <div className="mt-5 text-[16px]">
                <Bi as="p" cn="我们将审核您的申请并尽快与您联系。" en="Our team will review your application and get back to you shortly." />
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Application;
