<script lang="ts">
  import EyeIcon from '@lucide/svelte/icons/eye';
  import EyeOffIcon from '@lucide/svelte/icons/eye-off';
  import * as InputGroup from '@plantaludum/ui/input-group';
  import type { ComponentProps } from 'svelte';

  type Props = Omit<ComponentProps<typeof InputGroup.Input>, 'type' | 'files' | 'ref' | 'value'> & {
    /** Accessible label for the reveal button when the password is hidden. */
    showPasswordLabel: string;
    /** Accessible label for the reveal button when the password is shown. */
    hidePasswordLabel: string;
    /** Tab index for the reveal toggle button. */
    toggleTabindex?: number;
  };

  const { id, showPasswordLabel, hidePasswordLabel, toggleTabindex, ...restProps }: Props = $props();

  let isRevealed = $state(false);
</script>

<InputGroup.Root>
  <InputGroup.Input
    {id}
    type={isRevealed ? 'text' : 'password'}
    {...restProps}
  />
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button
      size="icon-xs"
      tabindex={toggleTabindex}
      aria-label={isRevealed ? hidePasswordLabel : showPasswordLabel}
      aria-controls={id}
      onclick={() => (isRevealed = !isRevealed)}
    >
      {#if isRevealed}
        <EyeOffIcon aria-hidden="true" />
      {:else}
        <EyeIcon aria-hidden="true" />
      {/if}
    </InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
