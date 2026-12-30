<script lang="ts">
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { useState } from '@keycloakify/svelte/tools/useState';
  import { kcSanitize } from 'keycloakify/lib/kcSanitize';
  import { untrack } from 'svelte';
  import { Button } from '@plantaludum/ui/button';
  import { Checkbox } from '@plantaludum/ui/checkbox';
  import * as Field from '@plantaludum/ui/field';
  import { Input } from '@plantaludum/ui/input';
  import PasswordInput from '../components/PasswordInput.svelte';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  const {
    kcContext,
    i18n,
    doUseDefaultCss,
    Template,
    classes,
  }: PageProps<Extract<KcContext, { pageId: 'login.ftl' }>, I18n> = $props();

  const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField } =
    $derived(kcContext);

  const { msg, msgStr } = $derived($i18n);

  const hasError = $derived(messagesPerField.existsError('username', 'password'));
  const errorMessage = $derived(kcSanitize(messagesPerField.getFirstError('username', 'password')));

  const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

  let rememberMe = $state(untrack(() => !!login.rememberMe));
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
  displayMessage={!hasError}
  displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
>
  {#snippet headerNode()}
    {@render msg('loginAccountTitle')()}
  {/snippet}

  {#snippet infoNode()}
    <div id="kc-registration-container">
      <div
        id="kc-registration"
        class="text-muted-foreground text-center text-sm"
      >
        <span>
          {@render msg('noAccount')()}&nbsp;
          <a
            tabindex={8}
            href={url.registrationUrl}
            class="text-primary font-medium underline-offset-4 hover:underline"
          >
            {@render msg('doRegister')()}
          </a>
        </span>
      </div>
    </div>
  {/snippet}

  {#snippet socialProvidersNode()}
    {@const providers = social?.providers}
    {#if realm.password && !!providers && !!providers.length}
      <div
        id="kc-social-providers"
        class="mt-6"
      >
        <!-- The library paints the text on the page background, and this one is on a card. -->
        <Field.Separator class="*:data-[slot=field-separator-content]:bg-card">
          {@render msg('identity-provider-login-label')()}
        </Field.Separator>
        <ul class={['mt-4 gap-2', providers.length > 3 ? 'grid grid-cols-2' : 'flex flex-col']}>
          {#each providers as p (p.providerId)}
            <li class="contents">
              <Button
                id={`social-${p.alias}`}
                href={p.loginUrl}
                variant="outline"
                class="w-full px-2"
              >
                {#if p.iconClasses}
                  <i
                    class={p.iconClasses}
                    aria-hidden="true"
                  ></i>
                {/if}
                <span class="truncate">{@html kcSanitize(p.displayName)}</span>
              </Button>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  {/snippet}

  <div id="kc-form">
    <div id="kc-form-wrapper">
      {#if realm.password}
        <form
          id="kc-form-login"
          onsubmit={() => {
            setIsLoginButtonDisabled(true);
            return true;
          }}
          action={url.loginAction}
          method="post"
        >
          <Field.Group>
            {#if !usernameHidden}
              <Field.Field data-invalid={hasError ? 'true' : undefined}>
                <Field.Label for="username">
                  {@render (!realm.loginWithEmailAllowed
                    ? msg('username')
                    : !realm.registrationEmailAsUsername
                      ? msg('usernameOrEmail')
                      : msg('email'))()}
                </Field.Label>
                <Input
                  tabindex={2}
                  id="username"
                  name="username"
                  value={login.username ?? ''}
                  type="text"
                  autofocus
                  autocomplete="username"
                  aria-invalid={hasError}
                  aria-describedby={hasError ? 'input-error' : undefined}
                />
                {#if hasError}
                  <Field.Error
                    id="input-error"
                    aria-live="polite">{@html errorMessage}</Field.Error
                  >
                {/if}
              </Field.Field>
            {/if}

            <Field.Field data-invalid={hasError ? 'true' : undefined}>
              <Field.Label for="password">
                {@render msg('password')()}
              </Field.Label>
              <PasswordInput
                tabindex={3}
                toggleTabindex={4}
                id="password"
                name="password"
                autocomplete="current-password"
                aria-invalid={hasError}
                aria-describedby={hasError ? 'input-error' : undefined}
                showPasswordLabel={msgStr('showPassword')}
                hidePasswordLabel={msgStr('hidePassword')}
              />
              {#if usernameHidden && hasError}
                <Field.Error
                  id="input-error"
                  aria-live="polite">{@html errorMessage}</Field.Error
                >
              {/if}
            </Field.Field>

            <div
              id="kc-form-options"
              class="flex items-center justify-between gap-2"
            >
              {#if realm.rememberMe && !usernameHidden}
                <Field.Field
                  orientation="horizontal"
                  class="w-auto"
                >
                  <Checkbox
                    id="rememberMe"
                    name="rememberMe"
                    tabindex={5}
                    bind:checked={rememberMe}
                  />
                  <Field.Label
                    for="rememberMe"
                    class="font-normal"
                  >
                    {@render msg('rememberMe')()}
                  </Field.Label>
                </Field.Field>
              {:else}
                <span></span>
              {/if}
              {#if realm.resetPasswordAllowed}
                <a
                  tabindex={6}
                  href={url.loginResetCredentialsUrl}
                  class="text-primary text-sm font-medium underline-offset-4 hover:underline"
                >
                  {@render msg('doForgotPassword')()}
                </a>
              {/if}
            </div>

            <div id="kc-form-buttons">
              <input
                type="hidden"
                id="id-hidden-input"
                name="credentialId"
                value={auth.selectedCredential}
              />
              <Button
                tabindex={7}
                disabled={$isLoginButtonDisabled}
                class="w-full"
                size="lg"
                name="login"
                id="kc-login"
                type="submit"
              >
                {msgStr('doLogIn')}
              </Button>
            </div>
          </Field.Group>
        </form>
      {/if}
    </div>
  </div>
</Template>
