import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../shared/icons/icon';
import { Page, PageTitle } from '../../shared/layout';

const Part = ({ id, title, icon, children }: { id?: string; title: string; icon: IconName; children: ReactNode }) => (
  <section id={id} data-lively className="space-y-3 border-t border-line py-8">
    <h2 className="flex items-center gap-3 font-serif text-2xl">
      <Icon name={icon} size={36} />
      {title}
    </h2>
    {children}
  </section>
);

export function AboutPage() {
  return (
    <Page>
      <PageTitle title="Short links, no catch.">
        sinta.li is a free link shortener and QR code maker from the people who build SintaChat. There are no ads, no sign-up and no paid plan.
      </PageTitle>
      <Part icon="cap" title="Built for PUPians">
        <p>
          We made sinta.li for students and organizations of the Polytechnic University of the Philippines: sign-up forms, event posters, the block’s drive folder, or a survey for your research.
        </p>
        <p>Everyone else is welcome too. It’s a student project, not an official PUP website.</p>
      </Part>
      <Part icon="eye" title="Check a link before you open it">
        <p>
          Add a plus sign to the end of any sinta.li link, like <strong>sinta.li/my-link+</strong>, to see where it goes first.
        </p>
      </Part>
      <Part id="what-we-keep" icon="box" title="What we keep">
        <p>For each short link: its ending, the address it goes to, the day it was made and its click counts: by hour, by country and by the app or site it was opened from. They’re only totals. We don’t save who made a link or who clicked it, and there are no IP addresses in our database.</p>
        <p>The list of links you made lives in your browser. It’s also what lets you delete them, so a link can’t be deleted once that list is cleared.</p>
        <p>QR codes are made on your device. Wi-Fi passwords never reach us.</p>
      </Part>
      <Part id="rules" icon="shield" title="What isn’t allowed">
        <p>No scams, malware, stolen logins, or anything illegal or meant to hurt someone. We turn those links off.</p>
        <p>
          Found one? Send it to
          <br />
          <a href="mailto:official.sintachat@gmail.com" className="font-semibold text-brand">
            official.sintachat@gmail.com
          </a>
          .
        </p>
      </Part>
    </Page>
  );
}
