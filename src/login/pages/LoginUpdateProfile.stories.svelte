<script
  context="module"
  lang="ts"
>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import type { KcPageStoryProps } from '../KcPageStory';
  import KcPageStory from '../KcPageStory.svelte';

  const args: KcPageStoryProps = { pageId: 'login-update-profile.ftl' };

  // The mock of Keycloakify only accepts an address that ends with gmail.com. Without this, the
  // main button of every story stays disabled.
  const withoutMockPattern = { pattern: undefined };
  const { Story } = defineMeta({
    title: 'login/login-update-profile.ftl',
    component: KcPageStory,
    args: args,
  });
</script>

<Story
  name="FromTheApp"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: true,
      profile: {
        attributesByName: {
          username: { value: 'instelce' },
          email: { value: 'instelce@example.org', validators: withoutMockPattern },
          firstName: { value: 'Ines' },
          lastName: { value: 'Telce' },
        },
      },
    },
  }}
/>

<Story
  name="RequiredByTheServer"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: false,
      profile: {
        attributesByName: {
          username: { value: 'instelce' },
          email: { value: 'instelce@example.org', validators: withoutMockPattern },
          firstName: { value: '' },
          lastName: { value: '' },
        },
      },
    },
  }}
/>

<Story
  name="WithUsernameTaken"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: true,
      profile: {
        attributesByName: {
          username: { value: 'taken' },
          email: { value: 'instelce@example.org', validators: withoutMockPattern },
          firstName: { value: 'Ines' },
          lastName: { value: 'Telce' },
        },
      },
      messagesPerField: {
        // The other functions of messagesPerField derive from these two.
        existsError: (fieldName: string, ...otherFieldNames: string[]) =>
          [fieldName, ...otherFieldNames].includes('username'),
        get: (fieldName: string) => (fieldName === 'username' ? 'Username already exists.' : ''),
      },
    },
  }}
/>

<Story
  name="WithInvalidEmail"
  args={{
    ...args,
    kcContext: {
      isAppInitiatedAction: true,
      profile: {
        attributesByName: {
          username: { value: 'instelce' },
          email: { value: 'not-an-address', validators: withoutMockPattern },
          firstName: { value: 'Ines' },
          lastName: { value: 'Telce' },
        },
      },
      messagesPerField: {
        existsError: (fieldName: string, ...otherFieldNames: string[]) =>
          [fieldName, ...otherFieldNames].includes('email'),
        get: (fieldName: string) => (fieldName === 'email' ? 'Invalid email address.' : ''),
      },
    },
  }}
/>
