<script lang="ts">
  import type { PageProps } from '@keycloakify/svelte/login/pages/PageProps';
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
  import * as Alert from '@plantaludum/ui/alert';
  import { Button } from '@plantaludum/ui/button';
  import type { I18n } from '../i18n';
  import type { KcContext } from '../KcContext';

  const {
    kcContext,
    i18n,
    doUseDefaultCss,
    Template,
    classes,
  }: PageProps<Extract<KcContext, { pageId: 'delete-account-confirm.ftl' }>, I18n> = $props();

  const { url, triggered_from_aia } = $derived(kcContext);

  const { msg, msgStr } = $derived($i18n);
</script>

<Template
  {kcContext}
  {i18n}
  {doUseDefaultCss}
  {classes}
>
  {#snippet headerNode()}
    {@render msg('deleteAccountConfirm')()}
  {/snippet}

  <form
    id="kc-delete-account-form"
    action={url.loginAction}
    method="post"
    class="flex flex-col gap-5 text-sm"
  >
    <Alert.Root variant="destructive">
      <TriangleAlertIcon aria-hidden="true" />
      <Alert.Description class="font-medium">{@render msg('irreversibleAction')()}</Alert.Description>
    </Alert.Root>

    <div class="flex flex-col gap-2">
      <p class="text-sm">{@render msg('deletingImplies')()}</p>
      <ul class="text-muted-foreground flex list-disc flex-col gap-1 pl-5">
        <li>{@render msg('loggingOutImmediately')()}</li>
        <li>{@render msg('errasingData')()}</li>
      </ul>
    </div>

    <p class="text-sm">{@render msg('finalDeletionConfirmation')()}</p>

    <div
      id="kc-form-buttons"
      class="flex flex-col gap-2"
    >
      <!-- Filled with the error color. The `destructive` variant of the button is only tinted,
           which is too light for the one action of this page that cannot be undone. The bottom
           border is mixed here because `destructive-border` is made for that tinted variant, and is
           lighter than the fill. -->
      <Button
        type="submit"
        size="lg"
        class="bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/90 focus-visible:ring-destructive/50 w-full border-b-[color:color-mix(in_oklab,var(--destructive),black_35%)] focus-visible:shadow-[inset_0_0_0_1px_var(--destructive)]"
      >
        {msgStr('doConfirmDelete')}
      </Button>
      {#if triggered_from_aia}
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
  </form>
</Template>
