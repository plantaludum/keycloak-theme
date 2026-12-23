export type ColorScheme = 'light' | 'dark';

/**
 * Shared with `public/keycloak-theme/login/early-color-scheme.js`, which applies the same rule
 * before the first paint. Change the key and the stored values in both files together.
 */
const STORAGE_KEY = 'plantaludum-color-scheme';

const deviceQuery = window.matchMedia('(prefers-color-scheme: dark)');

function readStoredChoice(): ColorScheme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

/** `null` removes the choice, which means "follow the device". */
function storeChoice(scheme: ColorScheme | null) {
  try {
    if (scheme === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, scheme);
    }
  } catch {
    // The browser refuses storage: the choice lasts as long as the page.
  }
}

let devicePreference: ColorScheme = $state(deviceQuery.matches ? 'dark' : 'light');
let choice: ColorScheme | null = $state(readStoredChoice());

function apply() {
  const scheme = choice ?? devicePreference;
  document.documentElement.classList.toggle('dark', scheme === 'dark');
  document.documentElement.style.colorScheme = scheme;
}

deviceQuery.addEventListener('change', (event) => {
  devicePreference = event.matches ? 'dark' : 'light';
  apply();
});
apply();

export const colorScheme = {
  get current(): ColorScheme {
    return choice ?? devicePreference;
  },

  /**
   * Shows a color scheme without storing it. A scheme equal to the device preference is not a
   * choice: the page then follows the device again when its preference changes.
   */
  show(scheme: ColorScheme) {
    choice = scheme === devicePreference ? null : scheme;
    apply();
  },

  toggle() {
    this.show(this.current === 'dark' ? 'light' : 'dark');
    storeChoice(choice);
  },
};
