import SeoHead from '@/components/SeoHead';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const url = 'https://bibeksunar.com.np/official-social-profiles';

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'Bibek Sunar Official Social Profiles',
  url,
  mainEntity: {
    '@type': 'Person',
    name: 'Bibek Sunar',
    sameAs: [
      'https://facebook.com/bibek.contact1',
      'https://www.instagram.com/bibek.contact1'
    ]
  }
};

export default function OfficialSocialProfilesPage() {
  return (
    <>
      <SeoHead
        title='Official Social Profiles | Bibek Sunar'
        description='Official social media profiles of Bibek Sunar. Facebook: facebook.com/bibek.contact1 and Instagram: instagram.com/bibek.contact1.'
        path='/official-social-profiles'
        keywords={['Bibek Sunar Facebook', 'Bibek Sunar Instagram', 'official Bibek Sunar profiles']}
        schema={profileSchema}
      />
      <Navbar />
      <main className='container-site py-14 sm:py-20'>
        <p className='section-kicker'>Profiles</p>
        <h1 className='mt-4 max-w-3xl font-heading text-5xl leading-[1.05] text-ink sm:text-6xl'>Bibek Sunar Official Social Profiles</h1>
        <p className='mt-5 text-lg text-ink/75'>Use only these official profiles for Bibek Sunar.</p>
        <ul className='mt-8 max-w-2xl divide-y divide-line border-y border-line'>
          <li className='flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between'>
            <span className='text-sm text-muted'>Official Facebook</span>
            <a className='font-medium text-accent underline-offset-4 hover:underline' href='https://facebook.com/bibek.contact1' rel='me'>
              https://facebook.com/bibek.contact1
            </a>
          </li>
          <li className='flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between'>
            <span className='text-sm text-muted'>Official Instagram</span>
            <a className='font-medium text-accent underline-offset-4 hover:underline' href='https://www.instagram.com/bibek.contact1' rel='me'>
              https://www.instagram.com/bibek.contact1
            </a>
          </li>
        </ul>
      </main>
      <Footer />
    </>
  );
}
