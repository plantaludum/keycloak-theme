/**
 * Svelte action for a form whose fields are rendered by `UserProfileFormFields` of Keycloakify.
 *
 * Keycloakify shows the error of a field in `#input-error-<field id>` but does not reference it
 * from the field, so a screen reader that reaches the field reads "invalid" without the reason.
 * The action sets `aria-describedby` on each field that has an error, and keeps it up to date
 * while Keycloakify adds and removes errors as the user types.
 */
export function describeFieldsByTheirErrors(form: HTMLFormElement) {
  const sync = () => {
    for (const field of form.querySelectorAll<HTMLElement>('input[id], select[id], textarea[id]')) {
      const errorId = `input-error-${field.id}`;
      if (form.querySelector(`#${CSS.escape(errorId)}`) !== null) {
        field.setAttribute('aria-describedby', errorId);
      } else if (field.getAttribute('aria-describedby') === errorId) {
        field.removeAttribute('aria-describedby');
      }
    }
  };

  sync();
  const observer = new MutationObserver(sync);
  observer.observe(form, { childList: true, subtree: true });

  return { destroy: () => observer.disconnect() };
}
