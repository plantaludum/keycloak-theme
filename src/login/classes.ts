import type { ClassKey } from 'keycloakify/login/lib/kcClsx';
import { buttonVariants } from '@plantaludum/ui/button';

// The library exports the classes of its button only. These two are copied from `input.svelte` and
// `label.svelte` of @plantaludum/ui: compare them at each update of the package.
const inputClass =
  'border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/50 text-body-base disabled:bg-muted md:text-body-sm focus-visible:ring-ring/50 w-full min-w-0 rounded-lg border px-3 py-1 transition-colors focus-visible:ring-3 focus-visible:outline-hidden disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';
const labelClass = 'text-label-sm select-none';

/**
 * Tailwind classes of the Keycloak class keys. `KcPage.svelte` passes this map to every page, so
 * the pages and components that Keycloakify renders get the look of the pages written here.
 *
 * `kcClsx` joins the classes of several keys without resolving Tailwind conflicts. Two keys used on
 * the same element must therefore never set the same CSS property. The variant keys of the buttons
 * hold the whole button, because the library puts a part of its look in combinations of variants.
 * `kcButtonLargeClass` is empty for that reason: Keycloakify never uses it without a variant.
 * `kcButtonClass` sets the cursor, because the theme of the library does not do it for the
 * `<input type="submit">` of the default pages.
 *
 * An element that the default pages render without a key is styled in `src/app.css`.
 */
export const classes = {
  kcFormClass: 'flex flex-col gap-5',
  kcFormGroupClass: 'flex flex-col gap-2 has-aria-invalid:text-destructive',
  kcLabelWrapperClass: `${labelClass} flex items-center gap-1`,
  kcLabelClass: labelClass,
  kcInputWrapperClass: 'flex flex-col gap-1.5',
  kcInputClass: `${inputClass} h-9`,
  kcTextareaClass: `${inputClass} min-h-16`,
  kcInputErrorMessageClass: 'error-with-icon text-destructive text-sm font-normal',
  kcInputHelperTextBeforeClass: 'text-muted-foreground text-sm',
  kcInputHelperTextAfterClass: 'text-muted-foreground text-sm',
  kcInputGroup: 'relative flex items-center [&>input]:pr-10',
  kcFormPasswordVisibilityButtonClass: `${buttonVariants({ variant: 'ghost', size: 'icon-xs' })} absolute inset-y-0 right-2.25 my-auto`,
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
  kcButtonClass: 'cursor-pointer',
  kcButtonPrimaryClass: buttonVariants({ variant: 'default', size: 'lg' }),
  kcButtonDefaultClass: buttonVariants({ variant: 'outline', size: 'lg' }),
  kcButtonSecondaryClass: buttonVariants({ variant: 'outline', size: 'lg' }),
  kcButtonLargeClass: '',
  kcButtonBlockClass: 'w-full',
} satisfies { [key in ClassKey]?: string };
