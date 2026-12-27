import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { preview } from 'vite'

// The Controls panel can update a prop even if a fresh visit drops it from the
// URL. Exercise the built preview with a new navigation for every documented choice.
const { entries } = JSON.parse(await readFile('storybook-static/index.json', 'utf8'))
const stories = Object.values(entries).filter((entry) => entry.name === 'Playground')
const guide = await readFile('stories/Choosing.mdx', 'utf8')
const table = guide.split('## Surfaces at a glance')[1].split('## Other independent choices')[0]
const components = new Map()
for (const row of table
  .split('\n')
  .filter((line) => line.startsWith('| '))
  .slice(2)) {
  const [, names, values] = row.split('|')
  const variants = values.replaceAll('`', '').trim().split(', ')
  for (const name of names.trim().split(', ')) {
    assert.ok(!components.has(name), 'Duplicate variant list for ' + name)
    const story = stories.find((entry) => entry.title.endsWith('/' + name))
    assert.ok(story, 'Missing Playground story for ' + name)
    components.set(name, { id: story.id, variants })
  }
}
assert.ok(components.size >= 32, 'Incomplete variant guide')

const server = await preview({
  configFile: false,
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1', port: 0 },
})
let browser
try {
  browser = await chromium.launch()
  const base = server.resolvedUrls.local[0]
  const page = await browser.newPage({
    reducedMotion: 'reduce',
    viewport: { width: 720, height: 600 },
  })
  page.setDefaultTimeout(7500)
  const root = page.locator('#storybook-root')
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  let checked = 0

  for (const [name, { id, variants }] of components) {
    for (const variant of variants) {
      const url = new URL('iframe.html', base)
      url.search = new URLSearchParams({ viewMode: 'story', id, args: 'variant:' + variant })
      await page.goto(url.href, { waitUntil: 'domcontentloaded' })
      const attr = name === 'Toggle' || name === 'ToggleGroup' ? 'data-material' : 'data-variant'
      const button = ['Button', 'IconButton', 'FloatingActionButton'].includes(name)
      const value = button && variant === 'glass' ? 'primary' : variant
      const control = root.locator(`[${attr}="${value}"]`).first()
      await control.waitFor({ state: 'attached' }).catch((cause) => {
        throw new Error(
          `${name} lost variant="${variant}" on a fresh page. Set the initial story args.`,
          { cause },
        )
      })
      checked++
    }
  }
  assert.deepEqual(errors, [])
  console.log(`Verified ${checked} variant links across ${components.size} components`)
  // MDX accepts a Markdown table as a paragraph when GFM is disabled. A
  // successful build alone cannot tell us whether readers can use the table.
  const guides = [
    ['brand-colors-and-fonts', 'Palette keys'],
    ['choosing-variants', 'Component'],
    ['layout-and-composition', 'Key'],
    ['motion-and-accessibility', 'Token'],
  ]
  for (const [guide, header] of guides) {
    await page.goto(base + 'iframe.html?viewMode=docs&id=start-here-' + guide + '--docs')
    const table = page.locator('#storybook-docs table').first()
    await table.getByRole('columnheader', { name: header, exact: true }).waitFor()
    assert.ok((await table.locator('tbody tr').count()) >= 3, guide)
    for (const width of [320, 1120]) {
      await page.setViewportSize({ width, height: 800 })
      const bounds = await table.evaluate(async (el) => {
        await document.fonts.ready
        return [el.scrollWidth - el.clientWidth, document.documentElement.scrollWidth - innerWidth]
      })
      assert.ok(bounds.every((px) => px <= 1), guide + ' table overflows at ' + width)
    }
  }
  assert.deepEqual(errors, [])
  console.log('Verified four guide tables at mobile and desktop widths')
} finally {
  await browser?.close()
  await server.close()
}
