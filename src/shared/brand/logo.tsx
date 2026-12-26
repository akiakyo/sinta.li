import { INKED_MARK } from './logo-mark';

export const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <g filter="url(#crayon)" dangerouslySetInnerHTML={{ __html: INKED_MARK }} />
  </svg>
);
