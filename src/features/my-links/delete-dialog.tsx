import { useEffect, useRef, useState } from 'react';
import { api, ApiError } from '../../shared/api';
import { Button } from '../../shared/button';
import { forgetLink, type SavedLink } from './saved-links';

export function DeleteDialog({ link, onClose }: { link: SavedLink; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => dialog.current?.showModal(), []);

  const remove = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await api(`/links/${link.slug}`, { method: 'DELETE', key: link.key });
    } catch (err) {
      // 404 means it is already gone, which is what was asked for
      if ((err as ApiError).status !== 404) {
        setError((err as Error).message);
        setBusy(false);
        return;
      }
    }
    onClose();
    forgetLink(link.slug);
  };

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="delete-title" className="m-auto w-[min(26rem,calc(100%-2.5rem))] overscroll-contain rounded-3xl border border-line bg-ground p-6 text-ink backdrop:bg-black/60">
      <h2 id="delete-title" className="font-serif text-2xl break-words">
        Delete sinta.li/{link.slug}?
      </h2>
      <p className="mt-3 text-muted">The link and any printed QR code for it will stop working. This can’t be undone.</p>
      {error && (
        <p role="alert" className="mt-3 text-danger">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-3">
        <Button look="quiet" onClick={() => dialog.current?.close()}>
          Cancel
        </Button>
        <Button look="danger" aria-busy={busy} onClick={remove}>
          {busy ? 'Deleting…' : 'Delete'}
        </Button>
      </div>
    </dialog>
  );
}
