# @app/web

Your product. One Cloudflare Worker + a React SPA. No database.

Connect, session cookies, org wires, and contract display are already wired in
`src/worker/index.ts`. Add features there. Records go in the owner's vault.

```sh
cp .dev.vars.example .dev.vars
pnpm dev
```

Open the app to search the contract directory before connecting a Home. A logical name, suffix such as `.treasury`, or part of an address narrows the records to matches on the configured chain. Each entry shows its ABI filename when the release includes one.

Register `CLIENT_ID` at your Home before the first sign-in — `docs/register-your-app.md`.
