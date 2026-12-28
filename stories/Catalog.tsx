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
import catalog from './catalog.json'

const aliases: Record<string, string> = {
  Alert: 'banner message',
  Autocomplete: 'typeahead suggestions',
  Badge: 'status pill',
  BottomNavigation: 'tab bar',
  Button: 'action submit',
  Card: 'panel',
  Collapsible: 'collapse disclosure',
  Combobox: 'searchable select',
  Command: 'palette shortcuts',
  DataTable: 'sortable paginated grid',
  Dialog: 'modal',
  Drawer: 'sheet slide over',
  DropdownMenu: 'actions popup',
  FileUpload: 'file picker dropzone',
  GlassBackground: 'wallpaper refraction lens safari image liquid glass',
  GlassIcon: 'heart upvote downvote arrow bookmark star spark bolt check symbol',
  ReactionButton: 'heart favorite like upvote downvote vote bookmark star save spark bolt check',
  Rating: 'star score',
  IconButton: 'action',
  Input: 'text field',
  MultiSelect: 'tags search',
  NumberInput: 'quantity stepper',
  PinInput: 'input otp one time password verification code',
  Select: 'dropdown native',
  Separator: 'divider',
  Skeleton: 'loading placeholder',
  Slider: 'range',
  Spinner: 'loading',
  SplitPane: 'resizable splitter',
  Switch: 'toggle checkbox settings on off',
  Tag: 'chip',
  Toast: 'snackbar notification',
}
const normalize = (text: string) => text.toLowerCase().replace(/[\s-]/g, '')
const categories = Object.keys(catalog)
const components = Object.entries(catalog).flatMap(([group, names]) =>
  names.map((name) => ({ group, name, terms: normalize(name + ' ' + (aliases[name] ?? '')) })),
)

export function Catalog({
  mode,
  offline = false,
}: Pick<ThemeProps, 'mode'> & { offline?: boolean }) {
  const [query, search] = useState('')
  const [area, select] = useState('')
  const term = normalize(query)
  const active = components.filter(
    ({ group, terms }) => (!area || group === area) && terms.includes(term),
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
              Find a component by name or by what you want to do.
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
              placeholder="Try “modal”, “search” or “upload”"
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
            const entries = active.filter((item) => item.group === group)
            if (!entries.length) return null
            return (
              <Card key={group}>
                <Stack>
                  <Flex>
                    <Heading size="sm">{group}</Heading>
                    <Badge>{entries.length}</Badge>
                  </Flex>
                  <Grid min={175} gap={14}>
                    {entries.map(({ name }) => {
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
        </Stack>
      </Container>
    </Theme>
  )
}
