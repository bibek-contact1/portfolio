import Reveal from '@/components/Reveal';

const principles = [
  { title: 'Human-first growth', text: 'Businesses that serve their customers and communities well.' },
  { title: 'Transparent leadership', text: 'Clear communication and ethical decisions, inside and out.' },
  { title: 'Value over vanity metrics', text: 'Growth measured by real, lasting value created.' }
];

export default function VisionSection() {
  return (
    <section id='vision' className='pb-20 sm:pb-28'>
      <div className='container-site'>
        <Reveal className='rounded-[2rem] bg-[#15171c] px-6 py-14 text-white sm:px-12 sm:py-20 dark:border dark:border-line dark:bg-surface'>
          <p className='section-kicker !text-[#f0875a]'>Vision</p>
          <h2 className='mt-6 max-w-4xl font-heading text-4xl leading-[1.08] sm:text-6xl'>
            Building businesses that solve real problems and create <em className='text-[#f0875a]'>lasting value.</em>
          </h2>
          <p className='mt-8 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg'>
            My long-term ambition is to found and scale innovative ventures in Nepal and beyond. I want to combine strong
            marketing execution with ethical leadership to build businesses that grow sustainably, serve communities, and
            inspire the next generation of entrepreneurs.
          </p>
          <ul className='mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3'>
            {principles.map((principle) => (
              <li key={principle.title}>
                <p className='font-semibold'>{principle.title}</p>
                <p className='mt-2 text-sm leading-relaxed text-white/60'>{principle.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
