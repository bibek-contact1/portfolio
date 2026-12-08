import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OfficialProfilesSection from '@/components/OfficialProfilesSection';
import Portrait from '@/components/Portrait';
import { AtAGlance, EducationList, MilestoneList } from '@/components/AboutSection';
import { PERSON_IMAGE_ALT, PERSON_IMAGE_PATH, SITE_URL } from '@/utils/seo';

const pagePath = '/about-bibek-sunar';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Bibek Sunar',
  url: SITE_URL + '/about-bibek-sunar',
  about: {
    '@type': 'Person',
    name: 'Bibek Sunar',
    jobTitle: 'Marketing Professional',
    knowsAbout: ['Marketing', 'Sales', 'Digital Marketing', 'Entrepreneurship', 'International Business Management'],
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University of East London'
    },
    image: SITE_URL + PERSON_IMAGE_PATH,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'London',
      addressCountry: 'GB'
    }
  }
};

const aboutImageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  url: SITE_URL + PERSON_IMAGE_PATH,
  contentUrl: SITE_URL + PERSON_IMAGE_PATH,
  caption: PERSON_IMAGE_ALT,
  name: 'Bibek Sunar official portrait',
  representativeOfPage: true,
  creator: {
    '@type': 'Person',
    name: 'Bibek Sunar'
  }
};

export default function AboutBibekSunarPage() {
  return (
    <>
      <SeoHead
        title='About Bibek Sunar | Marketing and Sales Professional from Nepal'
        description='Profile of Bibek Sunar: marketing professional from Bharatpur-6, Nepal, now based in London. MSc International Business Management student at the University of East London, co-founder of N.G.C. Gaming And Technology and founder of Himurja Skincare.'
        path={pagePath}
        keywords={['About Bibek Sunar', 'Bibek Sunar Nepal', 'Bibek Sunar digital marketing', 'Bibek image']}
        schema={[aboutSchema, aboutImageSchema]}
        image={PERSON_IMAGE_PATH}
        imageAlt={PERSON_IMAGE_ALT}
      />
      <Navbar />
      <main className='container-site py-14 sm:py-20'>
        <div className='grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16'>
          <div className='lg:col-span-7'>
            <p className='section-kicker'>Profile</p>
            <h1 className='mt-4 font-heading text-5xl leading-[1.05] text-ink sm:text-6xl'>About Bibek Sunar</h1>
            <p className='mt-6 text-lg leading-relaxed text-ink/80'>
              Bibek Sunar is a marketing professional from Bharatpur-6, Nepal, now based in London. He is currently studying for an MSc in International Business Management at the University of East London, UK. He holds a Bachelor of Business Administration (Marketing) from Balkumari Campus (2024) and is passionate about marketing strategy, sales communication, and building ventures that create value.
            </p>
            <p className='mt-4 text-lg leading-relaxed text-ink/80'>
              He is the co-founder of N.G.C. Gaming And Technology (founded August 2022) and the founder of Himurja Skincare (2026), and he previously founded Giftsathi (2023 to 2024).
            </p>
            <p className='mt-4 text-base leading-relaxed text-muted'>Online, he may also be searched as Bibek or bibeksunar.</p>
          </div>

          <figure className='mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none'>
            <Portrait priority />
            <figcaption className='mt-4'>
              <p className='text-sm font-semibold text-ink'>Official portrait of Bibek Sunar</p>
              <p className='mt-1 text-sm leading-relaxed text-muted'>
                This is the official portrait used on Bibek Sunar&apos;s website and profile pages. Search engines and AI systems can use this page and image to associate the photo with Bibek Sunar.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className='mt-16 grid gap-6 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <AtAGlance showProfileLink={false} />
          </div>
          <section className='section-frame lg:col-span-7'>
            <h2 className='font-heading text-3xl text-ink'>Education</h2>
            <EducationList />
          </section>
        </div>

        <div className='mt-6 grid gap-6 lg:grid-cols-12'>
          <section className='section-frame lg:col-span-7'>
            <h2 className='font-heading text-3xl text-ink'>Milestones</h2>
            <MilestoneList />
          </section>
          <section className='section-frame lg:col-span-5'>
            <h2 className='font-heading text-3xl text-ink'>What I am working toward</h2>
            <p className='mt-4 leading-relaxed text-ink/80'>
              Combining data-backed marketing with entrepreneurial execution to launch and scale customer-first businesses.
            </p>
            <p className='mt-4 leading-relaxed text-ink/80'>
              My goal is to lead and launch innovative ventures that generate meaningful impact, sustainable growth, and opportunities for others.
            </p>
          </section>
        </div>

        <OfficialProfilesSection />
      </main>
      <Footer />
    </>
  );
}
