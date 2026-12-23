<script lang="ts">
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { kcSanitize } from 'keycloakify/lib/kcSanitize';
  import * as Field from '$lib/components/ui/field/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  import { Checkbox } from '$lib/components/ui/checkbox/index.js';
  import PasswordInput from '$lib/components/password-input.svelte';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  const {
    kcContext,
    i18n,
    doUseDefaultCss,
    Template,
    classes,
  }: PageProps<Extract<KcContext, { pageId: 'login-update-password.ftl' }>, I18n> = $props();

  const { url, messagesPerField, isAppInitiatedAction } = $derived(kcContext);

  const { msg, msgStr } = $derived($i18n);

  const hasPasswordError = $derived(messagesPerField.existsError('password'));
  const hasConfirmError = $derived(messagesPerField.existsError('password-confirm'));

  let logoutOtherSessions = $state(true);
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
  displayMessage={!messagesPerField.existsError('password', 'password-confirm')}
>
  {#snippet headerNode()}
    {@render msg('updatePasswordTitle')()}
  {/snippet}

  <form
    id="kc-passwd-update-form"
    action={url.loginAction}
    method="post"
  >
    <Field.Group>
      <Field.Field data-invalid={hasPasswordError ? 'true' : undefined}>
        <Field.Label for="password-new">
          {@render msg('passwordNew')()}
        </Field.Label>
        <PasswordInput
          id="password-new"
          name="password-new"
          autofocus
          autocomplete="new-password"
          aria-invalid={hasPasswordError}
          aria-describedby={hasPasswordError ? 'input-error-password' : undefined}
          showPasswordLabel={msgStr('showPassword')}
          hidePasswordLabel={msgStr('hidePassword')}
        />
        {#if hasPasswordError}
          <Field.Error id="input-error-password">{@html kcSanitize(messagesPerField.get('password'))}</Field.Error>
        {/if}
      </Field.Field>

      <Field.Field data-invalid={hasConfirmError ? 'true' : undefined}>
        <Field.Label for="password-confirm">
          {@render msg('passwordConfirm')()}
        </Field.Label>
        <PasswordInput
          id="password-confirm"
          name="password-confirm"
          autocomplete="new-password"
          aria-invalid={hasConfirmError}
          aria-describedby={hasConfirmError ? 'input-error-password-confirm' : undefined}
          showPasswordLabel={msgStr('showPassword')}
          hidePasswordLabel={msgStr('hidePassword')}
        />
        {#if hasConfirmError}
          <Field.Error id="input-error-password-confirm"
            >{@html kcSanitize(messagesPerField.get('password-confirm'))}</Field.Error
          >
        {/if}
      </Field.Field>

      <div id="kc-form-options">
        <Field.Field
          orientation="horizontal"
          class="w-auto"
        >
          <Checkbox
            id="logout-sessions"
            name="logout-sessions"
            value="on"
            bind:checked={logoutOtherSessions}
          />
          <Field.Label
            for="logout-sessions"
            class="font-normal"
          >
            {@render msg('logoutOtherSessions')()}
          </Field.Label>
        </Field.Field>
      </div>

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
