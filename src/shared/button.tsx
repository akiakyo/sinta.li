import type { ButtonHTMLAttributes } from 'react';

const LOOKS = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover px-7',
  secondary: 'bg-soft text-brand hover:bg-brand/20 px-6',
  quiet: 'text-brand underline-offset-4 hover:underline px-3',
  danger: 'bg-danger text-ground px-6',
};

export type Look = keyof typeof LOOKS;
export const buttonClass = (look: Look) =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-full text-base font-semibold transition-colors ${LOOKS[look]}`;

export function Button({ look = 'primary', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { look?: Look }) {
  return <button type="button" {...rest} className={`${buttonClass(look)} aria-busy:cursor-progress aria-busy:opacity-75 ${className}`} />;
}
