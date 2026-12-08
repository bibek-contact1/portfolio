import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ArrowRight, ArrowUpRight, Check, Plus } from '@/components/Icons';
import { achievements, projects } from '@/utils/data';
import { DEMO_DAY_VIDEO_URL, HIMURJA_FAQS, HIMURJA_TEAM } from '@/utils/himurja-seo';

const gallery = [
  {
    src: '/demo-day/bibek-winner-trophy.jpeg',
    alt: 'Bibek Sunar holding the Demo Day 7.0 winner trophy for Himurja Skincare',
    label: 'Winner moment'
  },
  {
    src: '/demo-day/himurja-winner-cheque.jpeg',
    alt: 'Himurja Skincare winner cheque and trophy at Demo Day 7.0',
    label: 'Himurja recognized'
  },
  {
    src: '/demo-day/stage-recognition.jpeg',
    alt: 'Himurja Skincare receiving Demo Day 7.0 recognition on stage',
    label: 'Stage recognition'
  },
  {
    src: '/demo-day/demo-day-group-photo.jpeg',
    alt: 'Participants and winners group photo from Demo Day 7.0 at Boston International College',
    label: 'Program community'
  }
];

const currentProject = projects[0];
const demoDayAchievement = achievements[0];

export default function ProjectsAchievementsSection() {
  return (
    <section id='projects-achievements' className='border-t border-line py-20 sm:py-28'>
      <div className='container-site'>
        <SectionHeading
          eyebrow='Featured venture'
          title='Himurja Skincare & Demo Day 7.0'
          subtitle='My current beauty and cosmetic brand and its first major achievement, kept together so the Himurja story is easy to follow.'
        />

        <div className='mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14'>
          <Reveal className='lg:col-span-6'>
            <figure className='relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-2 lg:sticky lg:top-24'>
              <Image
                src='/demo-day/winner-trophy-with-bibek.jpeg'
                alt='Bibek Sunar celebrating Himurja Skincare winning Demo Day 7.0 at Boston International College'
                fill
                sizes='(min-width: 1024px) 45vw, 100vw'
                className='object-cover object-center'
              />
              <figcaption className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-20 text-white'>
                <p className='text-xs font-semibold uppercase tracking-[0.2em] text-white/70'>Winner · Demo Day 7.0 · 2026</p>
                <p className='mt-1 font-heading text-3xl'>Himurja Skincare</p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className='lg:col-span-6'>
            <p className='eyebrow'>Current project</p>
            <h3 className='mt-3 font-heading text-3xl leading-tight text-ink sm:text-4xl'>{currentProject.title}</h3>
            <p className='mt-4 leading-relaxed text-ink/80'>{currentProject.summary}</p>
            <p className='mt-3 leading-relaxed text-ink/70'>
              Himurja is being developed for people looking for transparent skincare, traceable skincare, natural skincare, and
              cosmetic products that clearly explain their ingredients, batch details, and supporting product documents.
            </p>

            <ul className='mt-6 space-y-3 text-sm leading-relaxed text-ink/80'>
              {currentProject.bullets.map((bullet) => (
                <li key={bullet} className='flex gap-3'>
                  <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent'>
                    <Check className='h-3 w-3' />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <dl className='mt-8 grid grid-cols-3 gap-4 border-y border-line py-5'>
              {HIMURJA_TEAM.map((member) => (
                <div key={member.name} className='flex flex-col-reverse gap-0.5'>
                  <dt className='text-xs text-muted'>{member.role}</dt>
                  <dd className='text-sm font-semibold text-ink'>{member.name}</dd>
                </div>
              ))}
            </dl>

            <div className='mt-8 rounded-2xl border border-line bg-surface p-6'>
              <p className='eyebrow'>Achievement</p>
              <h4 className='mt-2 text-lg font-semibold text-ink'>{demoDayAchievement.title}</h4>
              <p className='mt-2 text-sm leading-relaxed text-ink/75'>
                Demo Day 7.0 at Boston International College brought startup ideas into a competitive pitch environment where
                teams shared their business models, market thinking, and execution plans. Himurja Skincare stood out as a
                promising venture and earned the winner title for the program.
              </p>
            </div>

            <div className='mt-8 flex flex-wrap gap-3'>
              <Link href='/himurja-skincare' className='btn-primary'>
                Explore Himurja Skincare <ArrowRight />
              </Link>
              <a href={DEMO_DAY_VIDEO_URL} target='_blank' rel='noopener noreferrer' className='btn-secondary'>
                Watch Demo Day 7.0 video <ArrowUpRight />
              </a>
            </div>
          </Reveal>
        </div>

        <div className='mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4'>
          {gallery.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.05}>
              <figure>
                <div className='relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2'>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes='(min-width: 1024px) 25vw, 50vw'
                    className='object-cover transition duration-500 hover:scale-105'
                  />
                </div>
                <figcaption className='mt-2 text-sm text-muted'>{image.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className='mt-16 grid gap-8 lg:grid-cols-12 lg:gap-14'>
          <div className='lg:col-span-4'>
            <p className='eyebrow'>Questions</p>
            <h3 className='mt-3 font-heading text-3xl text-ink sm:text-4xl'>About Himurja</h3>
          </div>
          <div className='divide-y divide-line border-y border-line lg:col-span-8'>
            {HIMURJA_FAQS.map((item) => (
              <details key={item.question} className='group py-5'>
                <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden'>
                  {item.question}
                  <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-open:rotate-45'>
                    <Plus className='h-3.5 w-3.5' />
                  </span>
                </summary>
                <p className='mt-3 max-w-2xl text-sm leading-relaxed text-ink/75'>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
