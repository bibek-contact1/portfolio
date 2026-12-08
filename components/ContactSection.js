import { useState } from 'react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ArrowRight, ArrowUpRight, Chat, Mail, MapPin, Phone } from '@/components/Icons';
import { profile } from '@/utils/data';

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  ...profile.phones.map((phone) => ({
    icon: Phone,
    label: `Phone (${phone.label})`,
    value: phone.display,
    href: `tel:${phone.tel}`
  })),
  { icon: Chat, label: 'WhatsApp', value: profile.phones[0].display, href: profile.whatsapp, external: true },
  { icon: MapPin, label: 'Location', value: profile.location }
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send message.');
      setForm({ name: '', email: '', message: '' });
      setStatus('Message sent successfully.');
    } catch (err) {
      setStatus(err.message || 'Something went wrong.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id='contact' className='border-t border-line py-20 sm:py-28'>
      <div className='container-site grid gap-12 lg:grid-cols-12 lg:gap-16'>
        <div className='lg:col-span-5'>
          <SectionHeading
            eyebrow='Contact'
            title='Let&rsquo;s build something together.'
            subtitle='Share a challenge, a campaign idea, or a partnership opportunity. I reply within 24 hours.'
          />

          <Reveal>
            <ul className='mt-10 divide-y divide-line border-y border-line'>
              {channels.map(({ icon: Icon, label, value, href, external }) => {
                const content = (
                  <>
                    <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted'>
                      <Icon className='h-[18px] w-[18px]' />
                    </span>
                    <span className='min-w-0'>
                      <span className='block text-xs text-muted'>{label}</span>
                      <span className='block break-words text-sm font-medium text-ink'>{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className='flex items-center gap-4 py-4 transition-colors hover:text-accent [&:hover_span]:text-inherit'
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className='flex items-center gap-4 py-4'>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className='mt-6 flex flex-wrap gap-3'>
              {profile.social.map((link) => (
                <a key={link.label} href={link.href} target='_blank' rel='me noopener' className='btn-secondary !px-4 !py-2'>
                  {link.label} <ArrowUpRight />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className='lg:col-span-7'>
          <form onSubmit={submit} className='rounded-3xl border border-line bg-surface p-6 sm:p-10'>
            <h3 className='font-heading text-3xl text-ink'>Send a message</h3>
            <div className='mt-8 grid gap-5 md:grid-cols-2'>
              <label className='block'>
                <span className='text-sm font-medium text-ink'>Name</span>
                <input
                  required
                  name='name'
                  autoComplete='name'
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className='field mt-2'
                />
              </label>
              <label className='block'>
                <span className='text-sm font-medium text-ink'>Email</span>
                <input
                  required
                  type='email'
                  name='email'
                  autoComplete='email'
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className='field mt-2'
                />
              </label>
            </div>
            <label className='mt-5 block'>
              <span className='text-sm font-medium text-ink'>Message</span>
              <textarea
                required
                name='message'
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className='field mt-2 resize-y'
              />
            </label>
            <div className='mt-6 flex flex-wrap items-center gap-4'>
              <button type='submit' disabled={sending} className='btn-primary'>
                {sending ? 'Sending...' : 'Send message'} {!sending && <ArrowRight />}
              </button>
              <p className='text-sm text-muted' aria-live='polite'>
                {status}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
