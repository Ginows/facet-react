import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowUpDown,
  Check,
  Grid2X2,
  Heart,
  LayoutGrid,
  List,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react'
import {
  AppBar,
  AppShell,
  Badge,
  Button,
  Card,
  Container,
  DataTable,
  DropdownMenu,
  EmptyState,
  Flex,
  Grid,
  Heading,
  IconButton,
  Image,
  InputGroup,
  Kbd,
  NumberInput,
  SegmentedControl,
  Stack,
  Text,
  Theme,
  ToastProvider,
  Tooltip,
  useToast,
} from '../src'
import { inks, plates } from './prints'
import { NewPrint, PrintDetails, DownloadPrint, preview, type Print } from './PrintStudio'
import './pressroom.css'

const initial: Print[] = plates.map(({ name }, i) => ({
  id: i,
  plate: i,
  palette: i,
  title: name,
  crop: 100,
  mirror: false,
}))
const pages = [
  { id: 'library', name: 'Library', title: 'Print library', icon: <LayoutGrid /> },
  { id: 'saved', name: 'Saved', title: 'Saved prints', icon: <Heart /> },
  { id: 'queue', name: 'Queue', title: 'Print queue', icon: <Printer /> },
] as const
const order = ['Newest first', 'Title A–Z', 'Ink set']
const groups = ['All', 'Coast', 'Botanical', 'Abstract']

interface Job extends Print {
  copies: number
}
function exportQueue(jobs: Job[]) {
  const data = jobs.map(({ title, plate, palette, copies, crop, mirror }) => ({
    title,
    copies,
    design: plates[plate].name,
    ink: inks[palette].name,
    crop,
    mirror,
  }))
  const asset = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const anchor = document.createElement('a')
  anchor.href = URL.createObjectURL(asset)
  anchor.download = 'print-queue.json'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000)
}

function Studio({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const notify = useToast()
  const [page, go] = useState<(typeof pages)[number]['id']>('library')
  const [prints, setPrints] = useState(initial)
  const [saved, save] = useState([1, 3])
  const [queue, queuePrint] = useState<Record<number, number>>({ 0: 3, 4: 2 })
  const [group, filter] = useState('All')
  const [sort, arrange] = useState(0)
  const [view, change] = useState('grid')
  const [query, search] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const jobs = prints
    .filter((print) => queue[print.id] > 0)
    .map((print) => ({ ...print, copies: queue[print.id] }))
  const total = jobs.reduce((sum, job) => sum + job.copies, 0)
  const listed = prints.filter(
    (print) =>
      (page === 'library' || saved.includes(print.id)) &&
      (group === 'All' || group === plates[print.plate].group) &&
      (print.title + ' ' + inks[print.palette].name)
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  )
  if (sort === 1) listed.sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 2) listed.sort((a, b) => inks[a.palette].name.localeCompare(inks[b.palette].name))

  function clearFilters() {
    search('')
    filter('All')
  }
  function navigate(target: typeof page) {
    clearFilters()
    go(target)
  }
  function create(print: Omit<Print, 'id'>) {
    setPrints([{ id: prints.length, ...print }, ...prints])
    arrange(0)
    navigate('library')
    notify('Added ' + print.title + ' to the library')
  }
  function favorite(id: number) {
    save((prev) => (prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]))
  }
  function copies(id: number, n: number) {
    queuePrint((prev) => ({ ...prev, [id]: n }))
  }
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (
        event.key !== '/' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.defaultPrevented ||
        document.querySelector('[role="dialog"],[role="menu"]') ||
        (event.target instanceof HTMLElement &&
          event.target.closest('input,textarea,[contenteditable=true]'))
      )
        return
      if (input.current?.getClientRects().length) {
        event.preventDefault()
        input.current.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])
  const header = (
    <AppBar className="press-bar">
      <Container maxWidth={1220} className="press-header">
        <div className="press-logo">
          <svg viewBox="0 0 38 38" width="36" height="36" aria-hidden>
            <path d="M1 7 28 1l8 24-27 8Z" fill="var(--facet-tint-end)" />
            <path d="M3 9 31 5l4 26-28 4Z" fill="var(--facet-tint-start)" />
            <path d="M6 9h29v28H6Z" fill="var(--facet-accent)" />
            <path
              d="M13 31V15h9a5.8 5.8 0 010 11h-4v5ZM18 22h3a1.5 1.5 0 000-3h-3Z"
              fill="var(--facet-surface)"
              fillRule="evenodd"
            />
          </svg>
          Pressroom
        </div>
        <nav aria-label="Studio">
          {pages.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              aria-current={page === item.id ? 'page' : undefined}
              onClick={() => navigate(item.id)}
            >
              {item.icon}
              {item.name}
              {item.id === 'queue' && jobs.length > 0 && <Badge tone="accent">{jobs.length}</Badge>}
            </Button>
          ))}
        </nav>
        <div className="press-tools">
          {page !== 'queue' && (
            <InputGroup
              type="search"
              aria-label="Search prints"
              placeholder="Search prints"
              ref={input}
              value={query}
              onChange={(event) => search(event.target.value)}
              size="sm"
              variant="filled"
              start={<Search size={16} />}
              end={<Kbd>/</Kbd>}
            />
          )}
          <Tooltip
            trigger={
              <IconButton aria-label={dark ? 'Light mode' : 'Dark mode'} onClick={toggle}>
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </IconButton>
            }
          >
            {dark ? 'Light' : 'Dark'} mode
          </Tooltip>
        </div>
      </Container>
    </AppBar>
  )
  return (
    <AppShell className="press-studio" header={header}>
      <Container maxWidth={1220}>
        <Stack gap={24} className="press-main">
          <Flex justify="space-between" wrap className="press-title">
            <Heading level={1} size="lg">
              {pages.find((item) => item.id === page)!.title}
            </Heading>
            {page === 'queue' ? (
              jobs.length > 0 && (
                <Button onClick={() => exportQueue(jobs)}>
                  <ArrowDownToLine size={17} />
                  Export queue
                </Button>
              )
            ) : (
              <NewPrint create={create} />
            )}
          </Flex>
          {page === 'queue' ? (
            jobs.length > 0 ? (
              <Card variant="outline" className="press-queue">
                <DataTable
                  rows={jobs}
                  rowKey="id"
                  pageSize={6}
                  caption={
                    total +
                    ' ' +
                    (total === 1 ? 'copy' : 'copies') +
                    ' across ' +
                    jobs.length +
                    ' ' +
                    (jobs.length === 1 ? 'design' : 'designs')
                  }
                  columns={[
                    {
                      key: 'title',
                      header: 'Design',
                      sortable: true,
                      render: (job) => (
                        <Flex>
                          <Image src={preview(job)} ratio={1.5} alt="" style={{ width: 66 }} />
                          <strong>{job.title}</strong>
                        </Flex>
                      ),
                    },
                    {
                      key: 'palette',
                      header: 'Ink',
                      sortable: (a, b) => inks[a.palette].name.localeCompare(inks[b.palette].name),
                      render: (job) => inks[job.palette].name,
                    },
                    {
                      key: 'copies',
                      header: 'Copies',
                      sortable: true,
                      render: (job) => (
                        <div style={{ width: 137 }}>
                          <NumberInput
                            aria-label={'Copies of ' + job.title}
                            min={1}
                            max={999}
                            value={job.copies}
                            size="sm"
                            onValueChange={(n) => {
                              if (n !== null) copies(job.id, n)
                            }}
                          />
                        </div>
                      ),
                    },
                    {
                      key: 'id',
                      header: 'Actions',
                      align: 'end',
                      render: (job) => (
                        <Flex justify="end">
                          <DownloadPrint compact print={job} />
                          <IconButton
                            size="sm"
                            aria-label={'Remove ' + job.title + ' from queue'}
                            onClick={() => {
                              copies(job.id, 0)
                              notify(job.title + ' removed from the queue')
                            }}
                          >
                            <X size={17} />
                          </IconButton>
                        </Flex>
                      ),
                    },
                  ]}
                />
                <Text as="p" size="sm" tone="muted" style={{ marginTop: 18 }}>
                  Export a JSON job list or download individual SVG files. The queue stays on this
                  page.
                </Text>
              </Card>
            ) : (
              <EmptyState
                title="Your queue is empty"
                icon={<Printer />}
                description="Open a print to choose how many copies to make."
              >
                <Button onClick={() => navigate('library')}>Go to library</Button>
              </EmptyState>
            )
          ) : (
            <>
              <div className="press-filter">
                <div className="press-categories" role="group" aria-label="Filter by collection">
                  {groups.map((name) => (
                    <Button
                      size="sm"
                      variant={group === name ? 'soft' : 'ghost'}
                      key={name}
                      onClick={() => filter(name)}
                      aria-pressed={group === name}
                    >
                      {name}
                    </Button>
                  ))}
                </div>
                <Flex gap={10} className="press-options">
                  <Text size="sm" tone="muted" role="status">
                    {listed.length} {listed.length === 1 ? 'print' : 'prints'}
                  </Text>
                  <DropdownMenu
                    trigger={
                      <Button size="sm" variant="ghost">
                        <ArrowUpDown size={15} />
                        {order[sort]}
                      </Button>
                    }
                    items={order.map((label, i) => ({
                      label,
                      shortcut: sort === i ? <Check size={16} /> : undefined,
                      onSelect: () => arrange(i),
                    }))}
                  />
                  <SegmentedControl
                    aria-label="View"
                    value={view}
                    onValueChange={change}
                    className="press-view"
                    size="sm"
                    options={[
                      { label: <Grid2X2 size={16} />, 'aria-label': 'Grid', value: 'grid' },
                      { label: <List size={17} />, 'aria-label': 'List', value: 'list' },
                    ]}
                  />
                </Flex>
              </div>
              {listed.length ? (
                <Grid
                  className="press-gallery"
                  data-view={view}
                  columns={view === 'list' ? 1 : { base: 1, sm: 2, md: 3 }}
                  gap={view === 'list' ? 0 : '30px clamp(18px,2.1vw,28px)'}
                >
                  {listed.map((print) => {
                    const selected = saved.includes(print.id)
                    return (
                      <article key={print.id}>
                        <PrintDetails
                          print={print}
                          add={(n) => copies(print.id, (queue[print.id] || 0) + n)}
                          trigger={
                            <button type="button" className="press-open">
                              <span className="fc-sr">Open </span>
                              <Image src={preview(print)} alt="" ratio={1.5} />
                              <span className="press-caption">
                                <strong>{print.title}</strong>
                                <span>
                                  {plates[print.plate].group} · {inks[print.palette].name}
                                </span>
                              </span>
                            </button>
                          }
                        />
                        <IconButton
                          aria-label={'Save ' + print.title}
                          aria-pressed={selected}
                          className="press-heart"
                          onClick={() => favorite(print.id)}
                        >
                          <Heart fill={selected ? 'currentColor' : 'none'} size={19} />
                        </IconButton>
                      </article>
                    )
                  })}
                </Grid>
              ) : page === 'saved' && !saved.length ? (
                <EmptyState
                  title="No saved prints"
                  icon={<Heart />}
                  description="Use a heart in the library to keep a print here."
                >
                  <Button onClick={() => navigate('library')}>Go to library</Button>
                </EmptyState>
              ) : (
                <EmptyState
                  title="No matching prints"
                  description="Try a different title, ink or collection."
                >
                  <Button onClick={clearFilters}>Clear filters</Button>
                </EmptyState>
              )}
            </>
          )}
          <Text as="p" tone="muted" size="sm" className="press-foot">
            A Facet example · Download prints to keep them after a refresh.
          </Text>
        </Stack>
      </Container>
    </AppShell>
  )
}

export function Pressroom({ initialMode = 'light' }: { initialMode?: 'light' | 'dark' }) {
  const [dark, toggle] = useState(initialMode === 'dark')
  return (
    <Theme mode={dark ? 'dark' : 'light'}>
      <ToastProvider>
        <Studio dark={dark} toggle={() => toggle(!dark)} />
      </ToastProvider>
    </Theme>
  )
}
