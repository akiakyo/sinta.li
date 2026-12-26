import type { InputHTMLAttributes, ReactNode, Ref } from 'react';
import './field.css';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  optional?: boolean;
  prefix?: string;
  /** a small button at the end of the field */
  end?: ReactNode;
  hint?: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Field({ id, label, optional, prefix, end, hint, error, ref, ...input }: Props) {
  const note = error ?? hint;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <div
        data-error={error ? '' : undefined}
        className={`art-field flex items-center ${error ? 'shake' : ''}`}
      >
        {prefix && <span className="field-prefix px-3 font-semibold sm:px-4">{prefix}</span>}
        <input
          {...input}
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className="min-h-13 w-full min-w-0 bg-transparent px-3 text-base text-ellipsis sm:px-4 outline-none placeholder:text-muted/80"
        />
        {end}
      </div>
      {note && (
        <p id={`${id}-note`} role={error ? 'alert' : undefined} className={`mt-2 text-sm ${error ? 'text-danger' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  );
}
