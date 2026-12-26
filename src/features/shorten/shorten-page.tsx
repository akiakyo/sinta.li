import { useEffect, useRef, useState, type FormEvent } from 'react';
import { api, ApiError, shortUrl, showUrl } from '../../shared/api';
import { Button } from '../../shared/button';
import { CopyButton } from '../../shared/copy-button';
import { Field } from '../../shared/field';
import { PageTitle } from '../../shared/layout';
import { HomeArt } from '../art/home-art';
import { MyLinks } from '../my-links/my-links';
import { saveLink, useSavedLinks, type SavedLink } from '../my-links/saved-links';
import { QrMaker } from '../qr/qr-maker';

export function ShortenPage() {
  const [url, setUrl] = useState('');
  const [slug, setSlug] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ message: string; field?: 'url' | 'slug' }>();
  const [made, setMade] = useState<SavedLink>();
  const saved = useSavedLinks();
  const urlInput = useRef<HTMLInputElement>(null);
  const slugInput = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (made) result.current?.focus();
  }, [made]);

  const shorten = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(undefined);
    try {
      const link = await api<SavedLink>('/links', { method: 'POST', body: { url, slug } });
      saveLink(link);
      setMade(link);
      setUrl('');
      setSlug('');
    } catch (err) {
      const { message, field } = err as ApiError;
      setError({ message, field });
      (field === 'slug' ? slugInput : urlInput).current?.focus();
    } finally {
      setBusy(false);
    }
  };

  // deleting it from the list below takes the result away too
  const shown = made && saved.some((l) => l.slug === made.slug) ? made : undefined;

  return (
    <>
      <PageTitle title="Make your link short.">Paste a long one and get a short one, with a QR code to match.</PageTitle>
      <HomeArt />

      <form onSubmit={shorten} noValidate className="space-y-6">
        <Field
          id="url"
          ref={urlInput}
          label="Your long link"
          icon="link"
          type="url"
          inputMode="url"
          autoComplete="off"
          placeholder="https://example.com/a-very-long-link"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          error={error && error.field !== 'slug' ? error.message : undefined}
        />
        <Field
          id="slug"
          ref={slugInput}
          label="Your own ending"
          icon="pen"
          optional
          prefix="sinta.li/"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={32}
          placeholder="my-link"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          hint="Leave it empty and we’ll pick one."
          error={error?.field === 'slug' ? error.message : undefined}
        />
        <div className="pt-2 text-center">
          <Button type="submit" aria-busy={busy}>
            {busy ? 'Shortening…' : 'Shorten Link'}
          </Button>
        </div>
      </form>

      {shown && (
        <section aria-label="Your short link" className="mt-12 border-t border-line pt-10 text-center">
          <h2 ref={result} tabIndex={-1} className="font-serif text-3xl break-words outline-none sm:text-4xl">
            sinta.li/{shown.slug}
          </h2>
          <p className="mx-auto mt-2 max-w-sm truncate text-muted">Goes to {showUrl(shown.url)}</p>
          <div className="mt-6 mb-10">
            <CopyButton text={shortUrl(shown.slug)} />
          </div>
          <QrMaker key={shown.slug} text={shortUrl(shown.slug)} name={`sinta-li-${shown.slug}`} alt={`QR code for sinta.li/${shown.slug}`} />
        </section>
      )}

      <MyLinks />
    </>
  );
}
