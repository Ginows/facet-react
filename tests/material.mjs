import { chromium, webkit, firefox } from 'playwright'
import { build } from 'esbuild'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const result = await build({
  entryPoints: ['tests/material.tsx'],
  bundle: true,
  jsx: 'automatic',
  write: false,
  loader: { '.woff2': 'dataurl' },
  outfile: 'material.js',
  define: { 'process.env.NODE_ENV': '"production"' },
})
const css = await readFile('dist/styles.css', 'utf8')
const font = await readFile('dist/font.css', 'utf8')
const face = await readFile('dist/jakarta.woff2', 'base64')
const engine = process.argv[2] ?? 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch()
try {
  const page = await browser.newPage({
    viewport: { width: 830, height: 800 },
    deviceScaleFactor: 1,
  })
  await page.setContent(
    '<!doctype html><meta charset="utf-8"><style>body{margin:0}</style><div id="sample"></div>',
  )
  await page.addStyleTag({
    content:
      css +
      font.replace('./jakarta.woff2', 'data:font/woff2;base64,' + face) +
      result.outputFiles.find((f) => f.path.endsWith('.css')).text,
  })
  await page.addScriptTag({ content: result.outputFiles.find((f) => f.path.endsWith('.js')).text })
  await page.waitForSelector('[data-probe]')
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  })
  const panel = await page
    .locator('.fc-surface[data-variant="glass"]')
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el)
      return { color: style.backgroundColor, gradient: style.backgroundImage }
    })
  assert.notEqual(panel.color, 'rgba(0, 0, 0, 0)', 'Missing reading surface')
  assert.match(panel.gradient, /radial-gradient/, 'Missing panel reflections')
  // Clipping button contents should leave every pixel outside the border
  // box unchanged. The button's own shadow and outline stay in both shots.
  const surroundings = (style) =>
    page.screenshot({
      fullPage: true,
      mask: [page.locator('.fc-button')],
      style,
    })
  const normal = await surroundings()
  const clipped = await surroundings('.fc-button { overflow: hidden }')
  assert.ok(normal.equals(clipped), 'Button styles escaped their bounds')

  const button = await page.locator('[data-preset="Lagoon light"] .fc-button').first().boundingBox()
  // Read the foreground before hiding only the glyphs. Actual composited pixels
  // underneath the labels include tints, refraction, shadows and the host surface.
  const metrics = await page.evaluate(() => {
    // color-mix may serialize as color(srgb ...) or oklab(...), depending
    // on the engine. Resolve all inks to the PNG's sRGB color space.
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    return [...document.querySelectorAll('[data-probe]')].map((node) => {
      const { x, y, width, height } = node.getBoundingClientRect()
      ctx.fillStyle = getComputedStyle(node).color
      ctx.fillRect(0, 0, 1, 1)
      return {
        x,
        y,
        width,
        height,
        fg: [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3),
        token: node.dataset.probe,
        source: node.closest('[data-preset]').dataset.preset,
        back: node.closest('[data-back]').dataset.back,
      }
    })
  })
  await page.addStyleTag({ content: '[data-probe]{color:transparent!important}' })
  const png = (await page.screenshot({ fullPage: true })).toString('base64')
  // Compare only the stripe target. Syntax support alone does not mean
  // an engine actually applies an SVG filter to the backdrop.
  await page.addStyleTag({
    content:
      '#probe .fc-optics{backdrop-filter:none!important} #probe .fc-optics-rim{display:none}',
  })
  const unfiltered = (
    await page.screenshot({ clip: { x: 0, y: 0, width: 408, height: 92 } })
  ).toString('base64')
  const values = await page.evaluate(
    async ({ png, metrics, unfiltered, button }) => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + png
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const rgb = ctx.getImageData(0, 0, img.width, img.height).data
      function linear(x) {
        x /= 255
        return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
      }
      const lum = (r, g, b) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
      const groups = {}
      const failures = []
      for (const { x, y, width, height, fg, source, back, token } of metrics) {
        let worst = 99
        const ink = lum(...fg)
        for (let j = Math.ceil(y); j < Math.floor(y + height); j++)
          for (let i = Math.ceil(x); i < Math.floor(x + width); i++) {
            const p = (j * img.width + i) * 4
            const paper = lum(rgb[p], rgb[p + 1], rgb[p + 2])
            worst = Math.min(worst, (Math.max(ink, paper) + 0.05) / (Math.min(ink, paper) + 0.05))
          }
        const nontext = ['outline', 'track'].includes(token)
        const k = nontext ? 'line' : token
        const row = (groups[source] ??= {})
        row[k] = Math.min(row[k] ?? 99, Math.floor(worst * 100) / 100)
        if (!(worst >= (nontext ? 3 : 4.5)) || worst === 99)
          failures.push({ source, token, back, worst })
      }
      const cx = 204,
        cy = 46
      const lights = []
      for (let x = cx - 26; x < cx + 26; x++) lights.push(rgb[(cy * img.width + x) * 4 + 1])
      const transmission = (Math.max(...lights) - Math.min(...lights)) / (238 - 22)
      const ref = new Image()
      ref.src = 'data:image/png;base64,' + unfiltered
      await ref.decode()
      ctx.drawImage(ref, 0, 0)
      const flat = ctx.getImageData(0, 0, 408, 92).data
      let changed = 0
      for (let y = 20; y < 30; y++)
        for (let x = 44; x < 364; x++) {
          if (Math.abs(rgb[(y * img.width + x) * 4 + 1] - flat[(y * 408 + x) * 4 + 1]) > 32)
            changed++
        }
      // A grey stop in the old conic rim left a dark line through the middle
      // of both long edges. Probe both edges on a plain, light background.
      let rim = 255
      for (const y of [Math.ceil(button.y), Math.floor(button.y + button.height) - 1]) {
        for (
          let x = Math.ceil(button.x + button.width * 0.35);
          x < button.x + button.width * 0.65;
          x++
        ) {
          const index = (y * img.width + x) * 4
          rim = Math.min(rim, rgb[index + 1])
        }
      }
      return { groups, failures, transmission, rim, edge: changed / 3200 }
    },
    { png, metrics, unfiltered, button },
  )
  console.table(values.groups)
  console.log('Center contrast retained on the stripe test', values.transmission)
  console.log('Edge pixels changed on the stripe test', values.edge)
  assert.ok(values.edge > (engine === 'chromium' ? 0.15 : 0.025), 'The glass lost its curved edge')
  assert.ok(values.transmission > 0.9)
  console.log('Sampled label and boundary rectangles', metrics.length)
  console.log('Lowest green value at the middle of the wide rim', values.rim)
  assert.ok(values.rim >= 224, 'Dark marks on the rim')
  assert.ok(metrics.length >= 1344, 'Incomplete contrast matrix')
  assert.deepEqual(values.failures, [])
} finally {
  await browser.close()
}
