import {
  HIMURJA_IMAGE_ALT,
  HIMURJA_IMAGE_PATH,
  HIMURJA_KEYWORDS,
  HIMURJA_PAGE_PATH,
  SITE_URL,
  absoluteUrl
} from '@/utils/seo';

export const DEMO_DAY_VIDEO_URL =
  'https://www.facebook.com/reel/848954458029429/?rdid=WYqAyPw54ATxTvPR&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fv%2F1cLeGofr5f%2F';

export const HIMURJA_TEAM = [
  { name: 'Bibek Sunar', role: 'Founder' },
  { name: 'Mahendra Parajuli', role: 'COO' },
  { name: 'Sachin Silwal', role: 'R&D Head' }
];

export const HIMURJA_FAQS = [
  {
    question: 'What is Himurja Skincare?',
    answer:
      'Himurja Skincare is a beauty and cosmetic brand by Bibek Sunar, created around transparent skincare, traceable product information, botanical ingredients, and low-batch freshness.'
  },
  {
    question: 'What makes Himurja a transparent skincare brand?',
    answer:
      'The Himurja vision is to let customers understand the raw materials, origin, test reports, COA, COO, MSDS, TDS, and other product documents behind each cosmetic formula.'
  },
  {
    question: 'What product is Himurja working on first?',
    answer:
      'The first product in development is Himurja Overnight Recovery Elixir, a botanical skincare product focused on supporting overnight recovery and repair.'
  },
  {
    question: 'Why does Himurja focus on low-batch cosmetics?',
    answer:
      'Low-batch production supports fresher beauty and skincare products while giving customers clearer batch-level visibility and traceability.'
  }
];

export const himurjaOrganizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl(`${HIMURJA_PAGE_PATH}#organization`),
  additionalType: 'https://schema.org/Brand',
  name: 'Himurja Skincare',
  alternateName: ['Himurja', 'Himurja Beauty Brand', 'Himurja Cosmetic Brand'],
  url: absoluteUrl(HIMURJA_PAGE_PATH),
  logo: absoluteUrl(HIMURJA_IMAGE_PATH),
  image: absoluteUrl(HIMURJA_IMAGE_PATH),
  description:
    'Himurja Skincare is a beauty and cosmetic brand focused on transparent skincare, traceable product information, botanical ingredients, low-batch production, and recovery-supporting formulas.',
  slogan: 'Transparent and traceable beauty care with botanical ingredients.',
  foundingDate: '2026',
  founder: {
    '@type': 'Person',
    name: 'Bibek Sunar',
    url: SITE_URL
  },
  employee: HIMURJA_TEAM.map((member) => ({
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role
  })),
  knowsAbout: [
    'Beauty products',
    'Cosmetic products',
    'Transparent skincare',
    'Traceable skincare',
    'Natural skincare',
    'Botanical skincare',
    'Low-batch cosmetics',
    'COA',
    'COO',
    'MSDS',
    'TDS'
  ],
  keywords: HIMURJA_KEYWORDS.join(', ')
};

export const himurjaProductSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': absoluteUrl(`${HIMURJA_PAGE_PATH}#overnight-recovery-elixir`),
  name: 'Himurja Overnight Recovery Elixir',
  brand: {
    '@type': 'Brand',
    name: 'Himurja Skincare'
  },
  category: 'Beauty and cosmetic skincare product',
  image: absoluteUrl(HIMURJA_IMAGE_PATH),
  description:
    'Himurja Overnight Recovery Elixir is the first product in development from Himurja Skincare, a botanical low-batch beauty and cosmetic brand focused on supporting overnight skin recovery and repair.',
  additionalProperty: [
    {
      '@type': 'PropertyValue',
      name: 'Brand focus',
      value: 'Transparent skincare and traceable skincare'
    },
    {
      '@type': 'PropertyValue',
      name: 'Ingredient direction',
      value: 'Botanical ingredients'
    },
    {
      '@type': 'PropertyValue',
      name: 'Product documentation',
      value: 'Raw material origin, test reports, COA, COO, MSDS, and TDS'
    },
    {
      '@type': 'PropertyValue',
      name: 'Production direction',
      value: 'Low-batch cosmetics for fresher product visibility'
    }
  ]
};

export const himurjaFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HIMURJA_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
};

export const himurjaDemoDaySchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Demo Day 7.0 Startup Competition',
  description:
    'Himurja Skincare, a beauty and cosmetic brand founded by Bibek Sunar with Mahendra Parajuli as COO and Sachin Silwal as R&D Head, won Demo Day 7.0 at Boston International College.',
  location: {
    '@type': 'Place',
    name: 'Boston International College'
  },
  about: {
    '@type': 'Organization',
    name: 'Himurja Skincare'
  },
  performer: {
    '@type': 'Person',
    name: 'Bibek Sunar'
  },
  subjectOf: {
    '@type': 'VideoObject',
    name: 'Himurja Skincare Demo Day 7.0 video',
    url: DEMO_DAY_VIDEO_URL,
    thumbnailUrl: absoluteUrl(HIMURJA_IMAGE_PATH),
    description: HIMURJA_IMAGE_ALT
  }
};

export const himurjaPageSchemas = [
  himurjaOrganizationSchema,
  himurjaProductSchema,
  himurjaFaqSchema,
  himurjaDemoDaySchema
];
