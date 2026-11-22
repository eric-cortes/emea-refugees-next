# EMEA Balkan route

A bilingual (English and German) site about refugee routes across Europe, built with Next.js App Router, React, TypeScript, Tailwind CSS, next-intl, Motion, Base UI, and React Three Fiber.

![Map of Europe with the Balkan route and a chart of dead and missing by cause](./docs/1.png)

![Sarajevo city page with a 3D terrain map of Bosnia and an article](./docs/2.png)

![Berlin city page with a 3D terrain map of Germany and an article](./docs/3.png)

## About

The site is titled "#DieVerdrängtenFlüchtlinge" ("Displaced Refugees"). It is an interactive journey along the Balkan route, the refugee route from Lesbos to Berlin. It was initially made for Vice Media Global and the editorial team.

- **Intro** (`/`): an intro page with a video.
- **Map** (`/map/`): an interactive map of Europe. The main route follows the Balkan route through five cities in order: Lesbos, Athens, Sarajevo, Vienna, and Berlin. Extra stops (Damascus, Lampedusa, Rome, Budapest, Prague, Warsaw, Evros, and Drina) show a short fact and source in a drawer. A chart shows dead and missing people by cause on the Western Balkans route and the Türkiye–Europe land route, based on IOM Missing Migrants Project data.
- **City pages** (`/cities/<slug>/`): each city has an article, photos, a key statistic, and a 3D terrain map of the region. Bihać also has its own city page.
- **Sources** (`/sources/`): lists where the facts and numbers come from, such as UNHCR, IOM Missing Migrants Project, Eurostat, and the Border Violence Monitoring Network.
- **Imprint** (`/impressum/`): the legal notice.

## Requirements

- Node.js 26 (see `.nvmrc`)
- pnpm 11

## Development

```bash
pnpm install
pnpm dev
pnpm build  # production build
pnpm start  # serve the production build
```

Dependencies installed in the Linux sandbox must be reinstalled with `pnpm install` before `pnpm dev` on macOS. `prepare` installs the Lefthook Git hooks when inside a Git repository.

## Checks

```bash
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
pnpm typecheck
pnpm check:tailwind
pnpm validate
```

`validate` runs lint, formatting checks, Next.js type generation/TypeScript, and the Tailwind policy script. Lefthook formats and fixes staged files, then checks Tailwind before a commit; it runs validation before a push. CI validates and builds on pull requests and pushes to main/development, and runs actionlint and gitleaks.

This app has no tests. Test setup requires user approval.

## Stack

Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5 with `@tailwindcss/postcss`, next-intl 4.15.3, Motion 14.14.0, Base UI 1.9.0, Three.js 0.187.0, React Three Fiber 9.8.2, Drei 10.7.9, and react-icons 5.7.0. Class composition uses clsx 2.1.1 and tailwind-merge 3.7.1. Tooling uses ESLint 10.15.0, eslint-config-next 16.4.6, @typescript-eslint/parser 8.73.0, Prettier 3.10.1, and Lefthook 2.2.2.

The theme is dark only. Motion respects reduced motion; R3F render-loop camera/vertex animation is a documented exception. The animation studio (Leva) is intentionally unused.

## Project structure

| Folder         | Contents                                                            |
| -------------- | ------------------------------------------------------------------- |
| `app/[locale]` | Locale layout, not-found page, and the `(site)` routes              |
| `components/`  | UI, Layout, Map, Cities, Intro, Terrain, and TerrainMap components  |
| `constants/`   | Cities, regions, causes, sources, and map path data                 |
| `i18n/`        | next-intl routing, request config, and navigation helpers           |
| `messages/`    | Translation JSON files, one folder per locale                       |
| `hooks/`       | Shared hooks such as `useMediaQuery`                                |
| `lib/`         | `cn` and typed message identifiers                                  |
| `utils/`       | SEO helpers, projection, period storage, and pathname normalization |
| `proxy.ts`     | next-intl middleware that handles locale prefixes                   |

## Translations

Locales are defined in `i18n/routing.ts`: `en` (default) and `de`. Every URL carries a locale prefix (`localePrefix: 'always'`).

Messages live in `messages/<locale>/<namespace>.json`. The namespaces are `common`, `map`, `cities`, `mapTest`, `impressum`, and `sources`, and they are loaded in `i18n/request.ts`. Add each new key to both `en` and `de`.

`global.d.ts` derives message types from the English files. The `mapTest` namespace contains live terrain text. Publication titles and credit names remain verbatim in both locales.

The root layout (`app/[locale]/layout.tsx`) sends only the client-needed namespaces to `NextIntlClientProvider`, selected in `pickClientMessages`. If a client component needs a namespace or key that is not listed there, add it to `pickClientMessages`.

## Content

- `constants/cities.ts` defines each city: `slug`, map position (`cx`, `cy`), `type` (`route` or `stop`), `hasPage`, `images`, optional `video`, `stat`, and `lat`/`lng`. Cities with `hasPage: true` get a page at `/cities/<slug>/`. City names and article text are in `messages/<locale>/cities.json`.
- `constants/regions.ts` defines the terrain regions: heightmap, pixel size, bounds, elevation and exaggeration settings, a marker, and optional points of interest.
- Images are stored with their real `width` and `height`. When you add an image, add its pixel size to the entry.

## Project conventions

- Internal links must keep trailing slashes (`trailingSlash: true` in `next.config.ts`).
- Pages live under `app/[locale]/(site)/`, split into the `(nav)` and `(no-nav)` route groups. Put new routes in the group that matches their navigation.
- Use `cn` from `lib/cn.ts` to compose class names.
- Components are server components by default. Only interactive parts (map, nav, drawers, intro, WebGL terrain) are marked `'use client'`; keep static content such as the city article on the server.

See [`AGENTS.md`](./AGENTS.md) for contributor details.
