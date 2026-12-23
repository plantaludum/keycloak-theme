<script
  context="module"
  lang="ts"
>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { KcPageStoryProps } from '../KcPageStory';
  import KcPageStory from '../KcPageStory.svelte';

  const args: KcPageStoryProps = { pageId: 'login-reset-password.ftl' };
  const { Story } = defineMeta({
    title: 'login/login-reset-password.ftl',
    component: KcPageStory,
    args: args,
  });
</script>

<Story name="Default" />

<Story
  name="WithUsernameError"
  args={{
    ...args,
    kcContext: {
      auth: { attemptedUsername: 'invalid_user' },
      messagesPerField: {
        existsError: (fieldName: string) => fieldName === 'username',
        get: (fieldName: string) => (fieldName === 'username' ? 'Invalid username.' : ''),
      },
    },
  }}
/>
