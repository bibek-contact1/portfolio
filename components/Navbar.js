import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { navLinks } from '@/utils/data';
import { useTheme } from '@/utils/theme-context';
import { Close, Menu, Moon, Sun } from '@/components/Icons';

export default function Navbar() {
  const { theme, toggleTheme, ready } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (router.pathname !== '/') {
      setActiveId('');
      return undefined;
    }

    const sections = navLinks
      .map((link) => link.href.split('#')[1])
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const updateActiveSection = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      if (window.scrollY + 120 < sections[0].offsetTop) {
        setActiveId('home');
        return;
      }

      const marker = window.scrollY + Math.min(window.innerHeight * 0.38, 360);
      const current = sections.reduce((active, section) => (section.offsetTop <= marker ? section : active), sections[0]);
      setActiveId(current.id);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [router.pathname]);

  const isActive = (link) => {
    if (link.href.startsWith('/#')) return router.pathname === '/' && activeId === link.href.slice(2);
    return router.pathname === link.href || router.pathname.startsWith(link.href + '/');
  };

  const themeLabel = ready && theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header
      className={[
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg'
      ].join(' ')}
    >
      <nav className='container-site flex h-16 items-center justify-between gap-4'>
        <Link href='/#home' className='font-heading text-2xl leading-none text-ink' onClick={() => setOpen(false)}>
          Bibek Sunar<span className='text-accent'>.</span>
        </Link>

        <div className='hidden items-center gap-1 md:flex'>
          {navLinks.map((link) => {
            const active = isActive(link);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={[
                  'relative rounded-full px-3 py-2 text-sm transition-colors',
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                ].join(' ')}
              >
                {link.label}
                <span
                  className={[
                    'absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity',
                    active ? 'opacity-100' : 'opacity-0'
                  ].join(' ')}
                />
              </Link>
            );
          })}
        </div>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={toggleTheme}
            className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition hover:border-ink/30'
            aria-label={themeLabel}
            title={themeLabel}
          >
            {ready && theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <Link href='/#contact' className='btn-primary hidden !px-4 !py-2 md:inline-flex'>
            Let&apos;s talk
          </Link>
          <button
            type='button'
            className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink md:hidden'
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className='border-t border-line md:hidden'>
          <div className='container-site flex flex-col py-3'>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  'border-b border-line py-3 text-base last:border-0',
                  isActive(link) ? 'text-accent' : 'text-ink'
                ].join(' ')}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href='/#contact' className='btn-primary mt-3' onClick={() => setOpen(false)}>
              Let&apos;s talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
