# Facet for React

A small ESM library with TypeScript declarations, clear moving selectors and quiet, matte surfaces. Compatible with the Next.js App Router. [Explore the live Storybook](https://ginows.github.io/facet-react/?path=/story/start-here-playground--showcase&panel=false) or [browse releases](https://github.com/Ginows/facet-react/releases).

[Customize a theme](https://ginows.github.io/facet-react/?path=/story/start-here-playground--branding&panel=false) · [Try the offline playground](https://github.com/Ginows/facet-react/releases/latest/download/Facet-Playground.html) · [Brand colors and fonts](#brand-colors-and-fonts) · [Component map](#component-map)

![Facet playground with the Fjord palette and Open Sans](https://raw.githubusercontent.com/Ginows/facet-react/v0.2.0/docs/playground.png)

## Try it in an app

Use React and React DOM 18.3 or 19. The development and integration checks used React 19. Install the public npm package directly into a consuming project. No registry login is required.

```sh
npm install @ginows/facet-react
```

If you only have the source directory, run `npm ci` and `npm pack` there to create the tarball. The npm package includes the compiled files and TypeScript declarations.

Import the CSS once in your entry point or Next.js App Router root layout.

```tsx
// app/layout.tsx
import '@ginows/facet-react/font.css' // optional Plus Jakarta Sans, Latin subset
import '@ginows/facet-react/styles.css'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
```

Use a client component wherever you own state or handle events. The built modules retain their client directives. A server component can pass serializable values to those components.

```tsx
'use client'

import { useState } from 'react'
import { Button, Card, Input, SegmentedControl, Switch, Theme } from '@ginows/facet-react'

export function AccessForm() {
  const [role, setRole] = useState('edit')
  const [saved, setSaved] = useState('')
  return (
    <Theme mode="system">
      <Card>
        <form style={{ display: 'grid', gap: 16 }} onSubmit={event => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setSaved(String(data.get('email')) + ' · ' + role)
        }}>
          <Input name="email" label="Email address" type="email" required />
          <SegmentedControl aria-label="Permission" name="role"
            value={role} onValueChange={setRole}
            options={[{ value: 'edit', label: 'Can edit' }, { value: 'view', label: 'Can view' }]} />
          <Switch label="Notify by email" name="notify" defaultChecked />
          <Button type="submit">Preview access</Button>
          <output>{saved}</output>
        </form>
      </Card>
    </Theme>
  )
}
```

## Component map

| Area | Components |
| --- | --- |
| Actions | Button, IconButton |
| Forms | Input, Textarea, Select, Checkbox, Switch, RadioGroup, SegmentedControl, Slider |
| Navigation | Tabs |
| Surfaces and data | Card, Badge, Avatar, Table |
| Feedback | Alert, Spinner, Progress, Toast |
| Overlays | Dialog, DropdownMenu, Tooltip |

Three supporting exports are Theme, DialogClose and ToastProvider. Use one ToastProvider per notification area. Custom triggers must accept DOM props and forward refs. Use a single interactive trigger element per overlay. Give icon actions a meaningful aria-label. Inputs without a visible label need another accessible name. Use native checkboxes and switches with checked/onChange. The groups, slider and tabs use value/onValueChange.

## Brand colors and fonts

Open **Start here → Playground → Branding** in Storybook, or choose **Brand** in the standalone playground. Select **Fjord** for an Open Sans example. Edit the colors, switch modes to edit the other palette, and choose **Theme code** for a copyable wrapper. Changes in the demo last until you reload.

### One brand color

Pass a partial `brand` to `Theme`. A supplied accent also colors both ends of the glass unless you provide separate tints. Use a deeper accent for light surfaces and a lighter one for dark surfaces.

```tsx
import { Theme, Button } from '@ginows/facet-react'

export function Example() {
  return (
    <Theme mode="system" brand={{
      light: { accent: '#00655d' },
      dark: { accent: '#6ee4c8' }
    }}>
      <Button>Save changes</Button>
    </Theme>
  )
}
```

### A complete theme with Open Sans

Load your own font in the host app. This example uses a self-hosted variable font from Fontsource. No font request is made by the component library.

```sh
npm install @fontsource-variable/open-sans
```

Import the font once instead of Facet's optional font stylesheet. Put the following in a layout or wrapper. The brand is a plain serializable object, so it can also come from a Next.js server component.

```tsx
import '@fontsource-variable/open-sans'
import '@ginows/facet-react/styles.css'
import { Theme, type Brand } from '@ginows/facet-react'

const fjord = {
  fontFamily: '"Open Sans Variable", sans-serif',
  light: {
    accent: '#00655d', tintStart: '#52dfcd', tintEnd: '#81c1d9',
    bg: '#e4f4ef', surface: '#f9fffd', text: '#0a3436',
    muted: '#466564', wash: '#d7efea', outline: '#688981', track: '#5c817e'
  },
  dark: {
    accent: '#6ee4c8', tintStart: '#37d7bb', tintEnd: '#56c3ea',
    bg: '#092125', surface: '#112d30', text: '#ebfffd',
    muted: '#ace0d7', wash: '#234447', outline: '#7baaa3', track: '#6d9792'
  }
} satisfies Brand

export function AppTheme({ children }: { children: React.ReactNode }) {
  return <Theme mode="system" brand={fjord}>{children}</Theme>
}
```

Headings follow the body unless you set `headingFontFamily`, for example `'Georgia, serif'`. Use the exact family name declared by your font. An existing `@font-face` named Open Sans would use `'"Open Sans", sans-serif'`. With `next/font`, pass the generated font's `style.fontFamily` string. If you use a CSS variable, define it on the document root so portaled content can access it.

### Token reference

Each palette accepts CSS color strings. Set only the fields you need. A nested Theme merges its brand overrides into its parent's configuration. Choose `light`, `dark` or `system` independently for the mode. Components outside a Theme use light defaults.

| Palette keys | What changes |
| --- | --- |
| `accent` | Selection, focus, switches, checkboxes and progress |
| `tintStart`, `tintEnd` | The two hues of the primary glass and avatars |
| `bg`, `surface`, `field`, `wash` | Page, cards and popups, fields, grouped controls |
| `text`, `muted` | Primary and secondary text |
| `line`, `outline`, `track` | Dividers, field borders and inactive tracks |
| `success`, `warning`, `danger` | Status colors |

The React brand follows dialogs, menus, tooltips and toasts across portals. For CSS-only changes, load overrides after the library stylesheet and target both the root and relevant theme selectors. The app supplies the font files. Setting the accent through CSS requires explicit tint overrides to also change the glass.

```css
:root {
  --facet-font: "Open Sans Variable", sans-serif;
  --facet-heading-font: Georgia, serif;
  --facet-radius: 10px;
  --facet-panel-radius: 16px;
  --facet-height: 44px;
  --facet-layer: 1000;
}
:root, [data-facet-theme="light"] {
  --facet-accent: #00655d;
  --facet-tint-start: #52dfcd;
  --facet-tint-end: #81c1d9;
}
[data-facet-theme="dark"] {
  --facet-accent: #6ee4c8;
  --facet-tint-start: #37d7bb;
  --facet-tint-end: #56c3ea;
}
```

For system mode use the React brand above, or set the same overrides on `[data-facet-theme="system"]` with a dark media query. Test custom palettes against their actual backgrounds. Colors are never silently corrected. In particular check accent text on the selector, primary text over both tints and keyboard focus rings.

## How the glass works

The center stays clear. A narrow displacement field bends the backdrop at the edge of moving controls in browsers that support SVG backdrop filters. Maps are computed from control dimensions after mount and cached. The effect never reads the page's pixels. Text stays in the DOM. Other browsers keep CSS highlights, transparency and motion. The enhanced optics use data images, so a restrictive image policy may limit refraction. Reduced transparency, increased contrast and forced colors use solid alternatives. Reduced motion removes transitions and pointer shading.

## Develop the library

Use a modern Node release (22.12+ or 24+ recommended) and npm. In this directory run

```sh
npm ci
npx playwright install chromium
npm run storybook
```

Open http://localhost:6006. Start with **Playground**, try the theme toolbar, then choose a component's **Docs** page for controls, code and variants. The playground keeps changes in memory. Invitations are simulated and artwork exports locally.

| Command | Result |
| --- | --- |
| `npm run typecheck` | Check the library, stories and configuration |
| `npm test` | Storybook browser tests in headless Chromium with interaction and automated accessibility checks |
| `npm run build` | Build ESM, declarations, CSS and optional font into dist |
| `npm run build-storybook` | Build the static reference into storybook-static |
| `npm run preview:build` | Build the self-contained preview.html |
| `npm pack` | Rebuild and create the installable tarball |

To add a component, introduce its typed API under src, export it from src/index.ts and add a story in stories. Reuse the CSS tokens and prefix component selectors with fc-. Include keyboard and disabled states where applicable. Keep hooks and interactive primitives in client modules. Test the packed artifact in a consuming app before a release.

## Scope

Modern ESM applications only. The optional font ships with its SIL Open Font License. Radix provides focus management and keyboard behavior for complex interactions. Storybook, Lucide icons, Vitest and Playwright are development tools. Review the design in your target browsers and test with assistive technology before a production rollout.

## License

MIT. See [LICENSE](./LICENSE).

## Release from GitHub

1. Bump the version in the manifest and lockfile, for example with `npm version patch --no-git-tag-version`. The playground reads its version from package.json.
2. Commit and push the changes. Publish a GitHub Release from that commit with the matching tag, for example `v0.2.1`. A tag or draft alone does not publish to npm.
3. Check the **Publish to npm and GitHub Pages** run in Actions. The release runs the type checker, Chromium tests and Storybook build, then packs the tested files. A separate job publishes that archive using npm trusted publishing and verifies the registry integrity. After verification, GitHub attaches the archive and offline playground to the release and deploys that same Storybook build to [GitHub Pages](https://ginows.github.io/facet-react/). Each published release, including a prerelease, updates the shared site.

To refresh the docs without publishing a package, choose **Actions → Publish to npm and GitHub Pages → Run workflow** on `main`. This checks and deploys the current main branch. Ordinary pushes do not update the site.

Stable releases use the npm `latest` tag. Versions with a prerelease suffix such as `0.3.0-beta.1` must be marked **pre-release** on GitHub and use `next` on npm. Publish stable versions in increasing order.

The npm trust relationship is specific to `Ginows/facet-react` and `publish.yml`. No npm secret is stored in the repository. Keep release permissions restricted to maintainers. If a job fails, inspect the logs before retrying. An existing version is accepted only when its registry checksum matches the artifact. For changed content, prepare a new version.
