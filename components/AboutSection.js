import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ArrowRight } from '@/components/Icons';
import { education, interests, milestones, profile, ventures } from '@/utils/data';

const activeVentures = ventures.filter((venture) => venture.status === 'Active');

export function AtAGlance({ showProfileLink = true }) {
  const rows = [
    { label: 'Based in', value: profile.location },
    { label: 'From', value: profile.hometown },
    { label: 'Studying', value: 'MSc International Business Management, University of East London' },
    {
      label: 'Current roles',
      value: (
        <ul className='space-y-1'>
          {activeVentures.map((venture) => (
            <li key={venture.name}>
              {venture.role}, {venture.name}
            </li>
          ))}
        </ul>
      )
    },
    { label: 'Recognition', value: 'Winner, Demo Day 7.0 (2026)' },
    {
      label: 'Email',
      value: (
        <a href={`mailto:${profile.email}`} className='break-all underline-offset-4 hover:text-accent hover:underline'>
          {profile.email}
        </a>
      )
    },
    {
      label: 'Phone',
      value: (
        <ul className='space-y-1'>
          {profile.phones.map((phone) => (
            <li key={phone.tel}>
              <a href={`tel:${phone.tel}`} className='underline-offset-4 hover:text-accent hover:underline'>
                {phone.display}
              </a>{' '}
              <span className='text-muted'>({phone.label})</span>
            </li>
          ))}
        </ul>
      )
    }
  ];

  return (
    <div className='rounded-3xl border border-line bg-surface p-6 sm:p-8'>
      <p className='eyebrow'>At a glance</p>
      <dl className='mt-4 divide-y divide-line'>
        {rows.map((row) => (
          <div key={row.label} className='grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-sm sm:grid-cols-[7.5rem_1fr]'>
            <dt className='text-muted'>{row.label}</dt>
            <dd className='text-ink'>{row.value}</dd>
          </div>
        ))}
      </dl>
      {showProfileLink && (
        <Link href='/about-bibek-sunar' className='link-arrow mt-5'>
          Read full profile <ArrowRight />
        </Link>
      )}
    </div>
  );
}

export function EducationList() {
  return (
    <ol className='mt-6 space-y-7 border-l border-line pl-6'>
      {education.map((item) => (
        <li key={item.degree} className='relative'>
          <span
            className={[
              'absolute -left-[30.5px] top-1 h-3 w-3 rounded-full border-2',
              item.current ? 'border-accent bg-accent' : 'border-line bg-surface'
            ].join(' ')}
          />
          <p className={['text-xs font-semibold uppercase tracking-wider', item.current ? 'text-accent' : 'text-muted'].join(' ')}>
            {item.period}
          </p>
          <p className='mt-1 font-semibold text-ink'>{item.degree}</p>
          <p className='text-sm text-muted'>
            {item.school} · {item.place}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function MilestoneList() {
  return (
    <ol className='mt-4 divide-y divide-line'>
      {milestones.map((milestone) => (
        <li key={milestone.year} className='grid grid-cols-[4.5rem_1fr] gap-4 py-4'>
          <span className={['font-heading text-2xl leading-none', milestone.year === 'Now' ? 'text-accent' : 'text-ink'].join(' ')}>
            {milestone.year}
          </span>
          <ul className='space-y-1.5 text-sm leading-relaxed text-ink/80'>
            {milestone.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export default function AboutSection() {
  return (
    <section id='about' className='border-t border-line py-20 sm:py-28'>
      <div className='container-site'>
        <SectionHeading eyebrow='About' title='A marketer from Nepal, building ventures from London.' />

        <div className='mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16'>
          <Reveal className='lg:col-span-7'>
            <div className='space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg'>
              <p className='font-heading text-2xl leading-snug text-ink sm:text-[1.75rem]'>
                I&apos;m Bibek Sunar, a marketing professional and entrepreneur from Bharatpur, Nepal, now based in London.
              </p>
              <p>
                I&apos;m currently studying for an MSc in International Business Management at the University of East London,
                building on a Bachelor of Business Administration in Marketing from Balkumari Campus (2024).
              </p>
              <p>
                I started building businesses early. In August 2022 I co-founded N.G.C. Gaming And Technology, which I still
                help lead today. In 2023 I founded Giftsathi and ran it until 2024. In 2026 I founded Himurja Skincare, a
                transparent and traceable skincare brand that won Demo Day 7.0 at Boston International College.
              </p>
              <p>
                Alongside my ventures, I have worked in customer support and operations at Prime Commercial Bank, as a marketing
                assistant at Prasiddhi Trading, and as a field interviewer on ISER-N research projects across Nepal. I&apos;m
                focused on practical growth strategies, relationship-driven sales, and building brands that people trust.
              </p>
            </div>

            <div className='mt-10'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Interests</p>
              <ul className='mt-3 flex flex-wrap gap-2'>
                {interests.map((interest) => (
                  <li key={interest} className='subtle-pill'>
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className='lg:col-span-5'>
            <AtAGlance />
          </Reveal>
        </div>

        <div className='mt-16 grid gap-6 lg:grid-cols-2 lg:items-start'>
          <Reveal className='section-frame'>
            <h3 className='font-heading text-3xl text-ink'>Education</h3>
            <EducationList />
          </Reveal>
          <Reveal delay={0.08} className='section-frame'>
            <h3 className='font-heading text-3xl text-ink'>Milestones</h3>
            <MilestoneList />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
