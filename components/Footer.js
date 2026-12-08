import Link from 'next/link';
import { profile } from '@/utils/data';

const pages = [
  { label: 'About', href: '/about-bibek-sunar' },
  { label: 'Experience', href: '/projects' },
  { label: 'Himurja Skincare', href: '/himurja-skincare' },
  { label: 'Blog', href: '/blog' },
  { label: 'Official Profiles', href: '/official-social-profiles' }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='border-t border-line'>
      <div className='container-site grid gap-10 py-14 md:grid-cols-12'>
        <div className='md:col-span-5'>
          <p className='font-heading text-3xl text-ink'>
            Bibek Sunar<span className='text-accent'>.</span>
          </p>
          <p className='mt-3 max-w-sm text-sm leading-relaxed text-muted'>
            Marketing professional and founder. Co-founder of N.G.C. Gaming And Technology and founder of Himurja Skincare.
            Based in London, UK.
          </p>
        </div>

        <div className='md:col-span-3'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Pages</p>
          <ul className='mt-4 space-y-2 text-sm'>
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className='text-ink/80 transition-colors hover:text-accent'>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className='md:col-span-4'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-muted'>Contact</p>
          <ul className='mt-4 space-y-2 text-sm text-ink/80'>
            <li>
              <a href={`mailto:${profile.email}`} className='transition-colors hover:text-accent'>
                {profile.email}
              </a>
            </li>
            {profile.phones.map((phone) => (
              <li key={phone.tel}>
                <a href={`tel:${phone.tel}`} className='transition-colors hover:text-accent'>
                  {phone.display}
                </a>{' '}
                <span className='text-muted'>({phone.label})</span>
              </li>
            ))}
            <li>{profile.location}</li>
          </ul>
          <div className='mt-5 flex gap-4 text-sm'>
            {profile.social.map((link) => (
              <a key={link.label} href={link.href} target='_blank' rel='me noopener' className='font-medium text-ink underline-offset-4 hover:text-accent hover:underline'>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className='container-site flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between'>
        <p>&copy; {year} Bibek Sunar. All rights reserved.</p>
        <p>London, United Kingdom</p>
      </div>
    </footer>
  );
}
