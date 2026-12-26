import { useEffect, useRef, useState, type FormEvent } from 'react';
import { api, ApiError, shortUrl, showUrl } from '../../shared/api';
import { Button } from '../../shared/button';
import { CopyButton } from '../../shared/copy-button';
import { Field } from '../../shared/field';
import { Agreement } from '../legal/agreement';
import { saveLink, useSavedLinks, type SavedLink } from '../my-links/saved-links';
import { QrMaker } from '../qr/qr-maker';

export function ShortenTool() {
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

  // the browser may ask first, or say no. either way the field is ready for a normal paste
  const pasteOrClear = async () => {
    setError(undefined);
    urlInput.current?.focus();
    if (url) return setUrl('');
    try {
      setUrl((await navigator.clipboard.readText()).trim());
    } catch {
      // nothing to say: the cursor is already in the field
    }
  };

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
      <h2 className="mb-6 font-serif text-3xl">Shorten a long link</h2>

      <form onSubmit={shorten} noValidate className="space-y-6">
        <Field
          id="url"
          ref={urlInput}
          label="Your long link"
          type="url"
          inputMode="url"
          autoComplete="off"
          placeholder="https://example.com/a-very-long-link"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          end={
            <button type="button" onClick={pasteOrClear} className="min-h-13 shrink-0 px-4 font-semibold text-brand hover:text-brand-hover focus-visible:-outline-offset-4">
              {url ? 'Clear' : 'Paste'}
            </button>
          }
          error={error && error.field !== 'slug' ? error.message : undefined}
        />
        <Field
          id="slug"
          ref={slugInput}
          label="Your own ending"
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
        <div className="pt-2">
          <Button type="submit" className="min-h-14 w-full text-lg" look={shown ? 'secondary' : 'primary'} aria-busy={busy}>
            {busy ? 'Shortening…' : shown ? 'Shorten Another' : 'Shorten Link'}
          </Button>
          <div className="mt-6">
            <Agreement by="shortening a link" />
          </div>
        </div>
      </form>

      {shown && (
        <section key={shown.slug} aria-label="Your short link" className="result-pop mt-12 border-t border-line pt-10 text-center">
          <h3 ref={result} tabIndex={-1} className="font-serif text-3xl break-words outline-none sm:text-4xl">
            sinta.li/{shown.slug}
          </h3>
          <p className="mx-auto mt-2 max-w-sm truncate text-muted">Goes to {showUrl(shown.url)}</p>
          <div className="mt-6 mb-10">
            <CopyButton text={shortUrl(shown.slug)} />
          </div>
          <QrMaker quiet text={shortUrl(shown.slug)} name={`sinta-li-${shown.slug}`} alt={`QR code for sinta.li/${shown.slug}`} />
        </section>
      )}
    </>
  );
}
