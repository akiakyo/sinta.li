import { INKED_MARK } from './logo-mark';

export const Logo = ({ className, big }: { className?: string; big?: boolean }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <g filter={big ? 'url(#crayon-big)' : 'url(#crayon)'} dangerouslySetInnerHTML={{ __html: INKED_MARK }} />
  </svg>
);
