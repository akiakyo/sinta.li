import type { ReactNode } from 'react';
import './skeleton.css';

export const Bone = ({ className }: { className: string }) => <span className={`skeleton ${className}`} />;

/** screen readers hear the label instead of the empty shapes */
export const Skeleton = ({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) => (
  <div role="status">
    <span className="sr-only">{label}</span>
    <div aria-hidden="true" className={`skeleton-group ${className}`}>
      {children}
    </div>
  </div>
);
