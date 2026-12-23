import type { ClassKey } from 'keycloakify/login/lib/kcClsx';
import { buttonVariants } from '$lib/components/ui/button/index.js';

const { base: buttonBase, variants: buttonParts } = buttonVariants;

const inputClass =
  'dark:bg-input/30 border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 disabled:bg-input/50 dark:disabled:bg-input/80 h-8 rounded-lg border bg-transparent px-2.5 py-1 text-base transition-colors focus-visible:ring-3 aria-invalid:ring-3 md:text-sm text-foreground placeholder:text-muted-foreground w-full min-w-0 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';

/**
 * Tailwind classes of the Keycloak class keys. `KcPage.svelte` passes this map to every page, so
 * the pages and components that Keycloakify renders get the look of the pages written here.
 *
 * `kcClsx` joins the classes of several keys without resolving Tailwind conflicts. Two keys used on
 * the same element must therefore never set the same CSS property: `kcButtonClass` holds what every
 * button shares, and the color and the height are in the variant and size keys.
 *
 * An element that the default pages render without a key is styled in `src/app.css`.
 */
export const classes = {
  kcFormClass: 'flex flex-col gap-5',
  kcFormGroupClass: 'flex flex-col gap-2',
  kcLabelWrapperClass: 'flex items-center gap-1 text-sm leading-none font-medium',
  kcLabelClass: 'text-sm leading-none font-medium',
  kcInputWrapperClass: 'flex flex-col gap-1.5',
  kcInputClass: inputClass,
  kcTextareaClass: `${inputClass} h-auto min-h-16`,
  kcInputErrorMessageClass: 'text-destructive text-sm',
  kcInputHelperTextBeforeClass: 'text-muted-foreground text-sm',
  kcInputHelperTextAfterClass: 'text-muted-foreground text-sm',
  kcInputGroup: 'relative flex items-center [&>input]:pr-9',
  kcFormPasswordVisibilityButtonClass:
    'text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 inline-flex cursor-pointer items-center rounded-lg px-2 outline-none focus-visible:ring-3',
  kcFormPasswordVisibilityIconShow: 'icon-eye',
  kcFormPasswordVisibilityIconHide: 'icon-eye-off',
  kcCheckboxInputClass: 'accent-primary size-4',
  kcInputClassCheckbox: 'flex items-center gap-2',
  kcInputClassCheckboxInput: 'accent-primary size-4',
  kcInputClassCheckboxLabel: 'text-sm',
  kcInputClassRadio: 'flex items-center gap-2',
  kcInputClassRadioInput: 'accent-primary size-4',
  kcInputClassRadioLabel: 'text-sm',
  kcFormOptionsClass: 'text-sm empty:hidden',
  kcFormOptionsWrapperClass: 'empty:hidden',
  kcFormButtonsClass: 'flex flex-col gap-2',
  kcButtonClass: `${buttonBase} min-h-8 cursor-pointer px-2.5`,
  kcButtonPrimaryClass: buttonParts.variant.default,
  kcButtonDefaultClass: buttonParts.variant.outline,
  kcButtonSecondaryClass: buttonParts.variant.outline,
  kcButtonLargeClass: 'h-9',
  kcButtonBlockClass: 'w-full',
} satisfies { [key in ClassKey]?: string };
