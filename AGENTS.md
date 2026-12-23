# Project Guidelines

## Purpose

This repository is the Keycloak theme of Plantaludum: the pages that the authentication server shows
to sign in, register and manage an account. It is built with
[Keycloakify](https://docs.keycloakify.dev/) 11, Svelte 5 (`@keycloakify/svelte`), shadcn-svelte and
Tailwind 4. The build produces a `.jar` file that Keycloak loads as the login theme
`keycloak-plantaludum-theme`.

## Specs and Changes

Specs and changes live in the `plantaludum` OpenSpec store, the `specs` repository cloned next to
this one. `openspec/config.yaml` points to it, so `openspec` commands run from here use it.

- The specs of the theme are in `openspec/specs/keycloak-theme/` of the `specs` repository:
  `page-presentation`, `color-scheme` and `account-actions`.
- Start a feature from its Linear issue with the `openspec-propose` skill.
- Specs describe the current behavior. When the code and a spec disagree, reconcile them explicitly.
- The realm settings that the pages rely on (login theme, languages) are in the `api` repository:
  `docs/keycloak-realm.md`.

## Source Map

| Path                                                | Role                                                                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `src/login/KcPage.svelte`                           | Picks the page from `kcContext.pageId`. A page without a file in `pages/` falls back to the default page of Keycloakify. |
| `src/login/Template.svelte`                         | The layout shared by every page: header, card, language menu, color scheme button, server message.                       |
| `src/login/classes.ts`                              | Tailwind classes of the Keycloak class keys. They give the default pages of Keycloakify the look of ours.                |
| `src/login/pages/`                                  | The pages with their own markup, each with its stories (`*.stories.svelte`).                                             |
| `src/login/i18n.ts`                                 | The texts added or overridden, in English and in French.                                                                 |
| `src/login/color-scheme.svelte.ts`                  | The light or dark state, used by the button.                                                                             |
| `public/keycloak-theme/login/early-color-scheme.js` | Sets the colors before the first paint. Shares its storage key with the module above.                                    |
| `src/login/field-errors.ts`                         | Ties the errors of the profile fields to their fields for screen readers.                                                |
| `src/app.css`                                       | The color tokens, the font, and the rules for the elements that the default pages render without a class key.            |
| `src/lib/components/ui/`                            | shadcn-svelte components. `src/lib/components/` holds the components built from them.                                    |
| `src/login/KcPageStory.svelte`, `.storybook/`       | Storybook: mock context, language and color switches of the toolbar.                                                     |

Generated files, never edited by hand: `src/kc.gen.ts` and `src/kc.gen.svelte` (written by
Keycloakify), `dist/`, `dist_keycloak/` and `storybook-static/`.

## Rules

- **Read the Keycloakify documentation first.** Consult <https://docs.keycloakify.dev/> before you
  edit the theme: the page, the i18n builder and the build have rules that the code does not show.
- **Components and colors.** Build the markup with the shadcn-svelte components of `src/lib` and
  the color tokens of `src/app.css` (`bg-primary`, `text-muted-foreground`, ...). Never write a raw
  color in a page. Add a component with `npx shadcn-svelte@latest add <name>`.
- **Colors and font come from the mobile app.** Each token of `src/app.css` is copied from
  `shared/src/commonMain/kotlin/org/plantaludum/mobileapp/core/ui/theme/Color.kt` of the `mobile`
  repository (standard contrast), and its comment names the Material role. When `Color.kt` changes,
  update `src/app.css` in the same change, and report a difference you notice. The font is Open
  Sans, bundled with the theme: no page loads anything from another site.
- **Contrast.** Every text has a contrast of 4.5:1 or more with its background, in light and in
  dark, hover included.
- **Texts.** Every text goes through the i18n (`msg`, `msgStr`), in English and in French, the
  texts read only by a screen reader included. Add or override a text in `src/login/i18n.ts`,
  inline: Keycloakify reads this file at build time and cannot follow an import. Override the key
  of Keycloak when one exists, so that a default page shows the same text.
- **Form contract of Keycloak.** Keep the field names, the form `action` and the submit names that
  Keycloak expects (`cancel-aia`, `logout-sessions`, `password-new`, ...). Compare with the page of
  Keycloakify in `node_modules/@keycloakify/svelte/keycloakify-svelte/login/pages/`.
- **Buttons.** The main action comes first in the document, so that the Enter key submits it.
  "Cancel" is a secondary button, shown only when the action was requested by an application.
- **Class keys.** A class for a Keycloak class key goes in `src/login/classes.ts`. Two keys used on
  the same element never set the same CSS property: `kcClsx` does not resolve Tailwind conflicts.
- **Color scheme.** `early-color-scheme.js` and `color-scheme.svelte.ts` apply the same rule and
  share a storage key. Change them together.
- **Stories.** Each page has one story per state. The toolbar of Storybook switches the language
  and the colors, so a state needs one story, not four.
- **Ejected pages.** After a Keycloakify or `@keycloakify/svelte` update, compare each page of
  `src/login/pages/` with the page of the package, and carry over what changed.
- **Comments.** Load the `writing-code-comments` skill before you add or edit a code comment.

## Commands

```bash
npm install                    # dependencies
npm run storybook              # the pages with mock data, http://localhost:6006
npm run lint                   # formats and fixes the files
npm run lint:check             # the same checks, without changing a file
npm run check                  # Svelte and TypeScript diagnostics
npm run build-storybook        # static Storybook, in storybook-static/
npm run build-keycloak-theme   # the theme, in dist_keycloak/ (needs Maven and Java)
```

To try the theme in a real Keycloak, with the realm of the product (needs Docker, and the `api`
repository next to this one):

```bash
npm run build-keycloak-theme
docker run --rm --name plantaludum-keycloak-theme-trial -p 8096:8080 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin \
  -v "$PWD/dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar:/opt/keycloak/providers/keycloak-plantaludum-theme.jar:ro" \
  -v "$PWD/../api/dev/keycloak:/opt/keycloak/data/import:ro" \
  quay.io/keycloak/keycloak:26.0.1 start-dev --import-realm
```

It starts a throwaway Keycloak, separate from the development one. The administration console is
at <http://localhost:8096/admin> (`admin` / `admin`), and the pages are those of the realm
`plantaludum`. Stop it with Ctrl+C. After a change, build again and restart it.
`npx keycloakify start-keycloak --import` does not accept the realm export of `api`.

The build writes two files. `dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar` is the one
for Keycloak 26. `docs/keycloak-realm.md` of the `api` repository says how to install it.

## Checks Before a Task Is Done

Run the four of them. All must pass:

```bash
npm run lint:check
npm run check
npm run build-storybook
npm run build-keycloak-theme
```

Then look at what you changed:

- Open each story you touched in English and in French, in light and in dark colors, and at 320
  pixels wide.
- Use the page with the keyboard alone: every field and button is reached in reading order, with a
  visible focus.
- When a page posts a form, try it in a real Keycloak with the command above.
