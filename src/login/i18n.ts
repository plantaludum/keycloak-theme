/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from '@keycloakify/svelte/login';
import type { ThemeName } from '../kc.gen';

/**
 * The translations must stay inline in this call: Keycloakify reads this file at build time to give
 * the same texts to the server, and it cannot follow an import.
 *
 * A key that Keycloak already has is overridden, so a page rendered by Keycloakify shows the same
 * text as a page written here. The other keys are our own.
 *
 * Every language declares the same keys. A key that only French lacks therefore repeats the English
 * text of Keycloak.
 *
 * @see https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
  .withThemeName<ThemeName>()
  .withCustomTranslations({
    en: {
      switchToDarkColors: 'Switch to dark colors',
      switchToLightColors: 'Switch to light colors',
      doSave: 'Save',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      invalidPasswordNotContainsUsernameMessage: 'Invalid password: Can not contain the username.',
      readOnlyUsernameMessage: "You can't update your username as it is read-only.",
      deleteAccountConfirm: 'Delete your account',
      irreversibleAction: 'This deletion is permanent.',
      deletingImplies: 'If you delete your account:',
      loggingOutImmediately: 'You are signed out at once.',
      errasingData: 'Your account is deleted. Your public quizzes stay playable, without the name of their author.',
      finalDeletionConfirmation: 'A deleted account cannot be restored.',
      doConfirmDelete: 'Delete my account',
      userDeletedSuccessfully: 'Your account is deleted.',
      proceedWithAction: '&raquo; Click here to proceed',
      closePageToReturn: 'You can close this page to return to the application.',
    },
    fr: {
      switchToDarkColors: 'Passer aux couleurs sombres',
      switchToLightColors: 'Passer aux couleurs claires',
      doSave: 'Enregistrer',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
      invalidPasswordNotContainsUsernameMessage:
        "Mot de passe invalide : il ne doit pas contenir le nom d'utilisateur.",
      readOnlyUsernameMessage: "Vous ne pouvez pas modifier votre nom d'utilisateur : il est en lecture seule.",
      deleteAccountConfirm: 'Supprimer votre compte',
      irreversibleAction: 'Cette suppression est définitive.',
      deletingImplies: 'Si vous supprimez votre compte :',
      loggingOutImmediately: 'Vous êtes déconnecté immédiatement.',
      errasingData: 'Votre compte est supprimé. Vos quiz publics restent jouables, sans le nom de leur auteur.',
      finalDeletionConfirmation: 'Un compte supprimé ne peut pas être restauré.',
      doConfirmDelete: 'Supprimer mon compte',
      userDeletedSuccessfully: 'Votre compte est supprimé.',
      proceedWithAction: '&raquo; Cliquez ici pour continuer',
      closePageToReturn: "Vous pouvez fermer cette page pour revenir à l'application.",
    },
  })
  .build();

type I18n = typeof ofTypeI18n;
export { useI18n, type I18n };
