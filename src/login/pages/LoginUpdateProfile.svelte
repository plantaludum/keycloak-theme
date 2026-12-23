<script lang="ts">
  import type { UserProfileFormFieldsProps } from '@keycloakify/svelte/login/components/UserProfileFormFieldsProps';
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { useState } from '@keycloakify/svelte/tools/useState';
  import { getKcClsx } from 'keycloakify/login/lib/kcClsx';
  import type { Component } from 'svelte';
  import * as Field from '$lib/components/ui/field/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  import { describeFieldsByTheirErrors } from '../field-errors';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  type LoginUpdateProfileProps = PageProps<Extract<KcContext, { pageId: 'login-update-profile.ftl' }>, I18n> & {
    UserProfileFormFields: Component<UserProfileFormFieldsProps>;
    doMakeUserConfirmPassword: boolean;
  };
  const props: LoginUpdateProfileProps = $props();
  const { kcContext, i18n, doUseDefaultCss, Template, classes, UserProfileFormFields, doMakeUserConfirmPassword } =
    $derived(props);

  const { kcClsx } = $derived(getKcClsx({ doUseDefaultCss, classes }));

  const { messagesPerField, url, isAppInitiatedAction } = $derived(kcContext);

  const { msg, msgStr } = $derived($i18n);

  const [isFormSubmittable, setIsFormSubmittable] = useState(false);
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
  displayRequiredFields={true}
  displayMessage={messagesPerField.exists('global')}
>
  {#snippet headerNode()}
    {@render msg('loginProfileTitle')()}
  {/snippet}

  <form
    id="kc-update-profile-form"
    action={url.loginAction}
    method="post"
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

      <!-- The main button comes first in the document: the Enter key activates the first submit
           button of a form, and it must save, not cancel. -->
      <div
        id="kc-form-buttons"
        class="flex flex-col gap-2"
      >
        <Button
          type="submit"
          size="lg"
          class="w-full"
          disabled={!$isFormSubmittable}
        >
          {msgStr('doSave')}
        </Button>
        {#if isAppInitiatedAction}
          <Button
            type="submit"
            variant="outline"
            size="lg"
            class="w-full"
            name="cancel-aia"
            value="true"
            formnovalidate
          >
            {msgStr('doCancel')}
          </Button>
        {/if}
      </div>
    </Field.Group>
  </form>
</Template>
