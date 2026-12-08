import { ArrowUpRight } from '@/components/Icons';

const profiles = [
  {
    title: 'Official Facebook Profile',
    href: 'https://facebook.com/bibek.contact1',
    display: 'facebook.com/bibek.contact1',
    note: 'This is the only official Facebook profile of Bibek Sunar.'
  },
  {
    title: 'Official Instagram Profile',
    href: 'https://www.instagram.com/bibek.contact1',
    display: 'instagram.com/bibek.contact1',
    note: 'Official Instagram profile of Bibek Sunar.'
  }
];

export default function OfficialProfilesSection() {
  return (
    <section id='official-profiles' className='mt-16'>
      <h2 className='font-heading text-3xl text-ink sm:text-4xl'>Official Profiles</h2>
      <div className='mt-6 grid gap-5 md:grid-cols-2'>
        {profiles.map((profile) => (
          <article key={profile.href} className='rounded-2xl border border-line bg-surface p-6'>
            <h3 className='text-lg font-semibold text-ink'>{profile.title}</h3>
            <a href={profile.href} target='_blank' rel='me noopener' className='link-arrow mt-3'>
              {profile.display} <ArrowUpRight />
            </a>
            <p className='mt-3 text-sm text-muted'>{profile.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
