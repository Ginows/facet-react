import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as library from '../dist/index.js'

const { entries } = JSON.parse(await readFile('storybook-static/index.json', 'utf8'))
const catalog = JSON.parse(await readFile('stories/catalog.json', 'utf8'))
const publicEntries = Object.values(entries).filter((entry) => entry.tags.includes('dev'))
const roots = [...new Set(publicEntries.map((entry) => entry.title.split('/')[0]))]
assert.deepEqual(roots.slice(0, 3), ['Start here', 'Explore', 'Examples'], 'Sidebar sections')
assert.deepEqual(
  publicEntries.slice(0, 2).map((entry) => entry.title),
  ['Start here/Overview', 'Start here/Installation'],
  'First guides',
)
assert.ok(
  publicEntries
    .filter((entry) => entry.title.startsWith('Start here/'))
    .every((entry) => entry.type === 'docs'),
)
const listed = new Set()
for (const [area, names] of Object.entries(catalog)) {
  for (const name of names) {
    assert.ok(!listed.has(name), 'Duplicate ' + name)
    listed.add(name)
    assert.ok(name in library, 'Missing export ' + name)
    const id = (area + '-' + name).toLowerCase().replaceAll(' ', '-') + '--docs'
    assert.equal(entries[id]?.type, 'docs', id)
    assert.ok(
      Object.values(entries).some(
        (entry) =>
          entry.type === 'story' && entry.tags.includes('dev') && entry.title === area + '/' + name,
      ),
      'Missing example for ' + name,
    )
  }
}
const support = ['Theme', 'ToastProvider', 'DialogClose', 'PopoverClose', 'palettes', 'useToast']
assert.deepEqual(new Set(Object.keys(library).filter((key) => !support.includes(key))), listed)
console.log(listed.size + ' documented components')
const readme = await readFile('README.md', 'utf8')
for (const [, type, id] of readme.matchAll(/\?path=\/(story|docs)\/([a-z0-9-]+)/g)) {
  assert.equal(entries[id]?.type, type, id)
  assert.ok(entries[id].tags.includes('dev'), 'Hidden README target ' + id)
}
const table = readme.split('## Component map')[1].split('## ')[0]
const named = table
  .split('\n')
  .filter((line) => line.startsWith('| '))
  .slice(2)
  .flatMap((row) =>
    row
      .split('|')[2]
      .split(',')
      .map((name) => name.trim()),
  )
assert.deepEqual(new Set(named), listed, 'README component map is stale')
console.log(
  Object.values(entries).filter((entry) => entry.type === 'story' && entry.tags.includes('dev'))
    .length + ' public examples',
)
