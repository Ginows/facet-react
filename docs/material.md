# How Facet draws glass

Start with [Glass and color](https://ginows.github.io/facet-react/?path=/story/start-here-material--glass-and-color&panel=false). Choose **Fine lines** and move the artwork under a button. Then open the [cover vote](https://ginows.github.io/facet-react/?path=/story/start-here-reactions--cover-vote&panel=false), open an ink menu, and compare the two finishes.

## Choose a surface

| Where                                    | Recommended starting point                                                                   | Per-instance choice                                                                                                           |
| ---------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| A primary action over a calm surface     | A clear center with light at opposite corners                                                | `<Button variant="glass">Save</Button>`                                                                                       |
| A glass button on a static print         | Give the button the image to bend, including on iPhone                                       | [GlassBackground](https://ginows.github.io/facet-react/?path=/docs/surfaces-glassbackground--docs) with a direct child button |
| A button over a photo or busy background | Opaque fill for a dependable label                                                           | `<Button variant="solid">Save</Button>`                                                                                       |
| A short floating list                    | A translucent reading surface with soft detail behind it                                     | `variant="glass"` or `variant="solid"` on the menu                                                                            |
| A field with a list or calendar          | Pick the field and the popup independently                                                   | `<DatePicker label="Due" variant="filled" popupVariant="glass" />`                                                            |
| A long form, drawer or reading area      | Start solid. Use glass for short floating content when the backdrop helps orient the reader. | `<Drawer variant="glass" … />` or `<Surface variant="solid">…</Surface>`                                                      |
| A favorite, score or vote                | An outline when empty, a colored symbol when selected                                        | `<ReactionButton icon="upvote" aria-label="Upvote" />`                                                                        |

A single theme supplies the two reflected colors, accent, surface and text. A switch, a panel and a tiny heart have different jobs, so the shared colors feed three different rendering techniques.

### Clear controls

[Optics](../src/optics.tsx) chooses how to render every interactive lens. Buttons, icon buttons, toggles, selected segments, switches and sliders supply the shape and the source. Browser decisions live in one place. The same [displacement calculation](../src/refraction.ts) drives SVG, WebGL and the shape of the fallback rim.

| Source                                        | Chromium                  | WebKit               | Firefox              |
| --------------------------------------------- | ------------------------- | -------------------- | -------------------- |
| Ordinary page, including arbitrary animation  | SVG backdrop displacement | Live rim             | Live rim             |
| Image or gradient supplied to a direct button | SVG projection            | SVG projection       | SVG projection       |
| Video supplied to a direct button             | SVG backdrop displacement | WebGL when available | WebGL when available |
| Switch track                                  | SVG projection            | CSS magnification    | SVG projection       |
| Slider and range slider tracks                | SVG projection            | SVG projection       | SVG projection       |

The [button](../src/styles/material.css) has a rounded shoulder with a refractive index of 1.49. A thin reflection follows the perimeter. The middle stays clear so the label remains sharp. The selected segment slides behind the labels, including when you change direction halfway through a move.

A [switch](https://ginows.github.io/facet-react/?path=/story/forms-switch--preferences) has a pale outlined track when off and a filled accent when on. The thumb moves to the logical end in both reading directions. A native checkbox supplies the state to assistive technology. Keep the [switch label](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) stable.

Switches and sliders magnify a decorative copy of their own rail. A convex map sampled at three times the control resolution bends the rail and an SVG filter smooths the edge. The slider bends less along the value axis so the fill endpoint stays close to the actual value. [Projection](../src/projection.tsx) follows the measured range, including inverted and overlapping thumbs.

On iPhone Safari the filtered switch rail could hold the old color until the thumb stopped. For that case alone, Optics clips a taller CSS rail inside the thumb. Its movement cancels the thumb's travel and its fill changes with the original rail. It needs no image decode, observer or frame loop.

One resize observer measures the lenses. A cache holds 32 maps by size, radius and profile. Facet decodes each map before use and gives the filter a new ID when the map changes. This avoids stale WebKit output. Hidden lenses release their filter markup. Controls wider than 1,600 or taller than 160 CSS pixels keep the CSS treatment. Pointer shading updates only while the mouse moves.

### Floating surfaces

[Panels](../src/styles/panels.css) have a thin neutral edge and one broad highlight along the top. The highlight mixes both brand tints at 9% opacity. The brighter paired corner reflections are reserved for controls. The reading surface starts opaque. Where supported, a 15px backdrop blur softens the details behind the text. The base keeps 85% of the surface ink in light mode and 87% in dark mode. Muted text moves a little toward the main text color on this surface.

Menus, pickers, popovers, hover cards, small confirmations and toasts use this finish by default. Larger overlays and toolbars opt in. Set `popupVariant` on `Autocomplete`, `Combobox`, `DatePicker`, `ListSelect` and `MultiSelect`. The native `Select` uses the system menu. On a carousel, `inline` leaves the slide completely visible while `glass` and `solid` float the controls over the bottom of the slide.

A backdrop filter can create a containing block for fixed descendants. Keep app-wide fixed positioning outside filtered cards. Facet's popup portals carry their theme and text direction with them.

### Small symbols

[GlassIcon](../src/glass-icon.tsx), [ReactionButton](../src/reaction-button.tsx) and `Rating` share one SVG renderer. Each silhouette has its own reflected stroke. The fill, light and edge use common gradients. These are scalable illustrations with no backdrop filter, canvas or resize observer. An upvote responds to a press along its axis. A heart compresses slightly before returning to its original shape.

Keep the reaction's action name stable. The optional count is a separate accessible description, and the button's hit area spans the number. The component never increments or stores an application's totals. [The WAI button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) explains pressed state and keyboard behavior.

## Live backdrops and supplied media

Chromium displaced the live page in our stripe test. [WebKit](https://bugs.webkit.org/show_bug.cgi?id=245510) and [Firefox](https://bugzilla.mozilla.org/show_bug.cgi?id=1972363) can accept the same CSS syntax without displacing pixels. For those engines, Optics uses the displacement magnitude as a mask for a tinted rim with native backdrop blur where available. The original page remains visible through the clear center. This fallback does not bend arbitrary HTML.

For full refraction, give [GlassBackground](https://ginows.github.io/facet-react/?path=/docs/surfaces-glassbackground--docs) a CSS background or a decorative video and put a glass button, icon button or toggle directly inside. [Postcard](https://ginows.github.io/facet-react/?path=/story/examples-postcard--coastline&panel=false) shows CSS artwork. [Glass over video](https://ginows.github.io/facet-react/?path=/story/start-here-material--glass-over-video&panel=false) lets you pause the clip and compare a frame with and without a lens.

The [video renderer](../src/video.ts) loads only when a supplied video needs it. A single WebGL2 context per video uploads each presented frame and shares it between the lenses. The shader uses the SVG map's red and green offsets and leaves the center to the video. Facet uses centered cover sizing. Keep the source free of independent CSS transforms and filters. For a remote video, use `crossOrigin="anonymous"` with a server that permits it. Missing WebGL2, denied texture access and context loss fall back to the live rim. If a site blocks data URLs for images, the controls keep their CSS lighting.

### Implementation references

- [Aave Labs](https://aave.com/design/building-glass-for-the-web) demonstrates separate track and video sources, a gentler slider bend, readable selection labels and fresh SVG filter IDs.
- [Liquid Glass for the Web](https://github.com/gentpan/liquidglass) documents cross-engine rendering, including decoding maps before use. [Liquid Glass JS](https://github.com/Amir-Abushanab/liquid-glass-js) also separates known sources from ordinary backdrops.
- [Kube's refraction study](https://kube.io/blog/liquid-glass-css-svg/) explains how surface shape affects displacement. [liquidGL](https://github.com/naughtyduk/liquidGL) takes a different approach with page capture. Facet only uses pixels that the browser supplies or the app explicitly places in the background.

Reduced motion removes travel time and pointer tracking. Where the browser reports increased contrast, reduced transparency or forced colors, controls and panels use solid surfaces and symbols lose their reflections.

## Color and verification

[The palette generator](../scripts/palettes.mjs) specifies OKLCH targets for Lagoon, Cove, Sorbet and Saffron. It varies hue while holding the lightness schedule steady. It reduces chroma at fixed hue and lightness until the color fits sRGB. Gradients interpolate in OKLab. See [CSS Color 4](https://www.w3.org/TR/css-color-4/) for the color spaces and conversion math. Lagoon's light accent is dark teal (`#005d62`), while cyan (`#00c8de`) and yellow-green (`#b8eb66`) supply the reflections. Iris preserves the earlier violet palette.

```sh
npm ci
npx playwright install chromium webkit firefox
npm run test:material
node tests/material.mjs webkit
node tests/material.mjs firefox
node tests/glass.mjs
node tests/refraction.mjs chromium
node tests/refraction.mjs webkit
node tests/refraction.mjs firefox
npm run build-storybook
node tests/video.mjs chromium
node tests/video.mjs webkit
node tests/video.mjs firefox
```

The [material test](../tests/material.mjs) hides the probe text and measures the pixels behind each label. It samples 1,344 rectangles across five built-in palettes and two custom brands, light and dark modes, and multiple backgrounds. Panel tests use both black and white backdrops. The thresholds are 4.5:1 for ordinary text and 3:1 for outline and track tokens. A separate check catches dark marks at the center of the two long button edges on Lagoon.

| Measured locally                                   | Chromium |  WebKit |
| -------------------------------------------------- | -------: | ------: |
| Central stripe contrast retained in the button     |    99.5% |   98.6% |
| Changed edge pixels on a live backdrop             |    32.7% |    8.1% |
| Changed edge pixels with GlassBackground           |    28.7% |   26.0% |
| Changed center pixels with GlassBackground         |       0% |      0% |
| Changed pixels on a medium glass switch thumb      |    35.3% |   26.1% |
| Lowest sampled Lagoon button label contrast, light |  11.21:1 | 11.18:1 |
| Lowest sampled Lagoon button label contrast, dark  |   6.38:1 |  6.28:1 |

The live backdrop test compares the green-channel range in a 52px center strip against a reference pattern. At the edge it counts channel differences greater than 32 out of 255 with only the optical pass turned off. This measures a shaped rim on WebKit and displacement on Chromium. The [refraction test](../tests/refraction.mjs) measures changes over 32 in the red channel. It disables the SVG filter on a striped 52px-high button and disables magnification under a 28px switch thumb. During a toggle it also compares the color above the real rail with the center of the thumb at 20%, 50% and 80% of travel. The fixtures differ, so use each row to compare engines. These are sample measurements from Playwright on macOS, at one device pixel per CSS pixel. The test also checks clipping, resize alignment and keyboard operation. The [interaction checks](../tests/glass.mjs) verify geometry, map reuse after remounting, rating previews and changes to accessibility preferences.

These measurements cover specific sizes, states and backgrounds. Check actual app content, typefaces and custom brands against [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
