# Plantaludum Keycloak theme

The pages that the authentication server of Plantaludum shows to sign in, register, edit a profile,
change a password and delete an account. They take the colors and the font of the mobile app, follow
the light or dark mode of the device, and are in English and in French.

The theme is built with [Keycloakify](https://docs.keycloakify.dev/), Svelte, shadcn-svelte and
Tailwind.

```bash
npm install
npm run storybook              # browse the pages with mock data
npm run build-keycloak-theme   # build the theme file, in dist_keycloak/
```

[AGENTS.md](AGENTS.md) holds the structure of the repository, its rules, every command and the
checks to run before a change is done.
