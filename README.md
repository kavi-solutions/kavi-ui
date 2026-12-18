# @kavi/ui

Reusable, customizable UI and auth components for Kavi services
(`kavi-solutions` web, `career`, `survey`, future apps). Zero runtime
dependencies beyond React 19 — styling uses the consumer's Tailwind CSS tokens
and every component accepts `className` plus per-slot `classNames` overrides.

## Install (Next.js app in a sibling directory)

The library is consumed as a local package from the sibling checkout:

```json
{
  "dependencies": {
    "@kavi/ui": "file:../kavi-ui"
  }
}
```

- From `kavi/career`: `"file:../kavi-ui"`
- From `kavi/kavi-solutions/app`: `"file:../../kavi-ui"`

Next config:

```ts
const nextConfig = {
  transpilePackages: ["@kavi/ui"],
};
```

Tailwind v4 CSS (scan the library source for utility classes):

```css
@import "tailwindcss";
@source "../../../kavi-ui/src"; /* path from your globals.css to kavi-ui/src */
```

The library relies on the standard tokens already defined by Kavi apps:
`--background`, `--foreground`, `--primary`, `--primary-foreground`,
`--muted-foreground`, `--border`. Override those CSS variables to re-theme
every component, or pass `className` / `classNames` per component.

## Components

### `GoogleSignInButton`

Starts the shared Better Auth Google OAuth flow
(`POST {apiBaseUrl}/api/auth/sign-in/social`) and redirects to the returned URL.

```tsx
import { GoogleSignInButton } from "@kavi/ui";

<GoogleSignInButton
  apiBaseUrl={process.env.NEXT_PUBLIC_API_BASE_URL ?? ""}
  callbackURL={`${window.location.origin}/career/login?next=/candidate`}
  errorCallbackURL={`${window.location.origin}/career/login`}
  label="Continue with Google"
  // customization:
  variant="outline"           // default | secondary | outline | ghost | destructive | link
  size="lg"                   // sm | md | lg | icon
  className="rounded-xl"
  classNames={{ icon: "h-5 w-5", label: "font-semibold", spinner: "h-4 w-4" }}
  icon={undefined}            // custom leading node; null hides the Google mark
  onError={(message) => setError(message)}
/>
```

- Use `apiBaseUrl=""` when API calls are same-origin (`/api` proxied), or the
  absolute API base (`http://localhost:2601`, `https://kavisolutions.in/career-api`).
- Requires backend Better Auth Google provider + `GOOGLE_CLIENT_ID/SECRET`
  (see `kavi-solutions/docs/google-sign-in.md`).
- New Google users get `role = user`, which career treats as `candidate`.

### `useGoogleSignIn` + `startGoogleSignIn`

Use these to build a fully custom trigger:

```tsx
const { signIn, loading, error } = useGoogleSignIn({
  apiBaseUrl: "/career-api",
  callbackURL: `${window.location.origin}/career/login`,
});
```

`startGoogleSignIn({ apiBaseUrl, callbackURL, errorCallbackURL })` is the
framework-free helper returning the provider redirect URL.

### `AuthShell`

Two-column auth layout with slots: `backLink`, `brand`, `mobileBrand`,
`headerActions`, `footerExtra` nodes plus text props (`leftBadge`, `leftTitle`,
`leftDescription`, `leftBullets`, `trustTitle`, `trustDescription`,
`rightFooter`). Override any block through `classNames`:
`root`, `aside`, `asideContent`, `badge`, `title`, `description`, `bullets`,
`trust`, `brand`, `header`, `mobileBrand`, `back`, `actions`, `content`,
`children`, `footer`, `footerExtra`, `rightFooter`.

```tsx
<AuthShell
  backLink={<Link href="/register">← Back to registration</Link>}
  brand={<Logo />}
  headerActions={<ThemeToggle />}
  leftTitle="Verified email for fair, proctored hiring."
  leftDescription="One-time email verification protects candidate profiles."
  classNames={{ aside: "from-indigo-950", content: "max-w-lg" }}
>
  {children}
</AuthShell>
```

### Primitives

`Button` (+ `buttonClassName` for links), `Input`, `Label`, `AuthDivider`, `cn`.
All accept `className`; `Button` supports `variant` and `size`.

## Customization guide

1. **Theme**: change CSS variables (`--primary`, `--border`, ...) per app.
2. **Per-instance**: add `className` (appended last) or `classNames` slots.
3. **Content/branding**: pass nodes (logo, links, header actions, footer extra)
   so the library stays router-agnostic.
4. **Behaviour**: callbacks `onStart`, `onRedirect`, `onError`; hook for custom
   UI; `icon` slot for custom marks.

## Brand assets

`brand/` holds the official **Kavi Solutions** logo (sprout mark + KAVI
SOLUTIONS wordmark) used by every Kavi application:

| File | Use |
| --- | --- |
| `source/kavi-logo-master.png` | original 2000×2000 transparent master |
| `source/kavi-logo-horizontal-master.png` | horizontal Kavi Solutions lockup master |
| `source/kavi-favicon-master.png` | sprout mark-only master (favicons/app icons) |
| `kavi-logo.png` / `.webp` | full logo, light surfaces |
| `kavi-logo-on-dark.png` / `.webp` | brightened gradient variant for dark UI |
| `kavi-logo-horizontal.png` / `-on-dark` | horizontal lockup (main site header/footer) |
| `kavi-mark.png` / `-on-dark` | sprout mark only |
| `favicon-32.png`, `favicon-48.png`, `favicon-96.png` | browser tab icons (sprout mark on white rounded tile for visibility on light/dark tabs; 96px copy used as main site `app/icon.png`) |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | app icons (dark navy tile) |

Regenerate after master changes: `python3 brand/build_brand_assets.py`.
Never hotlink between apps: copy the files into each app's `public/brand/`
(main `kavi-solutions` app, `career`, `survey`) and reference them from that
app's local `Logo` component / metadata icon files. Shared apps use the
light/dark pair (`dark:hidden` + `hidden dark:block`) so the logo stays legible
in both themes.

### Horizontal Kavi Solutions logo (main website)

`source/kavi-logo-horizontal-master.png` is the horizontal mark + KAVI
SOLUTIONS lockup; the generator emits `kavi-logo-horizontal` and
`kavi-logo-horizontal-on-dark` (PNG + WebP). The main site uses the on-dark
variant in the dark glass navbar and the light/dark pair in the footer and
mobile menu. App icons remain the `development` department badge.

### Department badges

`brand/departments/` contains the 9 circular Kavi department badges sliced
from `source/kavi-departments-master.jpg` (512×512 transparent PNG + WebP):
`admin`, `development`, `management`, `testing`, `marketing`, `recruitment`,
`training`, `operations`, `general`. Regenerate with
`python3 brand/build_department_badges.py`.

Current per-website mapping (used as app icon/favicon and logo badge):

| Badge | Used by |
| --- | --- |
| `development` | kept in shared assets for Development department pages (main site icon/favicon now uses the Kavi sprout mark) |
| `recruitment` | Career app (`/career`: Logo lockup, `icon.png`, `apple-icon.png`) |
| `operations` | Survey app (`/survey`: headers, admin editor, `icon.png`, `apple-icon.png`) |
| `admin` | Admin portal sign-in (`/admin`) |
| `management`, `testing`, `marketing`, `training`, `general` | available in the shared library for matching department pages |

Copy the needed badge files into each app's `public/brand/departments/`.

## Development

```bash
npm install
npm run build      # emits dist/ (JS + .d.ts); dist is committed for consumers
npm run typecheck
```

`exports` points at `dist/index.js` with `dist/index.d.ts` types, so consumers
need no build step; after editing `src/`, run `npm run build` and commit `dist`.
Consumers resolve the package as a `file:` sibling dependency; Next apps should
set `turbopack.root` to the parent `kavi/` directory and add
`@source "../../../kavi-ui/src";` (or `.../dist`) to Tailwind CSS so utility
classes inside the library are generated.
