# CREOVO environment setup and audit

Audit date: 2 December 2026. This describes the existing Phase 1 design-foundation preview, not a finished marketplace.

## Required software

- macOS with Apple's Command Line Tools (Git); a Git repository already exists. Do not run `git init` or reset it.
- Node.js 24 LTS through nvm and npm. The project declares Node `>=22`; CI currently selects Node 24. On this machine, nvm-managed Node **v24.18.0** and npm **11.16.0** were verified outside the sandbox at `~/.nvm/versions/node/v24.18.0/bin/`. The shell sandbox denied npm access; normal terminal access may differ.
- npm is the package manager; `package-lock.json` is npm lockfile version 3. Use `npm ci` for reproducible installs. The manifest specifies `latest`, so use the lockfile rather than an unconstrained `npm install`; review/pin version ranges in a separate dependency-maintenance change.

## Install or recover tooling

In a normal interactive macOS terminal, install the Apple Command Line Tools if not installed:

```sh
xcode-select --install
```

Complete the macOS installer dialog. If a complete Xcode or command-line tools installation already exists but is not selected, inspect `xcode-select -p` and select the correct developer directory using Apple's documented `xcode-select --switch` procedure with administrator authorization. Verify `git --version`, then inspect `git status --short --branch`, `git branch -a` and `git log -5 --oneline` before modifying or discarding anything. The present `/usr/bin/git` is an Apple launcher that reports missing developer tools, so status, branches and history remain unverified.

The existing nvm installation already supplies Node 24. If nvm is not loaded in a new terminal, load the existing installation according to its shell setup. If it is missing, install nvm using its [official installation instructions](https://github.com/nvm-sh/nvm#installing-and-updating), then:

```sh
nvm install 24
nvm use 24
node --version
npm --version
```

Prefer a maintained Node 24 LTS patch and confirm that it matches the project's CI and dependency requirements. Never rely on a `/tmp` runtime for ongoing development. Network access and shell permissions may be required to install tools or packages.

## Development and verification

From the project root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. `npm ci` removes and recreates `node_modules`; preserve any local modifications to dependencies before running it. To verify:

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the production build after `npm run build`. There is currently no configured automated test script; lint and typecheck are static checks, not a substitute for functional, accessibility or security tests. The CI workflow runs clean install, lint, typecheck and build with Node 24; its remote execution has not been verified.

## Environment variables

The current preview requires none. `.env.example` contains comments only. Future auth, database, storage, payment and notification credentials must be documented by name when implemented; keep actual secrets out of Git and browser bundles.

## Inventory

- Next.js **16.4.6**, React **19.3.1**, TypeScript **6.0.3**, Tailwind **4.3.5** as resolved by the present lockfile; ESLint **9.39.5** and `eslint-config-next` **16.4.6**. Runtime dependencies and tooling are declared in `package.json`.
- `src/app/page.tsx` provides `/`, a foundation preview with in-page navigation. `src/app/layout.tsx` defines the root layout and metadata; Next generates a not-found route. No marketplace, auth, database, API or payment routes are implemented.
- `src/components/ui/primitives.tsx` contains ButtonLink, Surface, Eyebrow and Badge. `src/styles/globals.css` contains dark tokens, layouts, responsive breakpoints, focus and reduced-motion rules. These are a foundation, not a complete accessible design system.
- Configuration includes `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `.env.example`, `.github/workflows/ci.yml`, generated `next-env.d.ts`, and `AGENTS.md`. Before future Next.js code, follow AGENTS.md and read the relevant installed Next.js guide. `node_modules`, `.next`, and `tsconfig.tsbuildinfo` are generated artifacts; do not treat them as product source.
- Planning documents: `PROJECT_AUDIT.md`, `PROJECT_VISION.md`, `PRODUCT_REQUIREMENTS.md`, `TECH_STACK.md`, `SYSTEM_ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `UI_UX_BLUEPRINT.md`, `USER_FLOWS.md`, `SECURITY_PLAN.md`, `DEVELOPMENT_ROADMAP.md`, and `BUSINESS_MODEL.md`.

## Audit results and troubleshooting

A clean `npm ci --no-audit --no-fund`, lint, typecheck and production build passed on Node 24.18.0/npm 11.16.0 in an isolated temporary copy of the application and lockfile; the existing `node_modules` and source were preserved. The build generated `/` and `/_not-found`. This is not evidence of a remote CI run or an audit of dependency vulnerabilities. npm warned that locked ESLint 9.39.5 is unsupported; evaluate a supported, compatible upgrade with Next's config in a separate change. No package versions were changed here.

- **`xcode-select` / Git error:** install/select Apple developer tools above; do not initialize a new repository. If the GUI install cannot start, use Apple's developer downloads and local administrator assistance.
- **`node` or `npm` not found:** load nvm in the current shell and run `nvm use 24`; verify paths and versions. A sandbox may block access to the nvm directory even when the installation works outside it.
- **Lockfile install fails:** check Node/npm version, registry/network access and file permissions. Do not delete the lockfile or regenerate it as the first troubleshooting step.
- **Build or typecheck fails:** run commands from the project root, inspect the actual error and the installed Next.js documentation, and avoid assuming generated `.next` files are source. Preserve changes before cleaning generated artifacts.

## Git audit correction — 2 December 2026

Git was subsequently verified **outside the sandbox** as Apple Git 2.54.0; the sandbox itself still reports an `xcode-select` error. The repository is the existing RAAH `main` repository with extensive staged and unstaged work and untracked CREOVO files. The earlier Git-unavailable statements describe the sandbox result and must not be interpreted as system-wide unavailability. Inspect `git status`, staged and unstaged diffs carefully with the owner before any commit. Do not reset or initialize a new repository in this folder. Full findings are in `artifacts/phase-2.2-review/REPOSITORY-STATUS.md`.
