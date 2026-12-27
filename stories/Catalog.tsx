import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import {
  Theme,
  InputGroup,
  Select,
  EmptyState,
  Link,
  Badge,
  type ThemeProps,
  Heading,
  Text,
  Stack,
  Flex,
  Card,
  Container,
  Grid,
} from '../src'
import coverage from '../docs/coverage.md?raw'

const rows = coverage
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
const components = rows.filter(([, name]) => name !== '—')
const categories = Array.from(new Set(components.map(([group]) => group)))
const sources = ['Material UI', 'Ant Design', 'shadcn/ui']

export function Catalog({
  mode,
  offline = false,
}: Pick<ThemeProps, 'mode'> & { offline?: boolean }) {
  const [query, search] = useState('')
  const [area, select] = useState('')
  const active = components.filter(
    ([group, ...names]) =>
      (!area || group === area) &&
      names.some((name) =>
        name.toLowerCase().replace(/\s/g, '').includes(query.toLowerCase().replace(/\s/g, '')),
      ),
  )
  return (
    <Theme mode={mode} style={{ paddingBlock: 38, minHeight: '100vh', boxSizing: 'border-box' }}>
      <Container maxWidth={1140}>
        <Stack gap={24}>
          <Stack gap={10}>
            <Heading level={1} size="lg">
              Component catalog
            </Heading>
            <Text as="p" tone="muted">
              Search by Facet name or by an equivalent from Material UI, Ant Design or shadcn/ui.
              {offline && ' Links open the online documentation.'}
            </Text>
          </Stack>
          <Grid min={250} gap={12}>
            <InputGroup
              label="Search components"
              type="search"
              start={<Search size={16} />}
              value={query}
              onChange={(event) => search(event.target.value)}
              placeholder="Try Chip, Collapse or Input OTP"
            />
            <Select label="Section" value={area} onChange={(event) => select(event.target.value)}>
              <option value="">All sections</option>
              {categories.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Select>
          </Grid>
          <Text as="div" role="status" tone="muted" size="sm">
            {active.length} of {components.length} components
          </Text>
          {!active.length && (
            <EmptyState
              title="No matches"
              description="Try a shorter name or choose all sections."
            />
          )}
          {categories.map((group) => {
            const entries = active.filter(([section]) => section === group)
            if (!entries.length) return null
            return (
              <Card key={group}>
                <Stack>
                  <Flex>
                    <Heading size="sm">{group}</Heading>
                    <Badge>{entries.length}</Badge>
                  </Flex>
                  <Grid min={175} gap={14}>
                    {entries.map(([, name]) => {
                      const id = (group + '-' + name).toLowerCase().replaceAll(' ', '-') + '--docs'
                      return (
                        <Link
                          key={name}
                          href={
                            (offline ? 'https://ginows.github.io/facet-react/' : './') +
                            '?path=/docs/' +
                            id
                          }
                          target={offline ? '_blank' : '_top'}
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            gap: 6,
                            alignItems: 'center',
                            fontSize: 14,
                            width: 'fit-content',
                          }}
                        >
                          {name}
                          <ArrowUpRight size={14} />
                        </Link>
                      )
                    })}
                  </Grid>
                </Stack>
              </Card>
            )
          })}
          <Heading>Coverage by catalog</Heading>
          <Grid min={210}>
            {sources.map((source, i) => {
              const total = rows.filter((row) => row[i + 2] !== '—')
              const count = total.filter(([, name]) => name !== '—').length
              return (
                <Card key={source}>
                  <Stack gap={6}>
                    <strong>{source}</strong>
                    <Text size="xl" weight={740}>
                      {count} / {total.length}
                    </Text>
                    <Text size="sm" tone="muted">
                      {((count / total.length) * 100).toFixed(1)}% of catalog entries in scope
                    </Text>
                  </Stack>
                </Card>
              )
            })}
          </Grid>
          <Text as="p" size="sm" tone="muted">
            One match per primary task in each catalog, with differences in scope and API.{' '}
            <Link
              href="https://github.com/Ginows/facet-react/blob/main/docs/coverage.md"
              target="_blank"
              rel="noreferrer"
            >
              Review the matrix and gaps
            </Link>
          </Text>
        </Stack>
      </Container>
    </Theme>
  )
}
