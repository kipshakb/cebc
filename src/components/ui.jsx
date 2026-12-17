import { useLanguage } from '../contexts/LanguageContext';

// В китайской версии под основной строкой идёт английская, в английской остаётся одна.
export const Bi = ({ cn, en, as: Tag = 'span', className = '', enAs: EnTag = 'p', enClassName = 'en-line' }) => {
  const { language } = useLanguage();
  if (language === 'en') return <Tag className={className}>{en}</Tag>;
  return (
    <>
      <Tag className={className}>{cn}</Tag>
      <EnTag className={enClassName} lang="en">{en}</EnTag>
    </>
  );
};

// Девиз из нескольких частей: части разделены пространством, а не точками
export const Words = ({ items, className = '', lang }) => (
  <p className={`flex flex-wrap gap-x-[1.4em] gap-y-1 ${className}`} lang={lang}>
    {items.map((item) => <span key={item}>{item}</span>)}
  </p>
);

export const Chevron = ({ direction = 'right', className = 'size-5' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={direction === 'left' ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'} />
  </svg>
);
