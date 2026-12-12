# npmjack

Play blackjack with the unpacked sizes of real npm packages. Hit to draw a package, then stand to let the dealer play. Get closer to the target without going over. Ties go to you.

## Local development

Use Node.js 24 and Bun 1.4.5.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Without a global Bun installation, use `npx --yes bun@1.4.5` in place of `bun`.

The home screen preloads the deck from the local TanStack Start API. The server caches package names from npms.io. Each draw reads the latest manifest from the npm registry. Both services require internet access.

## Verification

```sh
bun run typecheck
bun run test
bun run build
bun run lint
bun run format:check
```

The production build generates a Netlify SSR function. Local development runs Vite without Netlify Edge emulation.
