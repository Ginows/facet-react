import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'

// Exercise the actual release file with the network disconnected.
const engine = process.argv[2] ?? 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
try {
  const page = await browser.newPage({
    offline: true,
    viewport: { width: 1160, height: 840 },
    reducedMotion: 'reduce',
  })
  const issues = []
  page.on('pageerror', (error) => issues.push(error.message))
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) issues.push(req.url())
  })
  page.setDefaultTimeout(7500)
  const button = (name) => page.getByRole('button', { name, exact: typeof name === 'string' })
  async function visit(name, title) {
    await page.getByRole('link', { name, exact: true }).click()
    await page.getByRole('heading', { name: title, level: 1 }).waitFor()
    for (const width of [320, 740, 1160]) {
      await page.setViewportSize({ width, height: 840 })
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready
        return document.documentElement.scrollWidth - window.innerWidth
      })
      assert.ok(overflow <= 1, name + ' overflows by ' + overflow + ' pixels at width ' + width)
    }
  }

  await page.goto(pathToFileURL('preview.html').href)
  await button('Invite').waitFor()
  await button('Brand').click()
  const palette = page.getByLabel('Palette', { exact: true })
  assert.equal(await palette.inputValue(), 'Lagoon')
  await palette.selectOption('Iris')
  const lens = page.locator('.lab .fc-lens').first()
  await page.getByRole('radio', { name: 'Can view' }).click()
  assert.equal(await lens.evaluate((e) => getComputedStyle(e).transitionDuration), '0s')
  assert.equal(await lens.evaluate((el) => el.getAnimations().length), 0)

  await visit('Pressroom', 'Print library')
  await button('New print').click()
  await page.getByLabel('Print title').fill('Evening tide')
  await button('Add to library').click()
  await button(/Open Evening tide/).click()
  await button('Increase').click()
  const download = page.waitForEvent('download')
  await button('Download Evening tide as SVG').click()
  const image = await download
  assert.match(await readFile(await image.path(), 'utf8'), /^<svg .*viewBox=/)
  await button('Add to queue').click()
  await button(/^Queue/).click()
  await page.getByRole('table', { name: '7 copies across 3 designs' }).waitFor()

  await visit('Reactions', 'Pick a cover')
  const upvote = button('Upvote In bloom')
  assert.equal(await upvote.getAttribute('aria-pressed'), 'false')
  // Clicking the displayed count must press the same native toggle.
  const box = await upvote.boundingBox()
  await page.mouse.click(box.x + box.width - 16, box.y + box.height / 2)
  assert.equal(await upvote.getAttribute('aria-pressed'), 'true')
  assert.equal(await button('Upvote Last ferry').getAttribute('aria-pressed'), 'false')
  assert.equal(await upvote.locator('svg').getAttribute('data-finish'), 'glass')
  await button('Change inks for In bloom').click()
  const menu = page.getByRole('menu')
  await menu.waitFor()
  assert.equal(await menu.getAttribute('data-variant'), 'glass')
  await menu.getByRole('menuitem', { name: 'Cherry' }).click()
  await page.getByRole('radio', { name: 'Solid' }).click()
  assert.equal(await upvote.locator('svg').getAttribute('data-finish'), 'solid')
  await button('Dark mode').click()
  await button('Change inks for Last ferry').click()
  await menu.waitFor()
  assert.equal(await menu.getAttribute('data-facet-theme'), 'dark')
  assert.equal(await menu.getAttribute('data-variant'), 'solid')
  await page.keyboard.press('Escape')
  await menu.waitFor({ state: 'hidden' })

  await visit('Variants', 'Component variants')
  await page.getByRole('radio', { name: 'Solid' }).click()
  await page.getByLabel('Fields', { exact: true }).selectOption('underline')
  assert.equal(await button('Save proof').getAttribute('data-variant'), 'solid')
  assert.equal(
    await page.getByRole('textbox', { name: 'Title' }).getAttribute('data-variant'),
    'underline',
  )
  await visit('Glass & color', 'Glass, in motion.')
  await button('Fine lines').click()
  await visit('Catalog', 'Component catalog')
  assert.equal(
    await page.locator('a[href^="https://ginows.github.io/facet-react/?path=/docs"]').count(),
    Object.values(JSON.parse(await readFile('stories/catalog.json', 'utf8'))).flat().length,
  )
  await visit('Playground', /Facet/)
  assert.equal(await palette.inputValue(), 'Iris')
  assert.deepEqual(issues, [])
  console.log(engine, browser.version(), 'offline playground passed')
} finally {
  await browser.close()
}
