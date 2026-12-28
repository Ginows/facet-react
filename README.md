# Facet for React

98 React components for everyday apps, from a glass button to a filterable gallery and a sortable table. Use the pieces individually, compose responsive layouts, and bring your own brand colors and fonts.

[Read the guides](https://ginows.github.io/facet-react/) · [Try the playground](https://ginows.github.io/facet-react/?path=/story/start-here-playground--showcase&panel=false) · [Search all components](https://ginows.github.io/facet-react/?path=/story/start-here-catalog--all-components&panel=false) · [Try variants](https://ginows.github.io/facet-react/?path=/story/start-here-variants--try-variants&panel=false) · [Download the offline playground](https://github.com/Ginows/facet-react/releases/latest/download/Facet-Playground.html)

[![Pressroom, a working example built with Facet. Six original screen prints in a responsive gallery.](https://raw.githubusercontent.com/Ginows/facet-react/v0.5.0/docs/playground.png)](https://ginows.github.io/facet-react/?path=/story/start-here-pressroom--studio&panel=false)

[Open Pressroom](https://ginows.github.io/facet-react/?path=/story/start-here-pressroom--studio&panel=false) to remix the artwork, download an SVG and manage a print queue. [Compare glass on light and dark surfaces](https://ginows.github.io/facet-react/?path=/story/start-here-material--glass-and-color&panel=false), [try the cover vote](https://ginows.github.io/facet-react/?path=/story/start-here-reactions--cover-vote&panel=false) or [edit a brand](https://ginows.github.io/facet-react/?path=/story/start-here-playground--branding&panel=false).

**Upgrading from 0.2** · Lagoon is now the default. Use `<Theme brand={palettes.Iris}>` for the previous violet palette. The [brand guide](#brand-colors-and-fonts) shows how to configure fonts and accent colors.

## Try it in an app

Install the ESM package in a React 18.3 or 19 app. Facet includes TypeScript declarations. The component source, Storybook and examples live in the [GitHub repository](https://github.com/Ginows/facet-react).

```sh
npm install @ginows/facet-react
```

Import the styles once. In Next.js use the App Router root layout. The optional font file is Plus Jakarta Sans, Latin subset. Skip that import to use the system font or your own typeface.

```tsx
// app/layout.tsx
import '@ginows/facet-react/font.css'
import '@ginows/facet-react/styles.css'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

On a fresh Next.js checkout, run [`next typegen`](https://nextjs.org/docs/app/api-reference/cli/next#next-typegen-options) before running `tsc --noEmit` on its own. This creates `next-env.d.ts` with the framework’s declarations for stylesheets. `next dev` and `next build` already do this.

Use a client component wherever you handle events. The built modules keep their client directives. A server component can pass serializable values to them.

```tsx
'use client'

import { useState } from 'react'
import { Button, Card, Form, Input, SegmentedControl, Switch, Theme } from '@ginows/facet-react'

export function AccessForm() {
  const [preview, setPreview] = useState('')
  return (
    <Theme mode="system">
      <Card variant="outline">
        <Form onValues={(data) => setPreview(data.get('email') + ' · ' + data.get('role'))}>
          <Input name="email" label="Email address" type="email" required />
          <SegmentedControl
            aria-label="Permission"
            name="role"
            defaultValue="edit"
            options={[
              { value: 'edit', label: 'Can edit' },
              { value: 'view', label: 'Can view' },
            ]}
          />
          <Switch label="Notify by email" name="notify" defaultChecked />
          <Button type="submit" variant="glass">
            Preview access
          </Button>
          <output>{preview}</output>
        </Form>
      </Card>
    </Theme>
  )
}
```

For a native form submission, supply `action` and `method` without `onValues`. Native inputs, switches and checkboxes use `onChange`. Selection controls use `value` and `onValueChange`. The [Pressroom source](https://github.com/Ginows/facet-react/blob/main/stories/Pressroom.tsx) shows an app that combines forms, a gallery, drawers and a sortable queue.

## Choosing a variant

Choose the treatment per component. For example, combine a glass button with a filled search field and a flat card in the same theme. Color, size and density are independent where the component supports them.

```tsx
import { Button, Card, Flex, Input, Stack } from '@ginows/facet-react'

export function Search() {
  return (
    <Card variant="outline" padding={16}>
      <form action="/search">
        <Stack>
          <Input label="Search" type="search" name="q" variant="filled" />
          <Flex wrap justify="flex-end">
            <Button type="reset" variant="ghost">
              Clear
            </Button>
            <Button type="submit" variant="glass">
              Search
            </Button>
          </Flex>
        </Stack>
      </form>
    </Card>
  )
}
```

- **Buttons** support glass (also called primary), solid, secondary, soft, ghost and danger. Solid keeps its own background over art.
- **Fields** support outline, filled and underline, with small, medium and large sizes. Native numeric sizes on inputs and selects still work.
- **Selection controls** offer glass and solid materials. Tabs offer line or pill styling. Radio groups can use cards.
- **Status** uses soft, outline or solid surfaces with an independent tone. Tables support lines, striped or plain rows and three densities.
- **Floating content** uses `variant="glass"` or `variant="solid"`. Short menus, popovers and toasts start in glass. Dialogs, drawers and tooltips start solid. Try `<Card variant="glass">` for a caption above an image.
- **Picker menus** take `popupVariant` independently of the field. For example, `<DatePicker label="Deadline" variant="filled" popupVariant="solid" />` keeps both the filled field and an opaque calendar.

See the [variant reference](https://ginows.github.io/facet-react/?path=/docs/start-here-choosing-variants--docs) for the full list and [try the controls](https://ginows.github.io/facet-react/?path=/story/start-here-variants--try-variants&panel=false) to copy JSX.

## Favorites and votes

Use a normal [reaction button](https://ginows.github.io/facet-react/?path=/docs/actions-reactionbutton--docs) for an on/off action. It accepts a ref, keyboard input and native button props. Keep the action name stable. The optional count is the displayed total, exposed as a description. Your app controls the number and any persistence.

```tsx
'use client'

import { useState } from 'react'
import { Flex, ReactionButton } from '@ginows/facet-react'

export function PrintActions() {
  const [voted, setVoted] = useState(false)
  return (
    <Flex align="center">
      <ReactionButton icon="heart" aria-label="Favorite" />
      <ReactionButton
        icon="upvote"
        aria-label="Upvote"
        pressed={voted}
        onPressedChange={setVoted}
        count={47 + Number(voted)}
      />
    </Flex>
  )
}
```

Use [GlassIcon](https://ginows.github.io/facet-react/?path=/docs/data-display-glassicon--docs) by itself for `heart`, `upvote`, `downvote`, `star`, `bookmark`, `spark`, `bolt` or `check`. It is decorative unless you give it an `aria-label`. Try `<GlassIcon name="star" size="1em" tone="accent" />` beside text.

## Layout

Use `<Grid min={240}>` for a fluid grid. Direct children fill available tracks. A number sets explicit columns, and an object changes the count at viewport breakpoints. Only spanning cells need a wrapper.

```tsx
import { Card, Grid, GridItem } from '@ginows/facet-react'

export function Workspace() {
  return (
    <Grid columns={{ base: 1, md: 3 }} gap={20}>
      <GridItem span={2}>
        <Card>Proof</Card>
      </GridItem>
      <Card>Details</Card>
    </Grid>
  )
}
```

Spans clamp to the available explicit tracks. Use `span="full"` to cross the grid. The [layout guide](https://ginows.github.io/facet-react/?path=/docs/start-here-layout-and-composition--docs) includes breakpoints, forms and app shells.

## Component map

| Area         | Components                                                                                                                                                                                                                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions      | Button, ButtonGroup, FloatingActionButton, IconButton, ReactionButton, Toggle, ToggleGroup                                                                                                                                                                                                           |
| Data display | Carousel, CodeBlock, DataTable, DescriptionList, GlassIcon, Image, ImageGrid, Indicator, List, ListItem, Stat, Tag, Timeline, Tree                                                                                                                                                                   |
| Feedback     | Alert, Backdrop, EmptyState, Progress, Result, Skeleton, Spinner, Toast                                                                                                                                                                                                                              |
| Forms        | Autocomplete, Calendar, Checkbox, ColorPicker, Combobox, DatePicker, Field, FileUpload, Form, Input, InputGroup, Label, ListSelect, MultiSelect, NumberInput, PasswordInput, PinInput, RadioGroup, RangeSlider, Rating, SegmentedControl, Select, Slider, Switch, Textarea, TimePicker, TransferList |
| Layout       | AppBar, AppShell, AspectRatio, Box, Container, Flex, Grid, GridItem, ScrollArea, Separator, SplitPane, Stack, Surface                                                                                                                                                                                |
| Navigation   | BottomNavigation, Breadcrumbs, Menubar, NavigationMenu, Pagination, Sidebar, Stepper, Tabs                                                                                                                                                                                                           |
| Overlays     | AlertDialog, Command, ContextMenu, Dialog, Drawer, DropdownMenu, HoverCard, Popconfirm, Popover, Tooltip                                                                                                                                                                                             |
| Surfaces     | Accordion, Avatar, Badge, Card, Collapsible, GlassBackground, Table                                                                                                                                                                                                                                  |
| Typography   | Heading, Kbd, Link, Text                                                                                                                                                                                                                                                                             |

The six supporting exports are `Theme`, `palettes`, `DialogClose`, `PopoverClose`, `ToastProvider` and `useToast`. Supply one focusable trigger that accepts a ref and DOM props. Give icon actions a meaningful accessible name. Use one toast provider per notification area.

## Brand colors and fonts

Open **Examples → Playground → Branding** in Storybook, or choose **Brand** in the standalone playground. Select **Fjord** for an Open Sans example. Edit the colors, switch modes to edit the other palette, and choose **Theme code** for a copyable wrapper. Changes in the demo last until you reload.

### Default and named palettes

Lagoon is the default. It pairs a deep teal accent with cyan and yellow-green reflections. To keep the earlier violet accent and neutral colors when upgrading from 0.2, pass `palettes.Iris`. The new glass and motion apply to every palette.

```tsx
import { Theme, palettes } from '@ginows/facet-react'

export function BrandedApp({ children }: { children: React.ReactNode }) {
  return (
    <Theme mode="system" brand={palettes.Iris}>
      {children}
    </Theme>
  )
}
```

The other built-in palettes are `Lagoon`, `Cove`, `Sorbet` and `Saffron`. Try them in [Glass and color](https://ginows.github.io/facet-react/?path=/story/start-here-material--glass-and-color&panel=false). Fjord and Orchard are examples of custom brand objects in the playground. See the [design notes and measurements](https://github.com/Ginows/facet-react/blob/main/docs/material.md) for browser support, rendering details and contrast tests.

### One brand color

Pass a partial `brand` to `Theme`. A supplied accent also colors both ends of the glass when the brand has no tint values. An inherited or spread preset already has explicit tints. Override those keys as well to change the reflections. Use a deeper accent for light surfaces and a lighter one for dark surfaces.

```tsx
import { Theme, Button } from '@ginows/facet-react'

export function Example() {
  return (
    <Theme
      mode="system"
      brand={{
        light: { accent: '#00655d' },
        dark: { accent: '#6ee4c8' },
      }}
    >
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

Use the Fontsource import below in place of Facet’s optional font stylesheet. Put the following in a layout or wrapper. The brand is a plain serializable object, so it can also come from a Next.js server component.

```tsx
import '@fontsource-variable/open-sans/wght.css'
import '@ginows/facet-react/styles.css'
import { Theme, type Brand } from '@ginows/facet-react'

const fjord = {
  fontFamily: '"Open Sans Variable", sans-serif',
  light: {
    accent: '#00655d',
    tintStart: '#52dfcd',
    tintEnd: '#81c1d9',
    bg: '#e4f4ef',
    surface: '#f9fffd',
    text: '#0a3436',
    muted: '#466564',
    wash: '#d7efea',
    outline: '#688981',
    track: '#5c817e',
  },
  dark: {
    accent: '#6ee4c8',
    tintStart: '#37d7bb',
    tintEnd: '#56c3ea',
    bg: '#092125',
    surface: '#112d30',
    text: '#ebfffd',
    muted: '#ace0d7',
    wash: '#234447',
    outline: '#7baaa3',
    track: '#6d9792',
  },
} satisfies Brand

export function AppTheme({ children }: { children: React.ReactNode }) {
  return (
    <Theme mode="system" brand={fjord}>
      {children}
    </Theme>
  )
}
```

Headings follow the body unless you set `headingFontFamily`, for example `'Georgia, serif'`. Use the exact family name declared by your font. An existing `@font-face` named Open Sans would use `'"Open Sans", sans-serif'`. With `next/font`, pass the generated font's `style.fontFamily` string. If you use a CSS variable, define it on the document root so portaled content can access it.

### Token reference

Each palette accepts CSS color strings. Set only the fields you need. A nested `Theme` merges its brand with the parent and inherits the current mode. Pass `mode="light"`, `mode="dark"` or `mode="system"` to override it. Components outside a Theme use light defaults.

| Palette keys                     | What changes                                        |
| -------------------------------- | --------------------------------------------------- |
| `accent`                         | Selection, focus, switches, checkboxes and progress |
| `tintStart`, `tintEnd`           | The two hues of the primary glass and avatars       |
| `bg`, `surface`, `field`, `wash` | Page, cards and popups, fields, grouped controls    |
| `text`, `muted`                  | Primary and secondary text                          |
| `line`, `outline`, `track`       | Dividers, field borders and inactive tracks         |
| `success`, `warning`, `danger`   | Status colors                                       |

The React brand follows dialogs, menus, tooltips and toasts across portals. For CSS-only changes, load overrides after the library stylesheet and target both the root and relevant theme selectors. The app supplies the font files. Setting the accent through CSS requires explicit tint overrides to also change the glass.

```css
:root {
  --facet-font: 'Open Sans Variable', sans-serif;
  --facet-heading-font: Georgia, serif;
  --facet-radius: 10px;
  --facet-panel-radius: 16px;
  --facet-height: 44px;
  --facet-layer: 1000;
}
:root,
[data-facet-theme='light'] {
  --facet-accent: #00655d;
  --facet-tint-start: #52dfcd;
  --facet-tint-end: #81c1d9;
}
[data-facet-theme='dark'] {
  --facet-accent: #6ee4c8;
  --facet-tint-start: #37d7bb;
  --facet-tint-end: #56c3ea;
}
```

For system mode use the React brand above, or set the same overrides on `[data-facet-theme="system"]` with a dark media query. Test custom palettes against their actual backgrounds. Colors are never silently corrected. In particular check accent text on the selector, primary text over both tints and keyboard focus rings.

## Glass over artwork

Switches, sliders and range sliders magnify their tracks automatically. To bend an image or gradient on iPhone, put a glass button directly inside [GlassBackground](https://ginows.github.io/facet-react/?path=/docs/surfaces-glassbackground--docs). Try the [Postcard example](https://ginows.github.io/facet-react/?path=/story/examples-postcard--coastline&panel=false) to see both effects together.

```tsx
import { Button, GlassBackground } from '@ginows/facet-react'

export function PrintCover() {
  return (
    <GlassBackground
      background="repeating-linear-gradient(52deg, transparent 0 10px, #00a2b73d 10px 12px)"
      style={{ padding: 48, borderRadius: 16 }}
    >
      <Button fullWidth>Open print</Button>
    </GlassBackground>
  )
}
```

On other surfaces, browsers that support SVG backdrop filters can bend the page behind a button. Safari and Firefox retain the transparent center, rim and tint in that case. Use `variant="solid"` when a busy background competes with the label. The [material notes](https://github.com/Ginows/facet-react/blob/main/docs/material.md) cover browser limits and contrast measurements.

## Develop the library

The release job uses Node 26.15.0 and npm. To run locally

```sh
npm ci
npx playwright install chromium
npm run storybook
```

In [the local Storybook](http://localhost:6006), open **Start here → Overview** for setup, **Explore** to find components and variants, or **Examples** to try a small app. Each component has a **Docs** page with props, code and examples. The playground keeps changes in memory. Invitations are simulated and artwork exports locally.

| Command                     | Result                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run typecheck`         | Check the library, stories and configuration                                                     |
| `npm test`                  | Storybook browser tests in headless Chromium with interaction and automated accessibility checks |
| `npm run test:material`     | Measure composited contrast and stripe detail in Chromium                                        |
| `npm run palettes`          | Regenerate the color presets and CSS variables from OKLCH targets                                |
| `npm run check:catalog`     | After building the package and Storybook, verify component exports, guides and examples          |
| `npm run build`             | Build ESM, declarations, CSS and optional font into dist                                         |
| `npm run build-storybook`   | Build the static reference into storybook-static                                                 |
| `npm run preview:build`     | Build the self-contained preview.html                                                            |
| `node tests/glass.mjs`      | Check switch geometry, shared lens caching and accessibility preferences in Chromium             |
| `node tests/refraction.mjs` | Measure rendered refraction and alignment. Pass `webkit` or `firefox` to change engines          |
| `node tests/variants.mjs`   | Check shared variant links and rendered guide tables in the built Storybook                      |
| `node tests/playground.mjs` | Test the built offline file with the network disconnected                                        |
| `npm pack`                  | Rebuild and create the installable tarball                                                       |

To add a component, introduce its typed API under src, export it from src/index.ts and add a story in stories. Reuse the CSS tokens and prefix component selectors with fc-. Include keyboard and disabled states where applicable. Keep hooks and interactive primitives in client modules. Test the packed artifact in a consuming app before a release.

## Scope

Facet targets modern ESM applications. The optional font ships with its SIL Open Font License. Facet uses Radix and Base UI for interactive controls, DayPicker for calendars, cmdk for the command menu and react-resizable-panels for split panes. Storybook, Lucide icons, Vitest and Playwright are development tools. Review the design in your target browsers and test with assistive technology before a production rollout.

## License

MIT. See [LICENSE](https://github.com/Ginows/facet-react/blob/main/LICENSE).

## Release from GitHub

1. Bump the version in the manifest and lockfile, for example with `npm version patch --no-git-tag-version`. The playground reads its version from package.json.
2. Commit and push the changes. Publish a GitHub Release from that commit with the matching tag, for example `v0.5.0`. A tag or draft alone does not publish to npm.
3. Check the **Publish to npm and GitHub Pages** run in Actions. The release checks types, Storybook interactions, the component catalog, rendered contrast and the offline playground. Material and offline tests run in Chromium, Firefox and WebKit. The workflow then packs the tested files. A separate job publishes that archive using npm trusted publishing, checks the registry checksum and downloads the package with a fresh cache. Once the download matches the tested archive byte for byte, GitHub attaches the archive and offline playground to the release and deploys that same Storybook build to [GitHub Pages](https://ginows.github.io/facet-react/). Each published release, including a prerelease, updates the shared site.

To check a build on GitHub without publishing or deploying, select **Test the build without updating Pages** in the manual workflow. To refresh the docs without publishing a package, choose **Actions → Publish to npm and GitHub Pages → Run workflow** on `main`. This checks and deploys the current main branch. Ordinary pushes do not update the site.

Stable releases use the npm `latest` tag. Versions with a prerelease suffix such as `0.5.0-beta.1` must be marked **pre-release** on GitHub and use `next` on npm. Publish stable versions in increasing order.

The npm trust relationship is specific to `Ginows/facet-react` and `publish.yml`. No npm secret is stored in the repository. Keep release permissions restricted to maintainers. npm can list a version before the archive is available. If verification times out, check the registry and rerun the failed jobs when downloads work. The workflow skips publishing an existing version and still verifies its contents. For changed content, prepare a new version.
