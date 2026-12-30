<script lang="ts">
  import { useInitialize } from '@keycloakify/svelte/login/Template.useInitialize';
  import type { TemplateProps } from '@keycloakify/svelte/login/TemplateProps';
  import { useSetClassName } from '@keycloakify/svelte/tools/useSetClassName';
  import { kcSanitize } from 'keycloakify/lib/kcSanitize';
  import { onMount, untrack } from 'svelte';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import MoonIcon from '@lucide/svelte/icons/moon';
  import SunIcon from '@lucide/svelte/icons/sun';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
  import CircleXIcon from '@lucide/svelte/icons/circle-x';
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
  import InfoIcon from '@lucide/svelte/icons/info';
  import * as Alert from '@plantaludum/ui/alert';
  import { Button } from '@plantaludum/ui/button';
  import * as Card from '@plantaludum/ui/card';
  import * as DropdownMenu from '@plantaludum/ui/dropdown-menu';
  import { colorScheme } from './color-scheme.svelte';
  import type { I18n } from './i18n';
  import type { KcContext } from './KcContext';

  const {
    displayInfo = false,
    displayMessage = true,
    displayRequiredFields = false,
    headerNode,
    socialProvidersNode = null,
    infoNode = null,
    documentTitle,
    bodyClassName,
    kcContext,
    i18n,
    doUseDefaultCss,
    children,
  }: TemplateProps<KcContext, I18n> = $props();

  const { msgStr, currentLanguage, enabledLanguages } = $derived($i18n);

  const { realm, auth, url, message, isAppInitiatedAction } = $derived(kcContext);

  const colorSchemeLabel = $derived(
    msgStr(colorScheme.current === 'dark' ? 'switchToLightColors' : 'switchToDarkColors'),
  );

  const showAttemptedUsername = $derived(auth !== undefined && auth.showUsername && !auth.showResetCredentials);

  onMount(() => {
    document.title = documentTitle ?? untrack(() => msgStr('loginTitle', kcContext.realm.displayName));
  });

  useSetClassName({
    qualifiedName: 'body',
    className: untrack(() => bodyClassName ?? ''),
  });

  const { isReadyToRender } = useInitialize({
    kcContext: untrack(() => kcContext),
    doUseDefaultCss: untrack(() => doUseDefaultCss),
  });
</script>

{#snippet pageTitle()}
  {#if !showAttemptedUsername}
    <Card.Title
      id="kc-page-title"
      role="heading"
      aria-level={1}
    >
      {@render headerNode?.()}
    </Card.Title>
  {:else}
    <div
      id="kc-username"
      class="flex min-w-0 items-center justify-center gap-2 text-sm"
    >
      <span
        id="kc-attempted-username"
        class="min-w-0 break-all">{auth?.attemptedUsername}</span
      >
      <a
        id="reset-login"
        href={url.loginRestartFlowUrl}
        aria-label={msgStr('restartLoginTooltip')}
        title={msgStr('restartLoginTooltip')}
        class="text-muted-foreground hover:text-foreground"
      >
        <RotateCcwIcon class="size-4" />
      </a>
    </div>
  {/if}
{/snippet}

{#if $isReadyToRender}
  <div class="bg-card sm:bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-4 sm:p-6">
    <div class="flex w-full max-w-sm flex-col gap-6">
      <div
        id="kc-header"
        class="flex flex-col items-center gap-2 text-center"
      >
        <div
          id="kc-header-wrapper"
          class="text-xl font-semibold tracking-tight"
        >
          {msgStr('loginTitleHtml', realm.displayNameHtml)}
        </div>
      </div>

      <Card.Root class="rounded-none ring-0 sm:rounded-xl sm:ring-1">
        <Card.Header>
          <Card.Action class="flex items-center gap-1">
            {#if enabledLanguages.length > 1}
              <DropdownMenu.Root>
                <DropdownMenu.Trigger
                  id="kc-current-locale-link"
                  tabindex={1}
                  aria-label={msgStr('languages')}
                >
                  {#snippet child({ props })}
                    <Button
                      {...props}
                      variant="ghost"
                      size="sm"
                    >
                      <GlobeIcon />
                      {currentLanguage.label}
                      <ChevronDownIcon class="text-muted-foreground" />
                    </Button>
                  {/snippet}
                </DropdownMenu.Trigger>
                <DropdownMenu.Content
                  id="language-switch1"
                  align="end"
                >
                  {#each enabledLanguages as enabledLanguage, i (enabledLanguage.languageTag)}
                    {@const { label, href } = enabledLanguage}
                    <DropdownMenu.Item>
                      {#snippet child({ props })}
                        <a
                          {...props}
                          id={`language-${i + 1}`}
                          {href}
                        >
                          {label}
                        </a>
                      {/snippet}
                    </DropdownMenu.Item>
                  {/each}
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            {/if}
            <!-- tabindex 1 keeps the button next to the language menu in the tab order: several
                 pages number their fields from 2. -->
            <Button
              id="kc-color-scheme"
              variant="ghost"
              size="icon-sm"
              tabindex={1}
              aria-label={colorSchemeLabel}
              title={colorSchemeLabel}
              onclick={() => colorScheme.toggle()}
            >
              {#if colorScheme.current === 'dark'}
                <SunIcon aria-hidden="true" />
              {:else}
                <MoonIcon aria-hidden="true" />
              {/if}
            </Button>
          </Card.Action>

          {#if displayRequiredFields}
            {@render pageTitle()}
            <div class="text-muted-foreground text-sm flex gap-1 items-center">
              <span class="text-destructive"> * </span>
              {msgStr('requiredFields')}
            </div>
          {:else}
            {@render pageTitle()}
          {/if}
        </Card.Header>

        <Card.Content>
          <div id="kc-content">
            <div id="kc-content-wrapper">
              <!-- App-initiated actions should not see warning messages about the need to complete the action during login. -->
              {#if displayMessage && message !== undefined && (message.type !== 'warning' || !isAppInitiatedAction)}
                <Alert.Root
                  variant={message.type === 'error' ? 'destructive' : 'default'}
                  class="mb-4"
                >
                  {#if message.type === 'success'}
                    <CircleCheckIcon />
                  {:else if message.type === 'warning'}
                    <TriangleAlertIcon />
                  {:else if message.type === 'error'}
                    <CircleXIcon />
                  {:else if message.type === 'info'}
                    <InfoIcon />
                  {/if}
                  <Alert.Description>{@html kcSanitize(message.summary)}</Alert.Description>
                </Alert.Root>
              {/if}

              {@render children?.()}

              {#if auth !== undefined && auth.showTryAnotherWayLink}
                <form
                  id="kc-select-try-another-way-form"
                  action={url.loginAction}
                  method="post"
                  class="mt-4 text-center"
                >
                  <input
                    type="hidden"
                    name="tryAnotherWay"
                    value="on"
                  />
                  <!-- svelte-ignore a11y_invalid_attribute -->
                  <a
                    href="#"
                    id="try-another-way"
                    class="text-primary text-sm font-medium underline-offset-4 hover:underline"
                    onclick={() => {
                      document.forms['kc-select-try-another-way-form' as never].requestSubmit();
                      return false;
                    }}
                  >
                    {msgStr('doTryAnotherWay')}
                  </a>
                </form>
              {/if}

              {@render socialProvidersNode?.()}
            </div>
          </div>
        </Card.Content>

        {#if displayInfo}
          <Card.Footer class="justify-center sm:bg-none bg-muted/50">
            <div id="kc-info">
              <div id="kc-info-wrapper">
                {@render infoNode?.()}
              </div>
            </div>
          </Card.Footer>
        {/if}
      </Card.Root>
    </div>
  </div>
{/if}
