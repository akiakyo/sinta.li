import { Icon, type IconName } from '../../shared/icons/icon';
import { Reveal } from '../../shared/motion/reveal';

const IDEAS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'pin', title: 'Posters and events', text: 'Put one code on the poster and send everyone to the sign-up form.' },
  { icon: 'cap', title: 'Class and orgs', text: 'Share the drive folder with an ending the whole block remembers.' },
  { icon: 'cup', title: 'Cafés and shops', text: 'Print a Wi-Fi code for the counter, so nobody has to ask.' },
  { icon: 'chat', title: 'Bios and group chats', text: 'Paste one short line instead of a link that wraps three times.' },
];

export const Ideas = () => (
  <section aria-labelledby="ideas">
    <Reveal>
      <h2 id="ideas" className="text-center font-serif text-4xl tracking-tight text-balance sm:text-5xl">
        Ways to use it
      </h2>
    </Reveal>
    <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
      {IDEAS.map(({ icon, title, text }, i) => (
        <li key={title} data-lively className="border-t border-line py-6">
          <Reveal wait={i * 0.05}>
            <Icon name={icon} size={48} />
            <h3 className="mt-4 font-serif text-xl">{title}</h3>
            <p className="mt-1 text-pretty text-muted">{text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
