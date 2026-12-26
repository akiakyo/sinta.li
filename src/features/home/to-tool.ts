export const toTool = () =>
  document.getElementById('make')?.scrollIntoView({ behavior: document.documentElement.classList.contains('has-motion') ? 'smooth' : 'auto' });
