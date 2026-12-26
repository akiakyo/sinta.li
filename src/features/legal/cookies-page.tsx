import { Email, LegalPage, List, Part } from './legal-page';

export const CookiesPage = () => (
  <LegalPage title="Use of Cookies" intro="We don’t use any. sinta.li sets no cookies, and there are no ads or outside trackers that could.">
    <Part title="What your browser remembers">
      <p>A few things are saved in your browser’s own storage so the site works. They stay there until you clear them:</p>
      <List
        items={[
          'The links you made, with the keys that let you delete them and see their clicks. A key is sent to us only for those two things.',
          'Light or dark theme, if you picked one.',
          'That you closed the note about cookies, so it doesn’t come back.',
        ]}
      />
    </Part>
    <Part title="How to clear it">
      <p>Clear the browsing data for sinta.li in your browser settings. Your links will keep working, but you won’t be able to delete them or see their clicks anymore.</p>
    </Part>
    <Part title="Other websites">
      <p>A short link leads to someone else’s site, and that site may use cookies of its own.</p>
      <p>
        Questions? Write to <Email />.
      </p>
    </Part>
  </LegalPage>
);
