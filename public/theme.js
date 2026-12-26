// runs before the page paints, so a saved theme never flashes the other one first
(function () {
  var saved = null;
  try { saved = localStorage.getItem('sinta-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('has-motion');
})();
