import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { chromium } from 'playwright'

const { outputFiles } = await build({
  entryPoints: ['tests/glass.tsx'],
  bundle: true,
  jsx: 'automatic',
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.setDefaultTimeout(5000)
  await page.setContent('<!doctype html><meta charset="utf-8"><div id="sample"></div>')
  await page.addStyleTag({ path: 'dist/styles.css' })
  await page.evaluate(() => {
    window.lenses = { observers: 0, active: 0, maps: 0 }
    const seen = new WeakSet()
    window.ResizeObserver = class extends ResizeObserver {
      observe(node, options) {
        if (node.classList.contains('fc-optics')) {
          if (!seen.has(this)) {
            seen.add(this)
            window.lenses.observers++
          }
          window.lenses.active++
        }
        super.observe(node, options)
      }
      unobserve(node) {
        if (node.classList.contains('fc-optics')) window.lenses.active--
        super.unobserve(node)
      }
    }
    const encode = HTMLCanvasElement.prototype.toDataURL
    HTMLCanvasElement.prototype.toDataURL = function (...args) {
      window.lenses.maps++
      return encode.apply(this, args)
    }
  })
  await page.addScriptTag({ content: outputFiles[0].text })
  async function checkMounted() {
    await page.waitForFunction(() => document.querySelectorAll('feDisplacementMap').length === 51)
    assert.deepEqual(await page.evaluate(() => window.lenses), {
      observers: 1,
      active: 51,
      maps: 4,
    })
    assert.ok(
      await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map((el) => el.id)
        return new Set(ids).size === ids.length
      }),
      'Each inline SVG must reference its own definitions',
    )
  }
  await checkMounted()
  const mount = page.getByRole('button', { name: 'Mount controls' })
  await mount.click()
  await page.waitForFunction(() => window.lenses.active === 0)
  await mount.click()
  await checkMounted()
  const sizes = await page
    .locator('.fc-track')
    .evaluateAll((nodes) =>
      nodes.map((el) => [
        el.offsetHeight,
        parseFloat(getComputedStyle(el, '::before').height),
        el.firstElementChild.offsetHeight,
      ]),
    )
  assert.deepEqual(sizes, [
    [26, 10, 22],
    [32, 14, 28],
    [38, 16, 34],
  ])
  const medium = page.getByRole('switch', { name: 'md' })
  await medium.click()
  assert.equal(await medium.isChecked(), false)
  const score = () =>
    page
      .locator('.fc-rating .fc-symbol-body')
      .evaluateAll((nodes) => nodes.map((n) => Number(getComputedStyle(n).fillOpacity)))
  assert.deepEqual(await score(), [1, 1, 1, 0, 0])
  await page.getByRole('radio', { name: '1 star' }).hover()
  assert.deepEqual(await score(), [1, 0, 0, 0, 0])
  await page.getByRole('radio', { name: '5 stars' }).hover()
  assert.deepEqual(await score(), [1, 1, 1, 1, 1])
  await page.mouse.move(0, 0)
  assert.deepEqual(await score(), [1, 1, 1, 0, 0])

  const client = await page.context().newCDPSession(page)
  for (const name of ['prefers-reduced-transparency', 'prefers-contrast', 'forced-colors']) {
    const value = {
      'prefers-reduced-transparency': 'reduce',
      'prefers-contrast': 'more',
      'forced-colors': 'active',
    }[name]
    await client.send('Emulation.setEmulatedMedia', { features: [{ name, value }] })
    assert.equal(await page.evaluate((q) => matchMedia(q).matches, `(${name}: ${value})`), true)
    await page.waitForFunction(() => document.querySelectorAll('feDisplacementMap').length === 0)
    const panel = await page.locator('.fc-surface').evaluate((el) => {
      const style = getComputedStyle(el)
      return [
        style.backgroundImage,
        style.backdropFilter,
        getComputedStyle(el.querySelector('.fc-symbol-light')).display,
      ]
    })
    assert.deepEqual(panel, ['none', 'none', 'none'])
    await client.send('Emulation.setEmulatedMedia', { features: [] })
    await checkMounted()
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const save = page.locator('.fc-reaction')
  await save.hover()
  await page.mouse.down()
  assert.equal(await save.locator('svg').evaluate((el) => getComputedStyle(el).transform), 'none')
  await page.mouse.up()
  assert.equal(await save.getAttribute('aria-pressed'), 'false')
  assert.deepEqual(errors, [])
  console.log('Glass checks passed for geometry, caching, rating, and accessibility preferences')
} finally {
  await browser.close()
}
