<script lang="ts">
  import type { UserProfileFormFieldsProps } from '@keycloakify/svelte/login/components/UserProfileFormFieldsProps';
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { useState } from '@keycloakify/svelte/tools/useState';
  import { getKcClsx, type ClassKey } from 'keycloakify/login/lib/kcClsx';
  import type { Component } from 'svelte';
  import * as Field from '$lib/components/ui/field/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  import TermsAcceptance from '$lib/components/terms-acceptance.svelte';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  type RegisterProps = PageProps<Extract<KcContext, { pageId: 'register.ftl' }>, I18n> & {
    UserProfileFormFields: Component<UserProfileFormFieldsProps>;
    doMakeUserConfirmPassword: boolean;
  };
  const props: RegisterProps = $props();
  const { kcContext, i18n, doUseDefaultCss, Template, classes, UserProfileFormFields, doMakeUserConfirmPassword } =
    $derived(props);

  // Map Keycloak's class keys to shadcn/Tailwind classes so the dynamic
  // UserProfileFormFields render consistently with the rest of the theme.
  const inputClass =
    'dark:bg-input/30 border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 disabled:bg-input/50 dark:disabled:bg-input/80 h-8 rounded-lg border bg-transparent px-2.5 py-1 text-base transition-colors focus-visible:ring-3 aria-invalid:ring-3 md:text-sm text-foreground placeholder:text-muted-foreground w-full min-w-0 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';

  const shadcnClasses: { [key in ClassKey]?: string } = {
    kcFormGroupClass: 'flex flex-col gap-2',
    kcLabelWrapperClass: 'flex items-center gap-1 text-sm leading-none font-medium',
    kcLabelClass: 'text-sm leading-none font-medium',
    kcInputWrapperClass: 'flex flex-col gap-1.5',
    kcInputClass: inputClass,
    kcInputErrorMessageClass: 'text-destructive text-sm',
    kcInputHelperTextBeforeClass: 'text-muted-foreground text-sm',
    kcInputHelperTextAfterClass: 'text-muted-foreground text-sm',
    kcInputGroup: 'relative flex items-center',
    kcFormPasswordVisibilityButtonClass:
      'text-muted-foreground absolute inset-y-0 right-0 inline-flex items-center px-2',
    kcCheckboxInputClass: 'accent-primary size-4',
    kcInputClassCheckbox: 'flex items-center gap-2',
    kcInputClassCheckboxInput: 'accent-primary size-4',
    kcInputClassCheckboxLabel: 'text-sm',
    kcInputClassRadio: 'flex items-center gap-2',
    kcInputClassRadioInput: 'accent-primary size-4',
    kcInputClassRadioLabel: 'text-sm',
  };

  const { kcClsx } = $derived(
    getKcClsx({
      doUseDefaultCss,
      classes: { ...shadcnClasses, ...classes },
    }),
  );

  const {
    messageHeader,
    url,
    messagesPerField,
    recaptchaRequired,
    recaptchaVisible,
    recaptchaSiteKey,
    recaptchaAction,
    termsAcceptanceRequired,
  } = $derived(kcContext);

  const { msg, msgStr, advancedMsg } = $derived($i18n);

  const [isFormSubmittable, setIsFormSubmittable] = useState(false);
  const [areTermsAccepted, setAreTermsAccepted] = useState(false);
  let htmlFormElement: HTMLFormElement | null = $state(null);

  $effect(() => {
    if (htmlFormElement === null) {
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)['onSubmitRecaptcha'] = () => {
      // @ts-expect-error; form not null
      htmlFormElement.requestSubmit();
    };

    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any)['onSubmitRecaptcha'];
    };
  });
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
  displayMessage={messagesPerField.exists('global')}
  displayRequiredFields={true}
>
  {#snippet headerNode()}
    {#if messageHeader !== undefined}
      {@render advancedMsg(messageHeader)()}
    {:else}
      {@render msg('registerTitle')()}
    {/if}
  {/snippet}

  <form
    id="kc-register-form"
    action={url.registrationAction}
    method="post"
    bind:this={htmlFormElement}
  >
    <Field.Group>
      <UserProfileFormFields
        {kcContext}
        {i18n}
        {kcClsx}
        onIsFormSubmittableValueChange={setIsFormSubmittable}
        {doMakeUserConfirmPassword}
      />

      {#if termsAcceptanceRequired}
        <TermsAcceptance
          {i18n}
          {messagesPerField}
          areTermsAccepted={$areTermsAccepted}
          onAreTermsAcceptedValueChange={setAreTermsAccepted}
        />
      {/if}

      {#if recaptchaRequired && (recaptchaVisible || recaptchaAction === undefined)}
        <div class="flex justify-center">
          <div
            class="g-recaptcha"
            data-size="compact"
            data-sitekey={recaptchaSiteKey}
            data-action={recaptchaAction}
          ></div>
        </div>
      {/if}

      <div class="flex flex-col gap-4">
        <div id="kc-form-buttons">
          {#if recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined}
            <Button
              type="submit"
              size="lg"
              class="g-recaptcha w-full"
              data-sitekey={recaptchaSiteKey}
              data-callback="onSubmitRecaptcha"
              data-action={recaptchaAction}
            >
              {@render msg('doRegister')()}
            </Button>
          {:else}
            <Button
              type="submit"
              size="lg"
              class="w-full"
              disabled={!$isFormSubmittable || (termsAcceptanceRequired && !$areTermsAccepted)}
            >
              {msgStr('doRegister')}
            </Button>
          {/if}
        </div>

        <div
          id="kc-form-options"
          class="text-muted-foreground text-center text-sm"
        >
          <a
            href={url.loginUrl}
            class="text-primary font-medium underline-offset-4 hover:underline"
          >
            {@render msg('backToLogin')()}
          </a>
        </div>
      </div>
    </Field.Group>
  </form>
</Template>
