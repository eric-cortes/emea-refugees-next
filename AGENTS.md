<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Overview

This bilingual English/German site explains the Balkan refugee route from Lesbos to Berlin. It includes an intro video, a Europe map with period routes and city drawers, city pages with articles and 3D terrain, sources, and an imprint. Routes live under `app/[locale]/(site)/` in the `(nav)` and `(no-nav)` groups.

## Commands

Use Node 26 (`.nvmrc`) and pnpm 11 (`packageManager` pins pnpm 11.24.0). Use pnpm only.

- `pnpm install`: install dependencies; `prepare` installs Lefthook hooks when inside Git.
- `pnpm dev`: start Next.js development.
- `pnpm build`: create a production build.
- `pnpm start`: serve the production build.
- `pnpm lint`: run ESLint across the app.
- `pnpm lint:fix`: apply ESLint fixes.
- `pnpm format`: write Prettier formatting.
- `pnpm format:check`: check formatting.
- `pnpm typecheck`: generate Next.js route types and run TypeScript without emitting.
- `pnpm check:tailwind`: run the standard Tailwind policy script.
- `pnpm validate`: run lint, format:check, typecheck, and check:tailwind in order.

This app has no tests. Add test setup only after explicit user approval. Once a setup exists, every new component, hook, and function gets tests. Do not install dependencies without asking. Commands listed here are documentation, not permission to run checks during a task that forbids them.

## Gotchas

- English and German message keys must match. `global.d.ts` derives next-intl message types from English JSON. Runtime identifiers used for message paths are narrowed in `lib/message-keys.ts`.
- `mapTest` holds the live terrain-map text despite its historical name.
- Aktiv Grotesk loads from Typekit in `app/[locale]/layout.tsx`.
- `pickClientMessages` in that layout must include every namespace and key used by its client subtree. City articles and sources render on the server; publication titles remain verbatim in both locales.
- Three.js/WebGL hex colours and render-loop animations are approved exceptions. `TerrainScene`'s `BACKGROUND` must match `--color-canvas` in `app/globals.css`.
- Map pan/zoom direct DOM writes are approved exceptions for frame-rate updates.
- The theme is dark only by explicit user decision. Do not add light mode or colour `dark:` variants.
- The animation studio (Leva) is intentionally not used by user decision.
- `node_modules` was installed in the Linux sandbox. On macOS, run `pnpm install` before `pnpm dev`.

## Working rules

- Talk by default. Do not edit files or run mutating commands until asked; read-only commands are OK. Check Git status before editing and preserve existing user changes. Do not edit files concurrently owned by the user.
- Components use PascalCase filenames; hooks use camelCase (for example `useScrollLock.ts`); other code uses kebab-case.
- Use only Tailwind for app styling. `app/globals.css` contains only `@import`, `@theme` (including `--animate-*` and their `@keyframes`), `@custom-variant`, and `:root` variant blocks. Put any CSS needs in the plan first. Never add custom selectors, classes, style blocks, `!important`, or the Tailwind `!` modifier. Never edit `scripts/check-tailwind.mjs` to make it pass.
- Define purpose-named theme tokens in `@theme`. Use theme colour names or Tailwind standard colours in components; no hex or arbitrary colour classes. Ordinary actions and checked/selected/focus states use action tokens. Stop/waypoint colour is `stop`, not an error colour. Same-in-every-mode colours belong directly in `@theme`.
- Shared UI belongs in `components/UI/`, one file per part, exported from `components/UI/index.ts`. Use Base UI for every part it provides; say so before building your own. Use fixed variant/size class sets, accept `className` (including its state function form), and pass all other props through to the Base UI part. Refs are normal React 19 props; no `forwardRef`.
- Reuse shared UI and existing styles; no one-off copies or invented arbitrary sizes. The first component of a kind uses the Tailwind default scale; subsequent components copy it. Compose class names with `cn` from `lib/cn.ts`; keep custom text/tracking tokens listed in its Tailwind Merge theme extension.
- Icons come only from the installed icon library (`react-icons`); never hand-draw SVG icons. Geographic path data and the prescribed circle favicon are not icons to redraw.
- Use Motion (`motion/react`) for animations and in-view checks. Tailwind handles simple transitions, with `motion-safe:` on every transition and animation. Use the shared `MotionProvider` once in the root locale layout and Motion's `useReducedMotion`; no custom reduced-motion hook or IntersectionObserver. Reduced motion shows content immediately in its final state and stops animations already in flight.
- No user-facing text in code: use `messages/<locale>/<namespace>.json`, with matching en/de keys. Use `\n` in JSON and `whitespace-pre-line`, never `<br>`. Keep final counter values available to screen readers and in SSR/no-JS output. Proper publication names and photo credits also live in messages.
- Check every UI state when checks are authorized. Loading and disabled states retain their size; avoid layout jumps. Apply the shared focus ring to every focusable control, link, video, and interactive SVG group.
- Put shared UI in the nearest shared `layout.tsx`. Internal navigation uses `<Link>` or the router, never `window.location` or plain anchors; plain anchors are fine for external destinations. Article footnotes use local fragment links. Preserve trailing slashes, local state, and children across navigation. Avoid remounts and full reloads.
- No memo by default. Do not use direct DOM access unless it is the last resort and an approved exception below applies.
- Keep `docs/app-overview.html` updated; its template CSS, layout, and script stay unchanged. Never say a change is clean or passing unless the relevant check ran. Explain each rule exception in the reply and a short code comment.

## Approved exceptions

- **R3F loops:** terrain intro/reset camera, seasonal vertex-colour fades, and exaggeration interpolation run in R3F's render loop because Motion does not drive Three.js camera/vertex updates. They honour reduced motion, including preference changes mid-animation.
- **HoverHint:** Base UI Tooltip needs a focusable trigger. Scale, compass, and rotate graphics use a decorative hover hint duplicating their `role="img"` accessible names; they must not gain `tabIndex`.
- **Map DOM:** imperative `viewBox` and `--dot-r` writes avoid pan/zoom re-renders. Root/window pointer/wheel/resize listeners support drags outside the map; non-passive wheel prevents browser zoom. Listeners and animation controls are cleaned up. Route drawing polls computed CSS `strokeDashoffset` with rAF; anchor measurement listens to window resize, with cleanup.
- **Other DOM:** Motion writes page-wide opacity without remounting route children; the terrain render loop projects labels through overlay style mutation. A canvas probes WebGL capability, a cleaned-up canvas listener handles context loss, and an offscreen canvas decodes heightmap pixels; React has no equivalent APIs for those operations.
- **Runtime styles:** map pill positions, chart bar width/delay, temperature data colours, legend marker positions, scale width, compass rotation, elevation gradients, and progress width remain continuous runtime geometry/data values.
- **WebGL/data colours:** Three.js material/light colours and elevation/season scales retain data hex values. `TerrainScene.BACKGROUND` stays synchronized with the canvas theme token.
- **Theme and tools:** dark-only theme and no animation studio (Leva), both by user decision.
- **Overview template:** the supplied overview document keeps its existing CSS, inline layout values, and script; only its explanatory content changes.
