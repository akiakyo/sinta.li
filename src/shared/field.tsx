import type { InputHTMLAttributes, Ref } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  optional?: boolean;
  prefix?: string;
  hint?: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Field({ id, label, optional, prefix, hint, error, ref, ...input }: Props) {
  const note = error ?? hint;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block px-4 font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <div
        className={`${error ? 'shake ' : ''}flex min-h-13 items-center rounded-full border bg-field px-4 focus-within:outline-3 focus-within:outline-offset-2 ${
          error ? 'border-danger focus-within:outline-danger' : 'border-edge focus-within:outline-brand'
        }`}
      >
        {prefix && <span className="text-muted">{prefix}</span>}
        <input
          {...input}
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className="min-h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted/80"
        />
      </div>
      {note && (
        <p id={`${id}-note`} role={error ? 'alert' : undefined} className={`mt-2 px-4 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  );
}
