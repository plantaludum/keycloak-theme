import type { Preview } from '@storybook/svelte';
import '../src/app.css';
import { colorScheme, type ColorScheme } from '../src/login/color-scheme.svelte';
import { storyLanguageTag } from '../src/login/KcPageStory';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // One story per state is enough: the toolbar shows it in each language and in each color scheme.
  globalTypes: {
    locale: {
      description: 'Language of the page',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'fr', title: 'Français' },
        ],
        dynamicTitle: true,
      },
    },
    colorScheme: {
      description: 'Colors of the page',
      toolbar: {
        title: 'Colors',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light colors' },
          { value: 'dark', title: 'Dark colors' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: 'en',
    colorScheme: 'light',
  },
  decorators: [
    (story, context) => {
      // Storybook calls a decorator while Svelte computes a derived value, where a state change is
      // an error. The microtask applies the toolbar values right after that computation.
      queueMicrotask(() => {
        storyLanguageTag.set(context.globals.locale as 'en' | 'fr');
        colorScheme.show(context.globals.colorScheme as ColorScheme);
      });
      return story();
    },
  ],
};

export default preview;
