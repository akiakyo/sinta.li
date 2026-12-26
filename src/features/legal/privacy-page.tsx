import { Link } from 'react-router';
import { Email, LegalPage, List, Part } from './legal-page';

export const PrivacyPage = () => (
  <LegalPage title="Privacy Policy" intro="We count clicks, not people. This is everything sinta.li keeps, and what it doesn’t.">
    <Part title="When you make a link">
      <p>We save:</p>
      <List
        items={[
          'the short ending and the full address it leads to',
          'when it was made',
          'a scrambled copy of a random key. The real key stays in your browser and proves the link is yours.',
        ]}
      />
      <p>We don’t save your name, email or IP address with it. Please don’t shorten addresses that have private information in them, because anyone with the short link can see the full one.</p>
    </Part>
    <Part title="When someone opens a link">
      <p>We add one to that link’s totals: for the hour, for the country, and for the app or site it was opened from, such as Messenger or Facebook. These are only totals. We don’t save who clicked, their IP address or their device.</p>
      <p>Only the browser that made a link can see its totals. The home page shows the total for all links together.</p>
    </Part>
    <Part title="QR codes">
      <p>QR codes are made on your device. The text, links and Wi-Fi passwords you type in the QR code maker are never sent to us.</p>
    </Part>
    <Part title="IP addresses">
      <p>Your IP address reaches our host with every visit, as on any website. We use it for a moment to work out the country and to stop anyone from making too many links at once. We don’t put it in our database.</p>
    </Part>
    <Part title="Who helps us run it">
      <List
        items={[
          'Cloudflare runs the site, so visits pass through its network.',
          'Turso holds the database with the links and totals.',
        ]}
      />
      <p>Both may process data outside your country. We don’t sell data, and there are no ads or outside trackers on the site.</p>
    </Part>
    <Part title="How long we keep it">
      <List
        items={[
          'Links stay until they are deleted.',
          'Hourly totals are cleared after about a month. Country, source and overall totals stay as long as the link does.',
          'When you delete a link, we erase its address and its detailed totals. The ending, its scrambled key, its date and its click count stay, so nobody can reuse the ending.',
        ]}
      />
    </Part>
    <Part title="What you can do">
      <p>You can delete any link from the list in the browser that made it. For anything else, or to ask about your data, write to <Email />.</p>
      <p>
        What stays in your browser is on the{' '}
        <Link to="/cookies" className="font-semibold text-brand hover:text-brand-hover">
          Use of Cookies
        </Link>{' '}
        page. If this policy changes, the new version goes here with a new date.
      </p>
    </Part>
  </LegalPage>
);
