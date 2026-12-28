import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { chromium, firefox, webkit } from 'playwright'

const { outputFiles } = await build({
  entryPoints: ['tests/refraction.tsx'],
  bundle: true,
  jsx: 'automatic',
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const engine = process.argv[2] ?? 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
try {
  const page = await browser.newPage({
    viewport: { width: 424, height: 480 },
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(5000)
  await page.setContent('<!doctype html><meta charset="utf-8"><div id="sample"></div>')
  await page.addStyleTag({ path: 'dist/styles.css' })
  await page.addScriptTag({ content: outputFiles[0].text })
  const track = page.locator('.fc-track')
  const webkitSwitch = engine === 'webkit'
  await track.locator(webkitSwitch ? '.fc-switch-fallback' : 'g[filter] .fc-switch-image').waitFor()
  assert.equal(await track.locator('svg').count(), webkitSwitch ? 0 : 1)
  assert.equal(await track.locator('.fc-switch-fallback').count(), webkitSwitch ? 1 : 0)
  await page.waitForFunction(() => document.querySelectorAll('.fc-slider g[filter]').length === 3)
  await page.waitForFunction(
    () => document.querySelectorAll('.fc-glass-background g[filter]').length === 3,
  )
  const formKeys = await page.locator('form').evaluate((el) => Array.from(new FormData(el).keys()))
  assert.deepEqual(formKeys, ['notify', 'volume'], 'Disabled sliders must not submit values')
  await page.evaluate(() =>
    Promise.all(
      Array.from(document.querySelectorAll('.fc-optics feImage'), (node) => {
        const img = new Image()
        img.src = node.getAttribute('href')
        return img.decode()
      }),
    ),
  )
  const button = page.getByRole('button', { name: 'View print' })
  assert.equal(await button.locator('foreignObject').count(), 1)
  assert.equal(
    await page.getByRole('button', { name: 'Separate surface' }).locator('foreignObject').count(),
    0,
  )
  assert.equal(await page.getByRole('button', { name: 'Solid' }).locator('.fc-optics').count(), 0)

  // A supported CSS declaration is no proof that pixels bend. Compare the
  // same controls without magnification. Keep the highlights and artwork.
  const settle = () =>
    page.evaluate(async () => {
      await document.fonts.ready
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    })
  await settle()
  const shots = async () => (await page.screenshot()).toString('base64')
  const filtered = await shots()
  const style = await page.addStyleTag({
    content: '.fc-optics g { filter:none !important } .fc-switch-fallback { visibility:hidden }',
  })
  await settle()
  const flat = await shots()
  await style.evaluate((el) => el.remove())
  const metrics = await page.evaluate(
    async ({ filtered, flat }) => {
      async function read(png) {
        const image = new Image()
        image.src = 'data:image/png;base64,' + png
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.width
        canvas.height = image.height
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        ctx.drawImage(image, 0, 0)
        return ctx
      }
      const a = await read(filtered),
        b = await read(flat)
      return Array.from(document.querySelectorAll('form .fc-optics'), (lens, i) => {
        const { x, y, width, height } = lens.getBoundingClientRect()
        const data = [a, b].map((ctx) => ctx.getImageData(x, y, width, height).data)
        const region = [
          { total: 0, changed: 0 },
          { total: 0, changed: 0 },
        ]
        for (let j = 0; j < data[0].length; j += 4) {
          const row = Math.floor(j / 4 / width)
          const col = (j / 4) % width
          const edge = Math.min(row, height - row - 1, col, width - col - 1)
          const zone = region[!i && edge >= 12 ? 1 : 0]
          zone.total++
          if (Math.abs(data[0][j] - data[1][j]) > 32) zone.changed++
        }
        return region.map(({ total, changed }) =>
          total ? Math.round((changed * 1000) / total) / 10 : 0,
        )
      })
    },
    { filtered, flat },
  )
  console.log(engine, 'changed pixels (%) [button edge, center], switch, slider, range', metrics)
  assert.ok(metrics[0][0] > 10, 'The artwork should bend at the rim')
  assert.ok(metrics[0][1] < 3, 'The button center should stay clear')
  assert.ok(metrics[1][0] > 10, 'The switch should visibly magnify its track')
  assert.ok(
    metrics.slice(2).every(([change]) => change > 3),
    'Both slider types should magnify their tracks',
  )

  // Hide the original painting. The filtered copy must stay within the
  // button, even on WebKit where foreignObject can escape the SVG viewport.
  const mask = await page.addStyleTag({
    content: '.fc-glass-background > .fc-art { visibility:hidden }',
  })
  const outside = () => page.screenshot({ clip: { x: 12, y: 12, width: 220, height: 9 } })
  await settle()
  const margin = await outside()
  const hide = await page.addStyleTag({
    content: '.fc-glass-background .fc-optics { visibility:hidden }',
  })
  await settle()
  assert.ok(margin.equals(await outside()), 'Filtered artwork escaped the lens')
  await hide.evaluate((el) => el.remove())
  await mask.evaluate((el) => el.remove())

  // Dynamic size, keyboard and direction changes should not offset the art.
  const align = async () => {
    await settle()
    const delta = await page.evaluate(() => {
      const errors = []
      for (const img of document.querySelectorAll(
        '.fc-optics foreignObject, .fc-slider .fc-optics rect',
      )) {
        const slider = img.closest('.fc-slider')
        const source = slider
          ? slider.querySelector(img.localName === 'rect' ? '.fc-rail' : '.fc-rail > span')
          : img.closest('.fc-glass-background').querySelector('.fc-art')
        const a = source.getBoundingClientRect()
        const b = img.getBoundingClientRect()
        // During a drag, the glass stretches around its center. Measure
        // alignment in the stationary Radix wrapper's coordinate space.
        const lens = img.ownerSVGElement.getBoundingClientRect()
        const anchor = slider
          ? img.closest('.fc-thumb').parentElement.getBoundingClientRect()
          : lens
        for (const field of ['left', 'top', 'right', 'bottom']) {
          const horizontal = field === 'left' || field === 'right'
          const start = horizontal ? 'left' : 'top'
          const size = horizontal ? 'width' : 'height'
          const position = anchor[start] + ((b[field] - lens[start]) * anchor[size]) / lens[size]
          errors.push(Math.abs(a[field] - position))
        }
      }
      return Math.max(...errors)
    })
    assert.ok(delta <= 1, 'Layer misalignment in CSS pixels: ' + delta)
  }
  await align()
  await page.getByRole('button', { name: 'Solid' }).evaluate((el) => (el.style.width = '140px'))
  await align()
  const slider = page.getByRole('slider', { name: 'Volume' })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addStyleTag({ content: ':root {--facet-quick:0s}' })
  const start = await slider.boundingBox()
  await page.mouse.move(start.x + 15, start.y + 13)
  await page.mouse.down()
  await settle()
  await page.mouse.move(start.x + 70, start.y + 13, { steps: 5 })
  await align()
  await page.mouse.up()
  assert.ok(Number(await slider.getAttribute('aria-valuenow')) > 30)
  await align()
  // Sample the magnified band above the real rail during travel. A stale
  // layer can look correct at both endpoints while holding the old color.
  const sw = page.getByRole('switch', { name: 'Notify' })
  const timing = await page.addStyleTag({
    content: '.fc-track { --facet-glide: 1s; --facet-move: 1s; --facet-ease: linear }',
  })
  await sw.evaluate((el) => {
    el.click()
    for (const a of el.parentElement.getAnimations({ subtree: true })) a.pause()
  })
  const samples = []
  for (const time of [200, 500, 800]) {
    await track.evaluate((el, ms) => {
      for (const a of el.getAnimations({ subtree: true })) a.currentTime = ms
    }, time)
    await settle()
    const thumb = await track.locator('.fc-optics').boundingBox()
    const rail = await track.boundingBox()
    assert.ok(Math.abs(thumb.x - rail.x - 22 * (1 - time / 1000)) < 1, 'Thumb travel')
    const png = await page.screenshot({ clip: thumb })
    const red = await page.evaluate(async (data) => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + data
      await img.decode()
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.drawImage(img, 0, 0)
      return [5, 14].map((y) => ctx.getImageData(14, y, 1, 1).data[0])
    }, png.toString('base64'))
    assert.ok(Math.abs(red[0] - red[1]) < 40, 'Lens and track diverged: ' + red)
    samples.push(red[0])
  }
  assert.ok(samples[0] + 50 < samples[1] && samples[1] < samples[2], 'Stale lens: ' + samples)
  await track.evaluate((el) => {
    for (const a of el.getAnimations({ subtree: true })) a.finish()
  })
  await timing.evaluate((el) => el.remove())
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await sw.click()
  const offset = () =>
    page
      .locator('.fc-track')
      .evaluate((el) =>
        Math.round(
          el.firstElementChild.getBoundingClientRect().left - el.getBoundingClientRect().left,
        ),
      )
  assert.equal(await offset(), 22)
  await sw.press('Space')
  assert.equal(await sw.isChecked(), false)
  assert.equal(await offset(), 0)
  await page.locator('.fc-theme').evaluate((el) => (el.dir = 'rtl'))
  await align()
  assert.equal(await offset(), 22)
  await sw.click()
  assert.equal(await sw.isChecked(), true)
  assert.equal(await offset(), 0)
  const previous = await button.locator('filter').getAttribute('id')
  await page.setViewportSize({ width: 328, height: 480 })
  await button.locator(`filter:not([id="${previous}"])`).waitFor({ state: 'attached' })
  await page.getByRole('slider', { name: 'Volume' }).press('End')
  await page.getByRole('slider', { name: 'Start' }).press('ArrowRight')
  await align()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
