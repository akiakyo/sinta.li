import type { ReactNode } from 'react';
import { Logo } from '../../shared/brand/logo';
import { Icon, type IconName } from '../../shared/icons/icon';
import { Reveal } from '../../shared/motion/reveal';
import { HomeArt } from '../art/home-art';
import { PhoneArt } from '../art/phone-art';
import { ListPreview } from './list-preview';

const Words = ({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) => (
  <div data-lively>
    <h3 className="flex items-center gap-2.5 font-serif text-2xl">
      <Icon name={icon} size={32} />
      {title}
    </h3>
    <p className="mt-2 text-pretty text-muted">{children}</p>
  </div>
);

export const Features = () => (
  <section aria-labelledby="features">
    <Reveal className="text-center">
      <Logo className="mx-auto size-20" />
      <h2 id="features" className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        What comes with every link
      </h2>
      <p className="mx-auto mt-4 max-w-150 text-lg text-balance text-muted">A short address, a QR code and a click count. No account needed.</p>
    </Reveal>

    <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
      <Reveal className="space-y-5 md:col-span-2">
        <HomeArt />
        <Words icon="link" title="Your own ending">
          Write it yourself, like sinta.li/org-week. Or leave it to us: we skip look-alike letters, so it’s easy to read out loud.
        </Words>
      </Reveal>
      <Reveal className="space-y-5" wait={0.05}>
        <PhoneArt />
        <Words icon="qr" title="A QR code">
          Pick from five colors, then download it as a PNG or SVG.
        </Words>
      </Reveal>
      <Reveal className="grid items-center gap-x-6 gap-y-5 md:col-span-3 md:grid-cols-3">
        <div className="md:order-last md:col-span-2">
          <ListPreview />
        </div>
        <Words icon="chart" title="A click count">
          Your links stay listed in your browser with how many times each was opened. We count clicks, not people.
        </Words>
      </Reveal>
    </div>
  </section>
);
