import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as library from '../dist/index.js'

const { entries } = JSON.parse(await readFile('storybook-static/index.json', 'utf8'))
const text = await readFile('docs/coverage.md', 'utf8')
const rows = text
  .split('## Crosswalk')[1]
  .split('\n')
  .filter((line) => line.startsWith('| '))
  .slice(2)
  .map((line) =>
    line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim()),
  )
const listed = new Set()
for (const [area, name] of rows) {
  if (name === '—') continue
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
const support = ['Theme', 'ToastProvider', 'DialogClose', 'PopoverClose', 'palettes', 'useToast']
assert.deepEqual(new Set(Object.keys(library).filter((key) => !support.includes(key))), listed)
console.log(listed.size + ' documented components')
for (const [key, column] of [
  ['Material UI', 2],
  ['Ant Design', 3],
  ['shadcn/ui', 4],
]) {
  const total = rows.filter((row) => row[column] !== '—')
  const matches = total.filter((row) => listed.has(row[1])).length
  assert.equal(new Set(total.map((row) => row[column])).size, total.length)
  const share = matches / total.length
  assert.ok(share >= 0.8, key + ' is below target')
  const score = matches + ' / ' + total.length + ' | ' + (share * 100).toFixed(1) + '%'
  assert.ok(text.includes(score), key + ' score needs updating')
  console.log(key, score)
}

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
