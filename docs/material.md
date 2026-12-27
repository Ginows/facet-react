# Glass, motion and color in Facet 0.3

Try [Glass and color](https://ginows.github.io/facet-react/?path=/story/start-here-material--glass-and-color&panel=false). Select **Fine lines**, move the artwork, and switch between permissions. Repeat in dark mode. Leave the pattern still for a moment and watch the button’s edge as the lines pass underneath it.

## What changed

The 0.2.2 button already had displacement. Its light gradient used 53% and 54% tint at the ends and 14% accent near the middle. The segmented track behind its lens was nearly opaque. That combination hid background detail, even with no blur. A second inset edge would have made the surface resemble a faceted jewel.

The new gradient falls to 2% and 1% at the central stops, with 19% and 21% at the ends. Opposite corners carry the two inks. A narrow, continuous reflection follows the outer shape. The center stays open and the label sits above the filter. With no detail under a button, the rim, colored light at the corners and small shadow carry the effect. It will look more restrained on a plain background than over a pattern.

### Reference comparisons

- [Kube’s CSS and SVG refraction study](https://kube.io/blog/liquid-glass-css-svg/) demonstrates a displacement field and a separately lit edge. Facet uses its own rounded rectangle distance field, with a Snell-inspired offset for an index of 1.49. The center reaches zero slope continuously. This is a visual approximation of a lens.
- [Liquid Glass React](https://github.com/rdev/liquid-glass-react) makes displacement and blur easy to compare. For compact controls, the most useful comparison was the low-blur case. Facet leaves blur off and keeps type, focus and hit targets in ordinary HTML.
- [Apple’s material overview](https://developer.apple.com/videos/play/wwdc2025/219/) helped distinguish a moving control from a surface holding content. Panels stay quiet. Buttons, selected options and thumbs can carry glass. Facet uses compact rounded corners and a directional, two-color edge.
- [liquidGL](https://github.com/naughtyduk/liquidGL) illustrates an alternative involving a rendered scene. This library avoids a second rendering of the app, extra GPU contexts and a continuous render loop.

### Rendering and interaction

The browser samples the live backdrop. The canvas in [optics.tsx](../src/optics.tsx) only writes an offset map. It never captures page content. A resize observer updates the map after mount. One quadrant is mirrored, and up to 32 dimension and corner combinations are cached. Controls above 1,600 by 160 CSS pixels in either dimension use the CSS treatment. There is no JavaScript animation loop. The small pointer shadow updates at most once per animation frame on mouse movement.

The segmented control has one traveling lens. Its reflection crosses the labels during the slide and returns behind them at rest. This keeps small glyphs from appearing twice. A switch moves only its thumb and changes track color. Buttons stay in place when hovered. The 125, 210 and 320ms timings distinguish a press from a change of state and a location change.

Use `variant="solid"` on each control where the background is too detailed for readable glass. Where the operating system requests higher contrast or reduced transparency, the glass has a solid fallback. Reduced motion removes travel time and pointer shading.

**Browser limits** · Chromium rendered the SVG backdrop displacement in our checks. Firefox and WebKit rendered the transparent CSS material and light at the edge, with no measurable SVG bending. A browser can accept the CSS syntax without rendering displacement. Expect the same possibility in embedded web views or environments that block `data:` image sources. Facet works without the optical enhancement.

## Measurements

We compared the same 360 × 52 CSS pixel large button and two-option selector at device scale factor 1, using Iris in light mode for both versions. A 45-degree test pattern alternates 7px bands of `#161616` and `#eeeeee`. Center retention is the range of the green channel over the central 52 horizontal pixels divided by the original range of 216. The lens number includes its track. This proxy measures retained detail and is separate from text contrast.

| Engine and control    | 0.2.2 | 0.3.0 |
| --------------------- | ----: | ----: |
| Chromium 161 button   | 86.6% | 99.5% |
| Chromium 161 selector |  2.3% | 45.4% |
| WebKit 27.2 button    | 86.6% | 98.6% |
| WebKit 27.2 selector  |  1.9% | 45.4% |

As a second check, we disabled only the backdrop filter and compared screenshots. In the first 10 rows of the button, excluding 20px on each side, 32.6% of Chromium pixels changed by more than 32 green levels, up from 6.6%. WebKit showed no difference. Edge displacement is a rendering check. Bigger offsets can distort small details, so the selector, slider and switch use lower strength than a primary button.

## Why Lagoon

The palette separates the **interaction color** from the **two reflected colors**. In light mode the accent is deep teal (`#005d62`). Cyan (`#00c8de`) and yellow-green (`#b8eb66`) create a cooler, darker first edge and a lighter second edge. The ink remains dark across the gradient. Dark mode raises accent lightness and lowers the tint targets so the edge stays distinct without overwhelming the label. This was an aesthetic choice informed by the measurements.

[The palette generator](../scripts/palettes.mjs) specifies OKLCH targets for Lagoon, Cove, Sorbet and Saffron. It varies hue while holding the lightness schedule steady. It reduces chroma at fixed hue and lightness until the color fits sRGB, then encodes a hex value. The glass gradient interpolates in OKLab. See [CSS Color 4](https://www.w3.org/TR/css-color-4/) for the color spaces and conversion math. Iris retains the earlier violet accent, tints and neutrals. Application-supplied values pass through unchanged.

## Reproduce the checks

```sh
npm ci
npx playwright install chromium webkit firefox
npm run palettes
npm run test:material
node tests/material.mjs webkit
node tests/material.mjs firefox
```

The [material test](../tests/material.mjs) checks the released styles against the component sources. It samples 1,008 rectangles across five packaged palettes and two custom example brands, two modes and two backgrounds. It records foreground colors, hides only the probe text and measures the composited pixels behind it. The thresholds are 4.5:1 for ordinary text and 3:1 for outline and track tokens. The test also checks that the large button retains over 90% of the central stripe range.

On the Lagoon surface and page backgrounds, the worst sampled large-button label ratio in Chromium was 11.02:1 in light mode and 6.03:1 in dark mode. The same check in WebKit gave 11.03:1 and 5.94:1. This is a regression test for these specific sizes, states and backgrounds. It cannot certify contrast over arbitrary photos, custom brands or all possible component combinations. Check the real content in your app against [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
