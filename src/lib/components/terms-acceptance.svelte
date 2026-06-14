<script lang="ts">
  import { kcSanitize } from 'keycloakify/lib/kcSanitize';
  import type { Readable } from 'svelte/store';
  import * as Field from '$lib/components/ui/field/index.js';
  import { Checkbox } from '$lib/components/ui/checkbox/index.js';
  import type { I18n } from '../../login/i18n';
  import type { KcContext } from '../../login/KcContext';

  type Props = {
    i18n: Readable<I18n>;
    messagesPerField: Pick<KcContext['messagesPerField'], 'existsError' | 'get'>;
    areTermsAccepted: boolean;
    onAreTermsAcceptedValueChange: (areTermsAccepted: boolean) => void;
  };

  const { i18n, messagesPerField, areTermsAccepted, onAreTermsAcceptedValueChange }: Props = $props();

  const { msg } = $derived($i18n);

  const hasError = $derived(messagesPerField.existsError('termsAccepted'));
</script>

<div class="flex flex-col gap-3">
  <div class="text-sm">
    {@render msg('termsTitle')()}
    <div
      id="kc-registration-terms-text"
      class="text-muted-foreground mt-1"
    >
      {@render msg('termsText')()}
    </div>
  </div>

  <Field.Field
    orientation="horizontal"
    class="w-auto"
    data-invalid={hasError ? 'true' : undefined}
  >
    <Checkbox
      id="termsAccepted"
      name="termsAccepted"
      checked={areTermsAccepted}
      onCheckedChange={(value) => onAreTermsAcceptedValueChange(value === true)}
      aria-invalid={hasError}
    />
    <Field.Label
      for="termsAccepted"
      class="font-normal"
    >
      {@render msg('acceptTerms')()}
    </Field.Label>
  </Field.Field>

  {#if hasError}
    <span
      id="input-error-terms-accepted"
      class="text-destructive text-sm"
      aria-live="polite">{@html kcSanitize(messagesPerField.get('termsAccepted'))}</span
    >
  {/if}
</div>
