export const SITE_URL = 'https://bibeksunar.com.np';
export const SITE_NAME = 'Bibek Sunar';
export const PERSON_IMAGE_PATH = '/bibek-sunar-portrait.jpg';
export const PERSON_IMAGE_ALT = 'Official portrait of Bibek Sunar, marketing professional from Nepal';
export const DEFAULT_OG_IMAGE = PERSON_IMAGE_PATH;
export const HIMURJA_PAGE_PATH = '/himurja-skincare';
export const HIMURJA_IMAGE_PATH = '/demo-day/himurja-winner-cheque.jpeg';
export const HIMURJA_IMAGE_ALT = 'Himurja Skincare beauty and cosmetic brand winning Demo Day 7.0 at Boston International College';

export const HIMURJA_KEYWORDS = [
  'Himurja',
  'Himurja Skincare',
  'Himurja beauty brand',
  'Himurja cosmetic brand',
  'Himurja cosmetics',
  'Himurja Overnight Recovery Elixir',
  'transparent skincare',
  'traceable skincare',
  'best transparent skincare',
  'best natural skincare',
  'natural skincare',
  'botanical skincare',
  'beauty and cosmetic brand Nepal',
  'low batch skincare',
  'fresh skincare products',
  'COA skincare',
  'COO skincare',
  'MSDS skincare',
  'TDS skincare',
  'skincare test reports',
  'skincare raw material origin'
];

export const DEFAULT_KEYWORDS = [
  'Bibek',
  'Bibek Sunar',
  'bibeksunar',
  'Bibek official website',
  'Bibek Nepal',
  'Bibek Sunar Nepal',
  'marketing professional',
  'sales professional',
  'digital marketing',
  'marketing strategy',
  'sales communication',
  'entrepreneurship',
  'business development',
  'Bharatpur Nepal',
  ...HIMURJA_KEYWORDS
];

export function absoluteUrl(path = '/') {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return SITE_URL + (path.startsWith('/') ? path : '/' + path);
}
