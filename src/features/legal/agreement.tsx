/** the small print under a main button. it opens in a new tab, so nothing typed is lost */
const Policy = ({ to, children }: { to: string; children: string }) => (
  <a href={to} target="_blank" className="font-semibold text-brand hover:text-brand-hover">
    {children}
  </a>
);

export const Agreement = ({ by }: { by: string }) => (
  <p className="text-center text-sm text-balance text-muted">
    By {by}, you agree to our <Policy to="/terms">Terms of Service</Policy>, <Policy to="/privacy">Privacy Policy</Policy> and{' '}
    <Policy to="/cookies">Use of Cookies</Policy>.
  </p>
);
