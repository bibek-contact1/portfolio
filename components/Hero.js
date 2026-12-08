import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowRight } from '@/components/Icons';

const stats = [
  { value: '3', label: 'Ventures founded' },
  { value: '2022', label: 'Building since' },
  { value: 'Winner', label: 'Demo Day 7.0' }
];

export default function Hero() {
  return (
    <section id='home'>
      <div className='container-site grid items-center gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-16'>
        <Reveal className='lg:col-span-7'>
          <p className='inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted'>
            <span className='h-2 w-2 rounded-full bg-emerald-500' />
            Based in London, UK · MSc at the University of East London
          </p>

          <h1 className='mt-7 font-heading text-6xl leading-[0.95] text-ink sm:text-7xl lg:text-[5.5rem]'>Bibek Sunar</h1>
          <p className='mt-4 font-heading text-2xl italic text-muted sm:text-3xl'>Marketing professional &amp; founder</p>

          <p className='mt-7 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg'>
            I am a marketing graduate from Nepal, currently studying for an MSc in International Business Management at the
            University of East London, UK. I am the co-founder of N.G.C. Gaming And Technology and the founder of Himurja
            Skincare, and I build businesses that solve real problems and create lasting value.
          </p>

          <div className='mt-9 flex flex-wrap gap-3'>
            <Link href='/#contact' className='btn-primary'>
              Get in touch <ArrowRight />
            </Link>
            <Link href='/#experience' className='btn-secondary'>
              View experience
            </Link>
          </div>

          <dl className='mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6'>
            {stats.map((stat) => (
              <div key={stat.label} className='flex flex-col-reverse gap-1'>
                <dt className='text-xs text-muted sm:text-sm'>{stat.label}</dt>
                <dd className='font-heading text-3xl text-ink sm:text-4xl'>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className='mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none'>
          <div className='relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface-2'>
            <Image
              src='/bibek-sunar-speaking.jpeg'
              alt='Bibek Sunar presenting on wellness business opportunities'
              fill
              priority
              sizes='(min-width: 1024px) 40vw, 90vw'
              className='object-cover object-[57%_50%]'
            />
            <div className='absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-black/55 p-4 text-white backdrop-blur-md'>
              <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60'>Currently</p>
              <ul className='mt-2 space-y-1 text-sm'>
                <li>Founder, Himurja Skincare</li>
                <li>Co-Founder, N.G.C. Gaming And Technology</li>
                <li>MSc student, University of East London</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
