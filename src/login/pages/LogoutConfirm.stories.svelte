<script
  context="module"
  lang="ts"
>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { KcPageStoryProps } from '../KcPageStory';
  import KcPageStory from '../KcPageStory.svelte';

  const args: KcPageStoryProps = { pageId: 'logout-confirm.ftl' };
  const { Story } = defineMeta({
    title: 'login/logout-confirm.ftl',
    component: KcPageStory,
    args: args,
  });
</script>

<Story name="Default" />

<Story
  name="WithLinkBack"
  args={{
    ...args,
    kcContext: {
      client: { baseUrl: 'https://example.org/app' },
      logoutConfirm: { code: 'mock-session-code', skipLink: false },
    },
  }}
/>
