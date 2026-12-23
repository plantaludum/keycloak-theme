// Keycloakify loads this file in the <head> of every page, before the styles and before the
// application. It sets the colors before the first paint, so that a dark page never shows a light
// background while it loads.
//
// The rule is the one of src/login/color-scheme.svelte.ts, which runs later and drives the button:
// the stored choice wins, else the device preference. The two files share the storage key and the
// stored values. Change them together.
(function () {
  var stored = null;
  try {
    stored = window.localStorage.getItem('plantaludum-color-scheme');
  } catch {
    // A browser that refuses storage follows the device preference.
  }
  var deviceIsDark = window.matchMedia !== undefined && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var isDark = stored === 'dark' || (stored !== 'light' && deviceIsDark);
  document.documentElement.classList.toggle('dark', isDark);
  // The browser paints its own dark canvas and controls until the stylesheet is there.
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
})();
