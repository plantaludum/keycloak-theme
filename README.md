# Plantaludum Keycloak theme

[![Keycloakify 11](https://img.shields.io/badge/Keycloakify-11-4D4D4D?logo=keycloak&logoColor=white)](https://docs.keycloakify.dev/)
[![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Storybook 10](https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white)](#preview-locally)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-4B662C)](LICENSE)
[![Feedback welcome](https://img.shields.io/badge/feedback-welcome-FFCC00)](#feedback)

The screens people use to sign in, register, edit their profile, change their
password or delete their Plantaludum account.

The theme uses [Keycloakify](https://docs.keycloakify.dev/), Svelte,
Tailwind CSS and `@plantaludum/ui`, the component library of the
[web app](https://github.com/plantaludum/web).

## Preview locally

You need Node.js 24 (see [.nvmrc](.nvmrc)), npm, and a GitHub token that can
read the package `@plantaludum/ui`: GitHub Packages asks for one on every
install. Create a [classic token](https://github.com/settings/tokens) with the
`read:packages` scope, then run:

```sh
export GITHUB_PACKAGES_TOKEN=<your token>
npm ci
npm run storybook
```

Open [Storybook](http://localhost:6006) to browse the pages with mock data.
You can preview the theme without running Keycloak. Edit the
[login pages](src/login/) and keep both languages in sync in
[i18n.ts](src/login/i18n.ts).

## Check and build

Install a JDK and Maven to package the theme.

```sh
npm run check
npm run lint:check
npm run build-storybook
npm run build-keycloak-theme
```

Check the affected pages in both languages and color schemes, including at
320 px wide. The static preview goes to `storybook-static/` and the theme
JARs go to `dist_keycloak/`.

## Install in Keycloak

Copy the JAR for your Keycloak version into the server's `providers/`
directory. Rebuild the server image if using an optimized installation,
then restart Keycloak. In **Realm settings → Themes**, select the installed
login theme and save. Open a sign-in page in a private window to verify it.

See [AGENTS.md](AGENTS.md) for the repository layout and page conventions.

## Feedback

Plantaludum is not open to code contributions for now, but any feedback is
welcome. Report a bug, suggest an idea or ask a question in the
[issues](https://github.com/plantaludum/keycloak-theme/issues).

## License

The code is licensed under the [Apache License 2.0](LICENSE) (`Apache-2.0`).
Third-party assets retain their own licenses.
