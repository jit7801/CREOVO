# CREOVO

CREOVO is a custom-project hiring marketplace for creative professionals. The current application is a public UI preview; people, projects and artwork are explicitly fictional development fixtures. Authentication, project posting, proposals, hiring and payments are not implemented.

## Local development

Use Node 24 LTS (the CI target) with npm, then from the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. `npm ci` replaces `node_modules`; preserve local dependency modifications first. The preview requires no environment variables. See [environment setup](./ENVIRONMENT_SETUP.md) for tool installation and troubleshooting.

Public preview routes: `/`, `/creatives`, `/creatives/anika-rao`, `/projects`, `/projects/launch-film`, and `/foundation` for the prior foundation preview.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` serves a completed production build. No automated test script is currently configured. Review status, known limitations and release gates are in the [development roadmap](./DEVELOPMENT_ROADMAP.md). Before changing Next.js code, follow the installed documentation guidance in `AGENTS.md`.
