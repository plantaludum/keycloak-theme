<script
  context="module"
  lang="ts"
>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { KcPageStoryProps } from '../KcPageStory';
  import KcPageStory from '../KcPageStory.svelte';

  const args: KcPageStoryProps = { pageId: 'login-update-password.ftl' };
  const { Story } = defineMeta({
    title: 'login/login-update-password.ftl',
    component: KcPageStory,
    args: args,
  });
</script>

<Story
  name="FromTheApp"
  args={{
    ...args,
    kcContext: { isAppInitiatedAction: true },
  }}
/>

<Story
  name="RequiredByTheServer"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: false,
      message: { type: 'warning', summary: 'You need to change your password to activate your account.' },
    },
  }}
/>

<Story
  name="WithDifferentPasswords"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: true,
      messagesPerField: {
        // The other functions of messagesPerField derive from these two.
        existsError: (fieldName: string, ...otherFieldNames: string[]) =>
          [fieldName, ...otherFieldNames].includes('password-confirm'),
        get: (fieldName: string) => (fieldName === 'password-confirm' ? "Passwords don't match." : ''),
      },
    },
  }}
/>

<Story
  name="WithRefusedPassword"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: true,
      messagesPerField: {
        existsError: (fieldName: string, ...otherFieldNames: string[]) =>
          [fieldName, ...otherFieldNames].includes('password'),
        get: (fieldName: string) => (fieldName === 'password' ? 'Invalid password: minimum length 8.' : ''),
      },
    },
  }}
/>
