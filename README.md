# Recoil Todo App

A React and Recoil example with adding, completing, filtering, and deleting todos.

## Requirements

Use Node.js 24.15 or newer. The `.nvmrc` selects Node 24.

## Development

```sh
npm ci
npm start
```

Open http://localhost:3000. `npm run dev` starts the same Vite development server.

## Checks and production build

```sh
npm test
npm run build
npm run preview
```

Tests cover adding todos by button and keyboard, blank input, completion, filters,
and deletion. The static production app is written to `build/`, preserving the
previous deployment output directory. `npm run test:watch` starts watch mode.

Dependencies are tracked in `package-lock.json`; use npm for dependency updates.
The retired Create React App toolchain has been replaced with Vite and Vitest.
Recoil is updated to its final 0.7.7 release, with React 18.3.1 retained for
compatibility with Recoil's React internals.
