import Image from 'next/image';
import Link from 'next/link';
import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsappButton from '@/components/WhatsappButton';
import { achievements, projects } from '@/utils/data';
import {
  DEMO_DAY_VIDEO_URL,
  HIMURJA_FAQS,
  HIMURJA_TEAM,
  himurjaPageSchemas
} from '@/utils/himurja-seo';
import {
  HIMURJA_IMAGE_ALT,
  HIMURJA_IMAGE_PATH,
  HIMURJA_KEYWORDS,
  HIMURJA_PAGE_PATH
} from '@/utils/seo';

const project = projects[0];
const achievement = achievements[0];

const proofPoints = [
  {
    title: 'Transparent skincare',
    body: 'Himurja is built to help customers see the ingredients, raw material origin, test reports, COA, COO, MSDS, TDS, and other product-level documents behind the formula.'
  },
  {
    title: 'Beauty and cosmetic brand',
    body: 'The brand direction connects skincare, beauty, and cosmetics with clear information, thoughtful formulation, and a customer-first product experience.'
  },
  {
    title: 'Botanical ingredients',
    body: 'The formulation direction focuses on botanical ingredients only, with attention on supporting skin recovery and repair.'
  },
  {
    title: 'Low-batch freshness',
    body: 'Himurja plans low-batch production so customers can use fresher skincare and see stronger batch-level traceability.'
  }
];

export default function HimurjaSkincarePage() {
  return (
    <>
      <SeoHead
        title='Himurja Skincare | Transparent Beauty & Cosmetic Brand'
        description='Himurja Skincare is a beauty and cosmetic brand by Bibek Sunar focused on transparent skincare, traceable product information, natural botanical ingredients, low-batch cosmetics, and Himurja Overnight Recovery Elixir.'
        path={HIMURJA_PAGE_PATH}
        keywords={HIMURJA_KEYWORDS}
        image={HIMURJA_IMAGE_PATH}
        imageAlt={HIMURJA_IMAGE_ALT}
        imageWidth={1200}
        imageHeight={800}
        schema={himurjaPageSchemas}
      />
      <Navbar />
      <main>
        <section className='mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-12 sm:px-6 sm:pt-16 md:pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:items-center'>
          <div>
            <p className='section-kicker'>Himurja Skincare</p>
            <h1 className='font-heading text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl'>
              Transparent beauty and cosmetic brand for traceable skincare.
            </h1>
            <p className='mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg'>
              Himurja Skincare is the beauty and cosmetic brand I am building with a focus on transparent skincare, traceable product information, natural botanical ingredients, low-batch freshness, and formulas that support skin recovery and repair.
            </p>
            <div className='mt-6 flex flex-col gap-3 sm:flex-row'>
              <Link
                href='/#projects-achievements'
                className='inline-flex items-center justify-center rounded-full bg-[#0f766e] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#0f766e]/20 transition hover:bg-[#115e59]'
              >
                View Portfolio Section
              </Link>
              <a
                href={DEMO_DAY_VIDEO_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center rounded-full border border-[#0f766e] px-6 py-3 text-sm font-bold text-[#0f766e] transition hover:bg-[#0f766e] hover:text-white dark:border-brand-300 dark:text-brand-200'
              >
                Watch Demo Day Video
              </a>
            </div>
          </div>

          <figure className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900'>
            <div className='relative aspect-[4/3] min-h-[320px] overflow-hidden'>
              <Image
                src={HIMURJA_IMAGE_PATH}
                alt={HIMURJA_IMAGE_ALT}
                fill
                sizes='(min-width: 1024px) 48vw, 100vw'
                className='object-cover object-center'
                priority
              />
            </div>
            <figcaption className='px-5 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200'>
              Himurja Skincare winning Demo Day 7.0 at Boston International College.
            </figcaption>
          </figure>
        </section>

        <section className='border-y border-slate-200 bg-white/80 px-4 py-12 dark:border-slate-800 dark:bg-slate-950/50 sm:px-6'>
          <div className='mx-auto max-w-6xl'>
            <p className='section-kicker'>Brand direction</p>
            <h2 className='section-title'>Himurja as beauty, skincare, and cosmetics</h2>
            <p className='section-subtitle max-w-3xl'>
              The brand is being shaped for customers who want natural skincare and cosmetic products with clearer proof, fresher batches, and more trust in what they apply to their skin.
            </p>
            <div className='mt-8 grid gap-4 md:grid-cols-2'>
              {proofPoints.map((item) => (
                <article key={item.title} className='rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70'>
                  <h3 className='text-lg font-bold text-slate-950 dark:text-white'>{item.title}</h3>
                  <p className='mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300'>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className='mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.92fr_1.08fr]'>
          <div>
            <p className='section-kicker'>First product</p>
            <h2 className='section-title'>Himurja Overnight Recovery Elixir</h2>
            <p className='mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200'>
              The first product in development is Himurja Overnight Recovery Elixir, a botanical beauty and skincare product focused on supporting overnight recovery and repair. The goal is to combine natural skincare formulation with transparent cosmetic documentation customers can understand.
            </p>
          </div>

          <div className='rounded-3xl border border-[#cce5dc] bg-[#effaf5] p-6 dark:border-brand-900/70 dark:bg-brand-900/20'>
            <p className='eyebrow mb-3'>Current venture</p>
            <h3 className='text-xl font-bold text-slate-950 dark:text-white'>{project.title}</h3>
            <p className='mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200'>{project.summary}</p>
            <ul className='mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300'>
              {project.bullets.map((bullet) => (
                <li key={bullet} className='flex gap-2'>
                  <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500/80' />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className='bg-slate-950 px-4 py-14 text-white sm:px-6'>
          <div className='mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]'>
            <div>
              <p className='text-xs font-bold uppercase tracking-[0.24em] text-[#f5c766]'>Achievement</p>
              <h2 className='mt-3 font-heading text-3xl font-black sm:text-4xl'>{achievement.title}</h2>
              <p className='mt-4 text-sm leading-relaxed text-white/75 sm:text-base'>{achievement.summary}</p>
            </div>
            <div className='grid gap-4 sm:grid-cols-3'>
              {HIMURJA_TEAM.map((member) => (
                <article key={member.name} className='rounded-2xl border border-white/10 bg-white/5 p-5'>
                  <p className='font-bold text-white'>{member.name}</p>
                  <p className='mt-2 text-xs font-semibold uppercase tracking-wide text-[#f5c766]'>{member.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className='mx-auto max-w-6xl px-4 py-14 sm:px-6'>
          <p className='section-kicker'>Himurja questions</p>
          <h2 className='section-title'>Transparent skincare FAQ</h2>
          <div className='mt-8 grid gap-4 md:grid-cols-2'>
            {HIMURJA_FAQS.map((item) => (
              <article key={item.question} className='rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900'>
                <h3 className='text-base font-bold text-slate-950 dark:text-white'>{item.question}</h3>
                <p className='mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300'>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}
