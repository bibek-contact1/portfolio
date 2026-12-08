import Reveal from '@/components/Reveal';

export default function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <Reveal className={className}>
      <p className='section-kicker'>{eyebrow}</p>
      <h2 className='section-title'>{title}</h2>
      {subtitle && <p className='section-subtitle'>{subtitle}</p>}
    </Reveal>
  );
}
