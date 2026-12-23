<script
  context="module"
  lang="ts"
>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { KcPageStoryProps } from '../KcPageStory';
  import KcPageStory from '../KcPageStory.svelte';

  const args: KcPageStoryProps = { pageId: 'info.ftl' };
  const { Story } = defineMeta({
    title: 'login/info.ftl',
    component: KcPageStory,
    args: args,
  });
</script>

<Story
  name="DeletionWithoutLink"
  args={{
    ...args,
    kcContext: {
      messageHeader: undefined,
      message: { summary: 'Your account is deleted.' },
      requiredActions: undefined,
      pageRedirectUri: undefined,
      actionUri: undefined,
      client: { baseUrl: undefined },
    },
  }}
/>

<Story
  name="WithLinkToTheApplication"
  args={{
    ...args,
    kcContext: {
      messageHeader: undefined,
      message: { summary: 'Your account is deleted.' },
      requiredActions: undefined,
      pageRedirectUri: undefined,
      actionUri: undefined,
      client: { baseUrl: 'org.plantaludum.mobileapp:/oauth2redirect' },
    },
  }}
/>

<Story
  name="WithActionToGoOnWith"
  args={{
    ...args,
    kcContext: {
      messageHeader: 'Confirm the change',
      message: { summary: 'Confirm that the address instelce@example.org is yours.' },
      requiredActions: undefined,
      pageRedirectUri: undefined,
      actionUri: 'https://example.org/action',
      client: { baseUrl: undefined },
    },
  }}
/>

<Story
  name="WithRequiredActions"
  args={{
    ...args,
    kcContext: {
      messageHeader: 'Update your account',
      message: { summary: 'Perform the following actions:' },
      requiredActions: ['UPDATE_PASSWORD', 'VERIFY_EMAIL'],
      pageRedirectUri: undefined,
      actionUri: 'https://example.org/action',
      client: { baseUrl: undefined },
    },
  }}
/>
