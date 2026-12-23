<script lang="ts">
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import { kcSanitize } from 'keycloakify/lib/kcSanitize';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  const {
    kcContext,
    i18n,
    doUseDefaultCss,
    Template,
    classes,
  }: PageProps<Extract<KcContext, { pageId: 'info.ftl' }>, I18n> = $props();

  const { advancedMsgStr, msg, msgStr } = $derived($i18n);

  const { messageHeader, message, requiredActions, skipLink, pageRedirectUri, actionUri, client } = $derived(kcContext);

  // Keycloak gives no identifier of the flow that ends on this page, only links. The order is the
  // one of the info page of Keycloak.
  const link = $derived.by(() => {
    if (skipLink) {
      return undefined;
    }
    if (pageRedirectUri) {
      return { href: pageRedirectUri, label: 'backToApplication' } as const;
    }
    if (actionUri) {
      return { href: actionUri, label: 'proceedWithAction' } as const;
    }
    if (client.baseUrl) {
      return { href: client.baseUrl, label: 'backToApplication' } as const;
    }
    return undefined;
  });
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
  displayMessage={false}
>
  {#snippet headerNode()}
    <span>{@html kcSanitize(messageHeader ?? message.summary)}</span>
  {/snippet}

  <div
    id="kc-info-message"
    class="flex flex-col gap-4 text-sm"
  >
    <!-- Without a header from the server, the title already is the message. -->
    {#if messageHeader !== undefined || requiredActions}
      <p class="text-sm">{@html kcSanitize(message.summary)}</p>
    {/if}

    {#if requiredActions}
      <ul class="flex list-disc flex-col gap-1 pl-5 font-medium">
        {#each requiredActions as requiredAction (requiredAction)}
          <li>{advancedMsgStr(`requiredAction.${requiredAction}`)}</li>
        {/each}
      </ul>
    {/if}

    {#if link}
      <p class="text-sm">
        <a
          href={link.href}
          class="text-primary font-medium underline-offset-4 hover:underline"
        >
          {@render msg(link.label)()}
        </a>
      </p>
    {:else}
      <p
        id="kc-info-close"
        class="text-muted-foreground"
      >
        {msgStr('closePageToReturn')}
      </p>
    {/if}
  </div>
</Template>
