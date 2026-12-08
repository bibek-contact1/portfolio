import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { VentureCard, RoleList } from '@/components/ExperienceSection';
import { ventures } from '@/utils/data';

const projectsSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Bibek Sunar Experience',
  url: 'https://bibeksunar.com.np/projects',
  description: 'Ventures founded by Bibek Sunar and his experience across banking, marketing, and field research.'
};

export default function ProjectsPage() {
  return (
    <>
      <SeoHead
        title='Experience | Bibek Sunar'
        description='Ventures founded by Bibek Sunar, including N.G.C. Gaming And Technology and Himurja Skincare, plus his experience across banking operations, marketing, and field research.'
        path='/projects'
        keywords={['Bibek Sunar experience', 'banking internship Nepal', 'marketing assistant Nepal', 'field research Nepal']}
        schema={projectsSchema}
      />
      <Navbar />
      <main className='container-site py-14 sm:py-20'>
        <p className='section-kicker'>Experience</p>
        <h1 className='mt-4 font-heading text-5xl leading-[1.05] text-ink sm:text-6xl'>Experience</h1>
        <p className='mt-5 max-w-2xl text-lg leading-relaxed text-ink/75'>
          The ventures I have founded, plus my internships, professional roles, and field work.
        </p>

        <h2 className='mt-14 text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Ventures</h2>
        <div className='mt-5 grid gap-5 md:grid-cols-3'>
          {ventures.map((venture) => (
            <VentureCard key={venture.name} venture={venture} />
          ))}
        </div>

        <h2 className='mt-16 text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Professional experience</h2>
        <div className='mt-5'>
          <RoleList />
        </div>
      </main>
      <Footer />
    </>
  );
}
