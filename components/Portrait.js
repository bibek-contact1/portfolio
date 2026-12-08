import Image from 'next/image';
import { PERSON_IMAGE_ALT, PERSON_IMAGE_PATH } from '@/utils/seo';

// The portrait is a cut-out on pure black, so it sits in a black frame. A warm vignette is blended in
// with "lighten": the black backdrop picks up the glow at the edges while the subject stays untouched.
export default function Portrait({ priority = false, sizes = '(min-width: 1024px) 40vw, 90vw', children }) {
  return (
    <div className='relative isolate aspect-[4/5] overflow-hidden rounded-[2rem] bg-black'>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#000_0%,#000_42%,#2b160d_78%,#41200f_100%)]' />
      <Image
        src={PERSON_IMAGE_PATH}
        alt={PERSON_IMAGE_ALT}
        fill
        priority={priority}
        sizes={sizes}
        className='object-cover object-[50%_82%] mix-blend-lighten'
      />
      {children}
    </div>
  );
}
