import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ArrowRight } from '@/components/Icons';
import { experiences, ventures } from '@/utils/data';

export function VentureCard({ venture }) {
  const active = venture.status === 'Active';

  return (
    <article className='flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink/25'>
      <div className='flex items-start justify-between gap-3'>
        <span className='flex h-12 min-w-12 items-center justify-center rounded-xl bg-ink px-3 font-heading text-xl text-bg'>
          {venture.monogram}
        </span>
        <span
          className={[
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
            active ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-ink/5 text-muted'
          ].join(' ')}
        >
          <span className={['h-1.5 w-1.5 rounded-full', active ? 'bg-emerald-500' : 'bg-muted'].join(' ')} />
          {venture.status}
        </span>
      </div>
      <h3 className='mt-6 text-xl font-semibold text-ink'>{venture.name}</h3>
      <p className='mt-1 text-sm text-muted'>
        {venture.role} · {venture.period}
      </p>
      <p className='mt-4 text-sm leading-relaxed text-ink/75'>{venture.summary}</p>
      {venture.href && (
        <Link href={venture.href} className='link-arrow mt-auto pt-6'>
          Explore {venture.name} <ArrowRight />
        </Link>
      )}
    </article>
  );
}

export function RoleList() {
  return (
    <ol className='border-t border-line'>
      {experiences.map((item) => (
        <li key={item.role + item.org} className='grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8'>
          <div className='md:col-span-3'>
            <p className='text-sm font-semibold text-ink'>{item.period}</p>
            <p className='mt-1 text-sm text-muted'>{item.type}</p>
          </div>
          <div className='md:col-span-9'>
            <h3 className='text-xl font-semibold text-ink'>
              {item.role} <span className='font-normal text-muted'>· {item.org}</span>
            </h3>
            <p className='mt-2 leading-relaxed text-ink/75'>{item.summary}</p>
            {item.bullets && (
              <ul className='mt-4 grid gap-x-8 gap-y-2 text-sm leading-relaxed text-ink/75 sm:grid-cols-2'>
                {item.bullets.map((bullet) => (
                  <li key={bullet} className='flex gap-3'>
                    <span className='mt-2.5 h-px w-3 shrink-0 bg-accent' />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ExperienceSection() {
  return (
    <section id='experience' className='border-t border-line py-20 sm:py-28'>
      <div className='container-site'>
        <SectionHeading
          eyebrow='Experience'
          title='Ventures and roles'
          subtitle='The businesses I have founded, and the professional roles that shaped my marketing, sales, and operations foundation.'
        />

        <h3 className='mt-14 text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Ventures</h3>
        <div className='mt-5 grid gap-5 md:grid-cols-3'>
          {ventures.map((venture, index) => (
            <Reveal key={venture.name} delay={index * 0.06} className='h-full'>
              <VentureCard venture={venture} />
            </Reveal>
          ))}
        </div>

        <h3 className='mt-16 text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Professional experience</h3>
        <Reveal className='mt-5'>
          <RoleList />
        </Reveal>
      </div>
    </section>
  );
}
