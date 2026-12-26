import type { ButtonHTMLAttributes } from 'react';
import './button.css';

const LOOKS = {
  primary: 'art-button bg-brand text-on-brand hover:bg-brand-hover px-7',
  secondary: 'art-button art-secondary bg-(--paper-button) text-ink hover:bg-soft px-6',
  quiet: 'art-quiet press text-brand px-3',
  danger: 'art-button bg-danger text-ground px-6',
};

export type Look = keyof typeof LOOKS;
export const buttonClass = (look: Look) =>
  `inline-flex min-h-12 items-center justify-center gap-2 text-base font-semibold [-webkit-tap-highlight-color:transparent] ${LOOKS[look]}`;

export function Button({ look = 'primary', className = '', children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { look?: Look }) {
  return (
    <button type="button" {...rest} className={`${buttonClass(look)} aria-busy:cursor-progress aria-busy:opacity-75 ${className}`}>
      {look === 'quiet' && typeof children === 'string' ? <span>{children}</span> : children}
    </button>
  );
}
