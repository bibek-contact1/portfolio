import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { experiences } from '@/utils/data';

const projectsSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Bibek Sunar Experience',
  url: 'https://bibeksunar.com.np/projects',
  description: 'Experience highlights for Bibek Sunar across banking, marketing, and field research.'
};

export default function ProjectsPage() {
  return (
    <>
      <SeoHead
        title='Experience | Bibek Sunar'
        description='Experience of Bibek Sunar across banking operations, marketing assistance, and field research.'
        path='/projects'
        keywords={['Bibek Sunar experience', 'banking internship Nepal', 'marketing assistant Nepal', 'field research Nepal']}
        schema={projectsSchema}
      />
      <Navbar />
      <main className='mx-auto max-w-5xl px-6 py-16 space-y-8'>
        <div>
          <p className='section-kicker'>Experience</p>
          <h1 className='font-heading text-4xl font-bold text-slate-900 dark:text-white'>Experience</h1>
          <p className='mt-3 text-lg leading-relaxed text-slate-700 dark:text-slate-200'>
            A concise view of the ventures I have founded, plus my internships, professional roles, and field work. Click a card to see more details.
          </p>
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          {experiences.map((item) => (
            <details key={item.title} className='glass-card group'>
              <summary className='flex cursor-pointer list-none items-start justify-between gap-3 text-left'>
                <div>
                  <p className='text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400'>{item.type}</p>
                  <h2 className='mt-1 text-lg font-semibold text-slate-900 dark:text-white'>{item.title}</h2>
                  <p className='mt-2 text-sm text-slate-600 dark:text-slate-300'>{item.summary}</p>
                </div>
                {item.bullets && <span className='mt-1 text-brand-600 transition group-open:rotate-90 dark:text-brand-400'>▶</span>}
              </summary>
              {item.bullets && (
                <ul className='mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300'>
                  {item.bullets.map((b, idx) => (
                    <li key={idx} className='flex gap-2'>
                      <span className='mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500/80' />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </details>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
