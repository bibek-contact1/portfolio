const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
};

export function ArrowRight({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  );
}

export function ArrowUpRight({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <path d='M7 17 17 7M8 7h9v9' />
    </svg>
  );
}

export function Mail({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <rect x='3' y='5' width='18' height='14' rx='2' />
      <path d='m3 7 9 6 9-6' />
    </svg>
  );
}

export function Phone({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z' />
    </svg>
  );
}

export function Chat({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <path d='M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z' />
    </svg>
  );
}

export function MapPin({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' />
      <circle cx='12' cy='10' r='3' />
    </svg>
  );
}

export function Sun({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' />
    </svg>
  );
}

export function Moon({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' />
    </svg>
  );
}

export function Menu({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <path d='M4 7h16M4 12h16M4 17h16' />
    </svg>
  );
}

export function Close({ className = 'h-5 w-5' }) {
  return (
    <svg {...base} className={className}>
      <path d='M6 6l12 12M18 6 6 18' />
    </svg>
  );
}

export function Check({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <path d='m5 12.5 4.5 4.5L19 7.5' />
    </svg>
  );
}

export function Plus({ className = 'h-4 w-4' }) {
  return (
    <svg {...base} className={className}>
      <path d='M12 5v14M5 12h14' />
    </svg>
  );
}
