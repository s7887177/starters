# cli-starter

A minimal TypeScript CLI starter.

**Stack:** [cac](https://github.com/cacjs/cac), [tsdown](https://tsdown.dev), [vitest](https://vitest.dev), tsc.

## Quick start

```sh
npx giget gh:s7887177/starters/cli my-cli
cd my-cli
npm install
```

Then rename `cli-starter` in `package.json` to your CLI's name. The `bin` entry uses the package name as the command, so `npm link` will install it under that name.

## Scripts

- `npm run dev` — watch mode: rebuild on save
- `npm run build` — bundle to `dist/`
- `npm start` — run the built CLI (e.g. `npm start -- hello eason --shout`)
- `npm test` — run vitest
- `npm run typecheck` — `tsc --noEmit`

## What's in the box

A demo `hello [name] --shout` command lives in `src/index.ts`. Delete the action and replace it with your own. See [cac docs](https://github.com/cacjs/cac) for the API.
