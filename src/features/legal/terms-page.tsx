import { Email, LegalPage, List, Part } from './legal-page';

export const TermsPage = () => (
  <LegalPage title="Terms of Service" intro="The rules for using sinta.li, in plain words. By making a short link or a QR code here, you agree to them.">
    <Part title="What sinta.li is">
      <p>A free link shortener and QR code maker, built by the SintaChat developers. There is no sign-up, no paid plan and no ads.</p>
    </Part>
    <Part title="What you can’t use it for">
      <List
        items={[
          'Scams, phishing, or pages that pretend to be someone else.',
          'Malware, or downloads meant to harm a device.',
          'Sexual content involving minors, or intimate images shared without consent.',
          'Threats, harassment, or sharing someone’s private information.',
          'Spam, or anything else that is against the law.',
          'Overloading the site, or getting around its limits.',
        ]}
      />
      <p>We can turn off a link that breaks these rules, without notice. People who open it will see that it was turned off.</p>
    </Part>
    <Part title="Your links">
      <List
        items={[
          'You’re responsible for the links you shorten and for where they lead.',
          'A short link is public. Anyone who has it can open it, and adding a + shows its full address.',
          'The browser that made a link is the only one that can delete it. If you clear your browsing data, we can’t confirm a link is yours.',
          'An ending can’t be used again after its link is deleted, so old posters never lead somewhere new.',
        ]}
      />
    </Part>
    <Part title="QR codes">
      <p>The codes you make are yours to use anywhere, for free. Test a code before you print a lot of them. A code for a short link stops working if that link is deleted or turned off.</p>
    </Part>
    <Part title="What we can’t promise">
      <p>
        sinta.li is free and offered as it is. We work to keep it running, but it can be slow, go down, change or close. We don’t check or control the sites that links lead to. As far as the law allows, we aren’t
        responsible for losses that come from using sinta.li or a link made with it.
      </p>
    </Part>
    <Part title="Changes and questions">
      <p>If these terms change, the new version goes on this page with a new date.</p>
      <p>
        To ask something or report a link, write to <Email />.
      </p>
    </Part>
  </LegalPage>
);
