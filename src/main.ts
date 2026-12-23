import './app.css';
import { mount } from 'svelte';
import KcPage from './kc.gen.svelte';

// The following block can be uncommented to test a specific page with `npm run dev`
// Don't forget to comment back or your bundle size will increase
/*
import { getKcContextMock } from './login/KcPageStory';

if (import.meta.env.DEV) {
  window.kcContext = getKcContextMock({
    pageId: 'login.ftl',
    overrides: {},
  });
}
*/

let app;
if (window.kcContext) {
  app = mount(KcPage, {
    target: document.getElementById('kc-root')!,
    // No Fallback: while the page loads, the background already has the colors of the page, and a
    // loading screen would flash over it.
    props: { kcContext: window.kcContext },
  });
}
export default app;
