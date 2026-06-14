<script lang="ts">
  import EyeIcon from '@lucide/svelte/icons/eye';
  import EyeOffIcon from '@lucide/svelte/icons/eye-off';
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { cn, type WithoutChild } from '$lib/utils.js';
  import type { ComponentProps } from 'svelte';

  type Props = WithoutChild<ComponentProps<typeof Input>> & {
    /** Accessible label for the reveal button when the password is hidden. */
    showPasswordLabel?: string;
    /** Accessible label for the reveal button when the password is shown. */
    hidePasswordLabel?: string;
    /** Tab index for the reveal toggle button. */
    toggleTabindex?: number;
  };

  let {
    id,
    class: className,
    showPasswordLabel = 'Show password',
    hidePasswordLabel = 'Hide password',
    toggleTabindex,
    ...restProps
  }: Props = $props();

  let isRevealed = $state(false);
</script>

<div class="relative">
  <Input
    {id}
    type={isRevealed ? 'text' : 'password'}
    class={cn('pr-9', className)}
    {...restProps}
  />
  <Button
    type="button"
    variant="ghost"
    size="icon"
    tabindex={toggleTabindex}
    class="text-muted-foreground absolute inset-y-0 right-0 h-full px-2 hover:bg-transparent"
    aria-label={isRevealed ? hidePasswordLabel : showPasswordLabel}
    aria-controls={id}
    onclick={() => (isRevealed = !isRevealed)}
  >
    {#if isRevealed}
      <EyeOffIcon aria-hidden="true" />
    {:else}
      <EyeIcon aria-hidden="true" />
    {/if}
  </Button>
</div>
