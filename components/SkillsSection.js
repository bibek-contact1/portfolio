import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { skills } from '@/utils/data';

export default function SkillsSection() {
  return (
    <section id='skills' className='border-t border-line py-20 sm:py-28'>
      <div className='container-site grid gap-12 lg:grid-cols-12'>
        <SectionHeading
          className='lg:col-span-4'
          eyebrow='Expertise'
          title='What I bring'
          subtitle='The areas where I focus my energy to create marketing and sales impact.'
        />

        <Reveal className='lg:col-span-8'>
          <div className='grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2'>
            {skills.map((skill, index) => (
              <article key={skill.title} className='bg-surface p-6 sm:p-7'>
                <p className='font-heading text-xl text-accent'>{String(index + 1).padStart(2, '0')}</p>
                <h3 className='mt-3 text-lg font-semibold text-ink'>{skill.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-muted'>{skill.description}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
