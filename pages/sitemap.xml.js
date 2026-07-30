import { getAllPosts } from '@/lib/blog-store';
import {
  HIMURJA_IMAGE_ALT,
  HIMURJA_IMAGE_PATH,
  HIMURJA_PAGE_PATH,
  PERSON_IMAGE_ALT,
  PERSON_IMAGE_PATH,
  SITE_URL
} from '@/utils/seo';

function renderImages(images = []) {
  return images
    .map(
      (image) =>
        [
          '<image:image>',
          `<image:loc>${image.loc}</image:loc>`,
          image.title ? `<image:title>${image.title}</image:title>` : '',
          image.caption ? `<image:caption>${image.caption}</image:caption>` : '',
          '</image:image>'
        ].join('')
    )
    .join('');
}

function toUrlXml({ loc, lastmod, changefreq, priority, images = [] }) {
  return [
    '<url>',
    `<loc>${loc}</loc>`,
    `<lastmod>${lastmod}</lastmod>`,
    `<changefreq>${changefreq}</changefreq>`,
    `<priority>${priority}</priority>`,
    renderImages(images),
    '</url>'
  ].join('');
}

export async function getServerSideProps({ res }) {
  const today = new Date().toISOString();
  const portraitImage = {
    loc: SITE_URL + PERSON_IMAGE_PATH,
    title: 'Bibek Sunar official portrait',
    caption: PERSON_IMAGE_ALT
  };
  const himurjaWinnerImage = {
    loc: SITE_URL + HIMURJA_IMAGE_PATH,
    title: 'Himurja Skincare beauty and cosmetic brand Demo Day 7.0 winner',
    caption: HIMURJA_IMAGE_ALT
  };
  const himurjaStageImage = {
    loc: SITE_URL + '/demo-day/stage-recognition.jpeg',
    title: 'Himurja Skincare stage recognition at Demo Day 7.0',
    caption: 'Himurja Skincare beauty and cosmetic brand receiving Demo Day 7.0 recognition at Boston International College'
  };
  const staticUrls = [
    {
      loc: SITE_URL + '/',
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0',
      images: [
        portraitImage,
        himurjaWinnerImage,
        himurjaStageImage
      ]
    },
    { loc: SITE_URL + '/about-bibek-sunar', lastmod: today, changefreq: 'monthly', priority: '0.9', images: [portraitImage] },
    { loc: SITE_URL + '/projects', lastmod: today, changefreq: 'monthly', priority: '0.9' },
    {
      loc: SITE_URL + HIMURJA_PAGE_PATH,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      images: [
        himurjaWinnerImage,
        himurjaStageImage,
        {
          loc: SITE_URL + '/demo-day/bibek-winner-trophy.jpeg',
          title: 'Bibek Sunar founder of Himurja Skincare',
          caption: 'Bibek Sunar holding the Demo Day 7.0 winner trophy for Himurja Skincare'
        },
        {
          loc: SITE_URL + '/demo-day/demo-day-group-photo.jpeg',
          title: 'Demo Day 7.0 startup competition community',
          caption: 'Himurja Skincare and Demo Day 7.0 participants at Boston International College'
        }
      ]
    },
    { loc: SITE_URL + '/blog', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: SITE_URL + '/official-social-profiles', lastmod: today, changefreq: 'monthly', priority: '0.8' }
  ];

  let postUrls = [];
  try {
    const posts = await getAllPosts();
    postUrls = posts.map((post) => ({
      loc: SITE_URL + '/blog/' + post.slug,
      lastmod: new Date(post.updated_at || post.created_at || Date.now()).toISOString(),
      changefreq: 'monthly',
      priority: '0.8'
    }));
  } catch {
    postUrls = [];
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...staticUrls.map(toUrlXml),
    ...postUrls.map(toUrlXml),
    '</urlset>'
  ].join('');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.write(xml);
  res.end();

  return { props: {} };
}

export default function Sitemap() {
  return null;
}
