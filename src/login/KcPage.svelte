<script lang="ts">
  import Template from './Template.svelte';
  import UserProfileFormFields from '@keycloakify/svelte/login/components/UserProfileFormFields.svelte';
  import type { KcContext } from 'keycloakify/login/KcContext';
  import { untrack, type Component } from 'svelte';
  import { classes } from './classes';
  import { useI18n } from './i18n';

  const { kcContext }: { kcContext: KcContext } = $props();

  const { i18n } = useI18n({
    kcContext: untrack(() => kcContext),
  });

  const doMakeUserConfirmPassword = true;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page = async (): Promise<{ default?: Component<any> }> => {
    switch (kcContext.pageId) {
      case 'login.ftl':
        return import('./pages/Login.svelte');
      case 'register.ftl':
        return import('./pages/Register.svelte');
      case 'login-update-profile.ftl':
        return import('./pages/LoginUpdateProfile.svelte');
      case 'login-update-password.ftl':
        return import('./pages/LoginUpdatePassword.svelte');
      case 'delete-account-confirm.ftl':
        return import('./pages/DeleteAccountConfirm.svelte');
      case 'info.ftl':
        return import('./pages/Info.svelte');
      default:
        return import('@keycloakify/svelte/login/DefaultPage.svelte');
    }
  };
</script>

{#await page() then { default: Page }}
  <Page
    {kcContext}
    {i18n}
    {classes}
    {Template}
    {UserProfileFormFields}
    doUseDefaultCss={false}
    {doMakeUserConfirmPassword}
  ></Page>
{/await}
