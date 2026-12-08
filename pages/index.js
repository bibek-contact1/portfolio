import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsAchievementsSection from '@/components/ProjectsAchievementsSection';
import VisionSection from '@/components/VisionSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsappButton from '@/components/WhatsappButton';
import { HIMURJA_KEYWORDS, HIMURJA_PAGE_PATH, PERSON_IMAGE_ALT, PERSON_IMAGE_PATH, SITE_URL } from '@/utils/seo';
import { himurjaPageSchemas } from '@/utils/himurja-seo';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Bibek Sunar',
  givenName: 'Bibek',
  familyName: 'Sunar',
  alternateName: ['Bibek', 'bibeksunar', 'Bibek Sunar Nepal'],
  identifier: 'Bibek Sunar Official Portfolio',
  mainEntityOfPage: SITE_URL,
  url: SITE_URL,
  jobTitle: 'Marketing Professional, Sales Enthusiast, and Aspiring Entrepreneur',
  description:
    'Bibek Sunar is a marketing graduate from Nepal, currently studying for an MSc in International Business Management at the University of East London, co-founder of N.G.C. Gaming And Technology, focused on marketing strategy, sales communication, digital marketing, entrepreneurship, and Himurja Skincare, a beauty and cosmetic brand.',
  knowsAbout: [
    'Marketing Strategy',
    'Sales Communication',
    'Digital Marketing',
    'Business Development',
    'Entrepreneurship',
    'Himurja Skincare',
    'Beauty and Cosmetic Brand',
    'Transparent Skincare',
    'Traceable Skincare',
    'Natural Skincare',
    'Startup Pitching',
    'Leadership',
    'International Business Management'
  ],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of East London'
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Balkumari Campus'
  },
  worksFor: [
    {
      '@type': 'Organization',
      name: 'N.G.C. Gaming And Technology',
      foundingDate: '2022-08-25'
    },
    {
      '@type': 'Organization',
      name: 'Himurja Skincare',
      foundingDate: '2026'
    }
  ],
  email: 'mailto:bibek.contact1@gmail.com',
  telephone: '+447344847781',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'London',
    addressCountry: 'GB'
  },
  sameAs: [
    'https://facebook.com/bibek.contact1',
    'https://www.instagram.com/bibek.contact1'
  ],
  image: {
    '@type': 'ImageObject',
    url: SITE_URL + PERSON_IMAGE_PATH,
    caption: PERSON_IMAGE_ALT,
    contentUrl: SITE_URL + PERSON_IMAGE_PATH,
    thumbnailUrl: SITE_URL + PERSON_IMAGE_PATH,
    name: 'Bibek Sunar official portrait',
    creditText: 'Bibek Sunar',
    representativeOfPage: true
  },
  subjectOf: [
    SITE_URL + '/about-bibek-sunar',
    SITE_URL + '/projects',
    SITE_URL + HIMURJA_PAGE_PATH,
    SITE_URL + '/official-social-profiles'
  ]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Bibek Sunar Portfolio',
  url: SITE_URL,
  alternateName: ['Bibek Sunar Official Website', 'Bibek', 'bibeksunar'],
  publisher: {
    '@type': 'Person',
    name: 'Bibek Sunar'
  }
};

const imageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  url: SITE_URL + PERSON_IMAGE_PATH,
  contentUrl: SITE_URL + PERSON_IMAGE_PATH,
  caption: PERSON_IMAGE_ALT,
  name: 'Bibek Sunar official portrait',
  thumbnailUrl: SITE_URL + PERSON_IMAGE_PATH,
  author: {
    '@type': 'Person',
    name: 'Bibek Sunar'
  },
  representativeOfPage: true
};

export default function HomePage() {
  return (
    <>
      <SeoHead
        title='Bibek Sunar | Himurja Skincare Founder & Marketing Professional'
        description='Official website of Bibek Sunar, founder of Himurja Skincare, a beauty and cosmetic brand focused on transparent skincare, traceable product information, natural botanical ingredients, and Himurja Overnight Recovery Elixir.'
        path='/'
        keywords={[
          'Bibek',
          'Bibek website',
          'Bibek image',
          'BIBEK SUNAR',
          'Bibek Sunar marketing',
          'Bibek Sunar digital marketing',
          'Bibek Sunar sales',
          'Himurja Skincare',
          'Himurja beauty brand',
          'Himurja cosmetic brand',
          'transparent skincare',
          'traceable skincare',
          'best transparent skincare',
          'best natural skincare',
          'Demo Day 7.0 Boston International College',
          'Bibek Sunar startup',
          ...HIMURJA_KEYWORDS
        ]}
        schema={[personSchema, websiteSchema, imageSchema, ...himurjaPageSchemas]}
        image={PERSON_IMAGE_PATH}
        imageAlt={PERSON_IMAGE_ALT}
      />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsAchievementsSection />
        <SkillsSection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}






