<script lang="ts">
  import type { UserProfileFormFieldsProps } from '@keycloakify/svelte/login/components/UserProfileFormFieldsProps';
  import { describeFieldsByTheirErrors } from '../field-errors';
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { useState } from '@keycloakify/svelte/tools/useState';
  import { getKcClsx } from 'keycloakify/login/lib/kcClsx';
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

  const { kcClsx } = $derived(
    getKcClsx({
      doUseDefaultCss,
      classes,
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
    use:describeFieldsByTheirErrors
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
