import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright'
import { preview } from 'vite'

const engine = process.argv[2] || 'chromium'
const server = await preview({
  configFile: false,
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1', port: 0 },
})
let browser
try {
  browser = await { chromium, firefox, webkit }[engine].launch()
  const page = await browser.newPage({
    viewport: { width: 900, height: 900 },
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(9000)
  await page.goto(
    server.resolvedUrls.local[0] +
      'iframe.html?id=start-here-material--glass-over-video&viewMode=story',
  )
  const video = page.locator('.gv-screen video')
  const optics = page.locator('.gv-screen .fc-optics')
  await video.waitFor()
  await page.waitForFunction(() => document.querySelector('.gv-screen video').readyState >= 2)
  const gpu =
    engine !== 'chromium' &&
    (await page.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2')
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      return Boolean(gl)
    }))
  const filter = engine === 'chromium' ? 'svg' : gpu ? 'canvas' : '.fc-optics-rim'
  await optics.locator(filter).waitFor({ state: 'attached' })
  assert.equal(await video.evaluate((v) => v.paused), true)
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await page.waitForFunction(() => document.querySelector('.gv-screen video').currentTime > 0.3)
  if (gpu) {
    // Check an advancing texture during playback, before pause/seek handlers
    // have a chance to refresh a stale lens.
    const texture = await optics.locator('canvas').evaluate((canvas) => canvas.toDataURL())
    await page.waitForFunction(
      (previous) => document.querySelector('.gv-screen canvas')?.toDataURL() !== previous,
      texture,
    )
  }
  await page.getByRole('button', { name: 'Pause', exact: true }).click()
  // The original loop moves from dark blue to cream here. Compare the
  // same decoded frame with only the optical pass turned off.
  const frames = []
  for (const time of [2, 5]) {
    await video.evaluate(
      (v, t) =>
        new Promise((resolve) => {
          v.requestVideoFrameCallback(() => resolve())
          v.currentTime = t
        }),
      time,
    )
    await page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
    )
    const clip = await optics.boundingBox()
    const frame = await page.screenshot({ clip })
    const disable = await page.addStyleTag({
      content:
        '.gv-screen .fc-optics{backdrop-filter:none!important}.gv-screen :is(canvas,.fc-optics-rim){visibility:hidden}',
    })
    const clear = await page.screenshot({ clip })
    await disable.evaluate((el) => el.remove())
    const sample = await page.evaluate(
      async (images) => {
        const [a, b] = await Promise.all(
          images.map(async (source) => {
            const img = new Image()
            img.src = 'data:image/png;base64,' + source
            await img.decode()
            const c = document.createElement('canvas')
            c.width = img.width
            c.height = img.height
            const ctx = c.getContext('2d')
            ctx.drawImage(img, 0, 0)
            return ctx.getImageData(0, 0, c.width, c.height)
          }),
        )
        let edge = 0,
          center = 0
        for (let y = 0; y < a.height; y++)
          for (let x = 0; x < a.width; x++) {
            const pos = (y * a.width + x) * 4 + 1
            if (Math.abs(a.data[pos] - b.data[pos]) < 12) continue
            if (Math.min(x, y, a.width - 1 - x, a.height - 1 - y) < 12) edge++
            else center++
          }
        const green = (y) => {
          let total = 0
          for (let x = 45; x < 95; x++) total += a.data[(y * a.width + x) * 4 + 1]
          return Math.round(total / 50)
        }
        return { edge, center, rim: green(3), face: green(Math.floor(a.height / 2)) }
      },
      [frame, clear].map((buf) => buf.toString('base64')),
    )
    frames.push(sample)
  }
  console.log(engine, filter, frames)
  for (const frame of frames) {
    assert.ok(frame.center < 40, 'The optical pass changed the label area')
    assert.ok(frame.edge > 60, 'No visible effect on the edge')
  }
  for (const band of ['face', 'rim'])
    assert.ok(
      frames[1][band] - frames[0][band] > 60,
      'The lens kept an earlier video frame at the ' + band,
    )
  const overlay = page.getByRole('switch', { name: 'Show overlay' })
  await overlay.click()
  assert.equal(await optics.count(), 0)
  await overlay.click()
  await optics.locator(filter).waitFor({ state: 'attached' })
  if (engine !== 'chromium') {
    // A missing graphics context must leave live footage and a clear center.
    await overlay.click()
    await page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
    )
    await page.evaluate(() => {
      const get = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind === 'webgl2' ? null : get.call(this, kind, ...args)
      }
    })
    await overlay.click()
    await optics.locator('.fc-optics-rim').waitFor()
    assert.equal(await optics.locator('canvas').count(), 0)
  }
  await page.setViewportSize({ width: 340, height: 740 })
  for (const name of ['Toggle', 'Switch', 'Slider', 'Panel']) {
    await page.getByRole('button', { name, exact: true }).click()
    await page.locator('.gv-screen ' + (name === 'Panel' ? '.fc-surface' : '.fc-optics')).waitFor()
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    )
  }
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  await server.close()
}
