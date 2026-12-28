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

[Optics](../src/optics.tsx) draws the lenses for buttons, toggles, selected segments, switches and sliders. Its action and selection profiles bend detail at the edge and leave a clear center. The thumb profile magnifies the narrow track through the middle and tapers back to its original width at the sides.

On a [switch](https://ginows.github.io/facet-react/?path=/story/forms-switch--preferences), off uses a pale outlined track and on uses a filled accent. The glass thumb moves to the logical end when checked, including in right-to-left layouts. A native checkbox supplies the state to assistive technology. Keep the [switch label](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) stable. On a slider, the selected portion is thicker so its length is visible even in grayscale.

The [CSS material](../src/styles/material.css) concentrates tint at opposite corners. At the two inner stops of the button gradient only 2% and 1% of the respective tints remain. A thin linear reflection follows the outer perimeter. Dark angular stops in the older reflection crossed the top and bottom of wide controls. The replacement keeps shadows outside the face and leaves out the second inner outline. There is no blur across the button.

[Refraction](../src/refraction.ts) generates a pair of offsets for each point. For a button it uses a refractive index of 1.49 and a rounded edge. For a thumb it uses a convex profile sampled at three times the resolution of the small control. The SVG filter smooths the tiny track silhouette after sampling. A small offscreen 2D canvas encodes offsets for both profiles. It never reads pixels from the page.

Two sources can feed that filter.

- On an ordinary layout, the browser supplies the live backdrop if it supports SVG displacement in `backdrop-filter`.
- For a track or a supplied image, [projection](../src/projection.tsx) positions the matching decorative layer inside a clipped SVG. A switch moves that layer opposite its thumb. Sliders follow the measured range. [GlassBackground](https://ginows.github.io/facet-react/?path=/docs/start-here-glass-and-refraction--docs) supplies the same CSS image or gradient to the surface and its direct glass buttons. Text and controls stay outside the filter.

One resize observer per library instance measures the lenses. A bounded cache holds 32 combinations of width, height, corner radius and lens shape. Hidden lenses release their filter markup. Controls wider than 1,600 or taller than 160 CSS pixels keep the CSS treatment. Pointer shading updates only while the mouse moves, at most once per animation frame.

### Floating surfaces

[Panels](../src/styles/panels.css) share a background, rim and shadow rules. The reading surface starts opaque. Where supported, a 15px backdrop blur softens the details behind the text. The base keeps 85% of the surface ink in light mode and 87% in dark mode. Reflections sit near the corners. Muted text moves a little toward the main text color on this surface.

Menus, pickers, popovers, hover cards, small confirmations and toasts use this finish by default. Larger overlays and toolbars opt in. Set `popupVariant` on `Autocomplete`, `Combobox`, `DatePicker`, `ListSelect` and `MultiSelect`. The native `Select` uses the system menu. On a carousel, `inline` leaves the slide completely visible while `glass` and `solid` float the controls over the bottom of the slide.

A backdrop filter can create a containing block for fixed descendants. Keep app-wide fixed positioning outside filtered cards. Facet's popup portals carry their theme and text direction with them.

### Small symbols

[GlassIcon](../src/glass-icon.tsx), [ReactionButton](../src/reaction-button.tsx) and `Rating` share one SVG renderer. Each silhouette has its own reflected stroke. The fill, light and edge use common gradients. These are scalable illustrations with no backdrop filter, canvas or resize observer. An upvote responds to a press along its axis. A heart compresses slightly before returning to its original shape.

Keep the reaction's action name stable. The optional count is a separate accessible description, and the button's hit area spans the number. The component never increments or stores an application's totals. [The WAI button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) explains pressed state and keyboard behavior.

## Browser behavior and the WebGL decision

In our live backdrop test, Chromium displaced details near a glass edge. WebKit and Firefox retained the CSS reflections and transparent center. [WebKit tracks this limitation](https://bugs.webkit.org/show_bug.cgi?id=245510). A browser may accept the CSS syntax without applying displacement.

The projected version bends a known source in all three engines. We also tested Safari on iPhone 17 simulators running iOS 26.5 and 27.3. Open [Postcard](https://ginows.github.io/facet-react/?path=/story/examples-postcard--coastline&panel=false) to move the sun, change the palette and see the tide lines bend inside the button. Use regular CSS backgrounds such as centered cover images and gradients. Keep the controls directly inside the background. Live video, independently animated layers and arbitrary foreground content are outside the projection. A policy that blocks data URLs for images can prevent the displacement map from loading. Test your own embedded browsers and security policy.

A shader is a good fit when an app already owns the scene behind the glass. General React components have no such guarantee. For example, [liquidGL](https://github.com/naughtyduk/liquidGL) builds a snapshot of the background. [Chrome's HTML-in-canvas path](https://developer.chrome.com/docs/web-platform/html-in-canvas/webgl) uploads a prepared DOM subtree as a texture. Both approaches require a source for the pixels and coordination when that source changes. Facet keeps DOM content in the regular document flow and needs no GPU context, page capture, texture refresh or extra app provider. [Kube's refraction study](https://kube.io/blog/liquid-glass-css-svg/) illustrates the displacement technique.

The selected segment moves a single lens. Its reflection passes over labels in transit and returns behind them at rest. Buttons stay in place on hover. The switch moves its thumb over a 10, 14 or 16px rail depending on size. Reduced motion removes travel time and pointer tracking. Where the browser reports increased contrast, reduced transparency or forced colors, controls and panels use solid surfaces and symbols lose their reflections.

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
```

The [material test](../tests/material.mjs) hides the probe text and measures the pixels behind each label. It samples 1,344 rectangles across five built-in palettes and two custom brands, light and dark modes, and multiple backgrounds. Panel tests use both black and white backdrops. The thresholds are 4.5:1 for ordinary text and 3:1 for outline and track tokens. A separate check catches dark marks at the center of the two long button edges on Lagoon.

| Measured on 0.5.0                                  | Chromium |  WebKit |
| -------------------------------------------------- | -------: | ------: |
| Central stripe contrast retained in the button     |    99.5% |   98.6% |
| Changed edge pixels on a live backdrop             |    32.7% |      0% |
| Changed edge pixels with GlassBackground           |    28.7% |   26.0% |
| Changed center pixels with GlassBackground         |       0% |      0% |
| Changed pixels on a medium glass switch thumb      |    35.3% |   32.1% |
| Lowest sampled Lagoon button label contrast, light |  11.21:1 | 11.18:1 |
| Lowest sampled Lagoon button label contrast, dark  |   6.38:1 |  6.28:1 |

The live backdrop test compares the green-channel range in a 52px center strip against a reference pattern. At the edge it counts channel differences greater than 32 out of 255 with only the filter turned off. The [projected image test](../tests/refraction.mjs) measures changes over 32 in the red channel using a diagonal stripe pattern on a 52px-high button and an accent track under a 28px switch thumb. The fixtures differ, so use each row to compare engines. These are sample measurements from Playwright on macOS, at one device pixel per CSS pixel. The test also checks clipping, resize alignment and keyboard operation. The [interaction checks](../tests/glass.mjs) verify geometry, map reuse after remounting, rating previews and changes to accessibility preferences.

These measurements cover specific sizes, states and backgrounds. Check actual app content, typefaces and custom brands against [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
