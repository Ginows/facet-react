import { Explore } from './Explore'
import { version } from '../package.json'
import { BrandControls, presets } from './BrandControls'
import { type Brand } from '../src'
import { Palette } from 'lucide-react'
import { useState, useRef } from 'react'
import {
  Sun,
  Moon,
  Send,
  Plus,
  Download,
  Shuffle,
  Ellipsis,
  ArrowUpRight,
  Check,
  BookOpen,
  RotateCcw,
} from 'lucide-react'
import {
  Theme,
  Button,
  IconButton,
  Tooltip,
  Dialog,
  DialogClose,
  ToastProvider,
  Toast,
  Card,
  Input,
  Switch,
  SegmentedControl,
  Checkbox,
  Slider,
  Avatar,
  Badge,
  Progress,
  DropdownMenu,
  Select,
  Textarea,
  Tabs,
  RadioGroup,
  Alert,
} from '../src'
import './playground.css'

const access = [
  { label: 'Can edit', value: 'edit' },
  { label: 'Can view', value: 'view' },
]
const palette = [
  ['Iris', '#5e55ed', '#0bb4da'],
  ['Peach', '#f64a3f', '#ffb431'],
  ['Lagoon', '#078782', '#69d49d'],
  ['Orchid', '#ab39d3', '#ff76b5'],
]
function Artwork() {
  const [density, change] = useState(57),
    [color, paint] = useState(2),
    [tilt, rotate] = useState(24)
  const art = useRef<SVGSVGElement>(null)
  function download() {
    const data = new Blob([art.current!.outerHTML], { type: 'image/svg+xml' })
    const a = document.createElement('a')
    a.download = 'Facet-' + palette[color][0] + '.svg'
    a.href = URL.createObjectURL(data)
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  return (
    <Card className="lab-art">
      <div className="lab-line">
        <h2>Wave study</h2>
        <Tooltip
          trigger={
            <IconButton
              aria-label="Shuffle pattern"
              onClick={() => {
                rotate((tilt + 53) % 180)
                paint((color + 1) % 4)
              }}
            >
              <Shuffle size={18} />
            </IconButton>
          }
        >
          Shuffle pattern
        </Tooltip>
      </div>
      <svg
        className="lab-print"
        aria-label="Abstract line print"
        role="img"
        ref={art}
        xmlns="http://www.w3.org/2000/svg"
        width="640"
        height="530"
        viewBox="0 0 640 530"
      >
        <defs>
          <linearGradient id="fc-ink" gradientTransform="rotate(36 .5 .5)">
            <stop stopColor={palette[color][1]} />
            <stop offset="1" stopColor={palette[color][2]} />
          </linearGradient>
        </defs>
        <rect width="640" height="600" fill="#f0faf8" />
        <g
          fill="none"
          stroke="url(#fc-ink)"
          strokeWidth="2.1"
          transform={'translate(320 265) rotate(' + tilt + ') scale(1.09) translate(-21 96)'}
        >
          {Array.from({ length: density }, (_, i) => {
            const t = i / (density - 1),
              a = Math.PI * t
            return (
              <ellipse
                key={i}
                cx={100 * Math.cos(a)}
                cy={50 * Math.sin(a * 2)}
                rx={165 + 29 * Math.sin(a * 3)}
                ry={102 - 42 * Math.sin(a)}
                transform={'rotate(' + (t * 204 - 107) + ')'}
              />
            )
          })}
        </g>
      </svg>
      <div>
        <div className="lab-line">
          <strong>Layers</strong>
          <output>{density}</output>
        </div>
        <Slider aria-label="Layers" min={10} max={90} value={density} onValueChange={change} />
      </div>
      <div className="lab-line">
        <strong>Ink</strong>
        <div className="lab-palette">
          {palette.map(([name, ink], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={i === color}
              style={{ background: ink }}
              onClick={() => paint(i)}
            />
          ))}
        </div>
      </div>
      <Button fullWidth onClick={download}>
        Save SVG <Download size={17} />
      </Button>
    </Card>
  )
}

function Checklist() {
  const initial = [
    { label: 'Choose a palette', done: true },
    { label: 'Check the proofs', done: false },
    { label: 'Send to print', done: false },
  ]
  const [items, set] = useState(initial),
    [open, show] = useState(false)
  const n = items.filter((i) => i.done).length
  return (
    <Card>
      <div className="lab-line">
        <h2>Print checklist</h2>
        <Badge tone={n === items.length ? 'success' : 'accent'}>
          {n === items.length ? 'All done!' : n + ' of ' + items.length}
        </Badge>
      </div>
      <Progress aria-label="Checklist progress" value={n} max={items.length} />
      <div className="lab-tasks">
        {items.map((item, i) => (
          <Checkbox
            key={i}
            label={<span>{item.label}</span>}
            checked={item.done}
            onChange={() =>
              set(items.map((item, k) => (k === i ? { ...item, done: !item.done } : item)))
            }
          />
        ))}
      </div>
      <div className="lab-line">
        <Dialog
          title="Add a task"
          open={open}
          onOpenChange={show}
          trigger={
            <Button variant="secondary" size="sm">
              <Plus size={16} />
              Add task
            </Button>
          }
        >
          <form
            className="lab-stack"
            onSubmit={(e) => {
              e.preventDefault()
              const label = String(new FormData(e.currentTarget).get('task')).trim()
              if (label) {
                set([...items, { label, done: false }])
                show(false)
              }
            }}
          >
            <Input label="Task" name="task" required pattern=".*\S.*" maxLength={70} />
            <Button type="submit">Add task</Button>
          </form>
        </Dialog>
        <IconButton aria-label="Reset checklist" size="sm" onClick={() => set(initial)}>
          <RotateCcw size={16} />
        </IconButton>
      </div>
    </Card>
  )
}
function Guide() {
  return (
    <Dialog
      trigger={
        <Button variant="secondary" size="sm">
          <BookOpen size={16} />
          Quick start
        </Button>
      }
      title="Use Facet"
      description="Install the npm package in a React project."
    >
      <div className="lab-stack">
        <code>npm i @ginows/facet-react</code>
        <p>Import the styles once in your app entry point or Next.js root layout.</p>
        <code>
          {
            "import '@ginows/facet-react/font.css'\nimport '@ginows/facet-react/styles.css'\nimport { Button } from '@ginows/facet-react'"
          }
        </code>
        <p>
          In the source folder, run <b>npm ci</b> and <b>npm run storybook</b> for the full
          interactive reference.
        </p>
        <DialogClose asChild>
          <Button>Got it</Button>
        </DialogClose>
      </div>
    </Dialog>
  )
}
function Settings() {
  const [format, setFormat] = useState('SVG')
  return (
    <Card>
      <h2>Export defaults</h2>
      <Tabs
        aria-label="Preferences"
        defaultValue="file"
        items={[
          {
            label: 'File',
            value: 'file',
            content: (
              <Select label="Format" value={format} onChange={(e) => setFormat(e.target.value)}>
                <option>SVG</option>
                <option>PNG</option>
                <option>PDF</option>
              </Select>
            ),
          },
          {
            label: 'Scale',
            value: 'scale',
            content: (
              <RadioGroup
                aria-label="Scale"
                options={[
                  { value: '1', label: 'Actual size' },
                  { value: '2', label: 'Double size' },
                ]}
                defaultValue="1"
              />
            ),
          },
        ]}
      />
    </Card>
  )
}
export function Playground({
  initialMode = 'light',
  customize = false,
  offline = false,
}: {
  initialMode?: 'light' | 'dark'
  customize?: boolean
  offline?: boolean
}) {
  const [brand, setBrand] = useState<Brand>(presets.Lagoon)
  const [name, setName] = useState('Lagoon')
  const [editing, edit] = useState(customize)
  const [dark, toggle] = useState(initialMode === 'dark'),
    [message, say] = useState(''),
    [people, update] = useState(['Mira Park', 'Luca Voss']),
    [note, write] = useState('')
  function notify(text: string) {
    say('')
    requestAnimationFrame(() => say(text))
  }
  return (
    <Theme brand={brand} mode={dark ? 'dark' : 'light'} className="lab">
      <ToastProvider>
        <div className="lab-main">
          <header className="lab-line">
            <h1 className="lab-logo">
              <svg width="35" height="36" viewBox="0 0 35 36" aria-hidden>
                <path d="M1 3h34L24 14H1Z" fill="var(--facet-tint-end)" />
                <path d="M1 3l12 11v9L1 35Z" fill="var(--facet-accent)" />
                <path d="M1 17h23L13 28H1Z" fill="var(--facet-tint-start)" opacity=".8" />
              </svg>
              Facet<span>React</span>
            </h1>
            <div className="lab-tools">
              <IconButton
                aria-label={dark ? 'Light mode' : 'Dark mode'}
                onClick={() => toggle(!dark)}
              >
                {dark ? <Sun size={20} /> : <Moon size={20} />}
              </IconButton>
              <Button
                variant="secondary"
                size="sm"
                aria-expanded={editing}
                onClick={() => edit(!editing)}
              >
                <Palette size={16} />
                Brand
              </Button>
              <Guide />
            </div>
          </header>
          {editing && <BrandControls {...{ brand, name, setBrand, setName, dark }} />}
          <main className="lab-grid">
            <div className="lab-col">
              <Card>
                <form
                  className="lab-stack"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const data = new FormData(e.currentTarget)
                    const email = String(data.get('email'))
                    update([...people, email])
                    e.currentTarget.reset()
                    notify('Added to the preview. No email was sent.')
                  }}
                >
                  <h2>Invite people</h2>
                  <Input
                    aria-label="Email address"
                    type="email"
                    placeholder="Email address"
                    name="email"
                    required
                  />
                  <SegmentedControl
                    aria-label="Permission"
                    name="permission"
                    options={access}
                    defaultValue="edit"
                  />
                  <Switch label="Notify by email" name="notify" defaultChecked />
                  <Button type="submit" fullWidth>
                    Invite <Send size={17} />
                  </Button>
                </form>
              </Card>
              <Card>
                <div className="lab-line">
                  <h2>Collaborators</h2>
                  <Badge>{people.length}</Badge>
                </div>
                {people.map((person, i) => (
                  <div className="lab-person" key={i}>
                    <Avatar name={person} />
                    <strong>{person}</strong>
                    <DropdownMenu
                      trigger={
                        <IconButton aria-label={'Manage ' + person} size="sm">
                          <Ellipsis size={18} />
                        </IconButton>
                      }
                      items={[
                        {
                          label: 'Remove',
                          danger: true,
                          onSelect: () => update(people.filter((_, k) => k !== i)),
                        },
                      ]}
                    />
                  </div>
                ))}
                {!people.length && <Alert>Invite someone to get started.</Alert>}
              </Card>
            </div>
            <div className="lab-col">
              <Artwork />
            </div>
            <div className="lab-col">
              <Checklist />
              <Card>
                <div className="lab-line">
                  <h2>Studio note</h2>
                  <Dialog
                    trigger={
                      <IconButton aria-label="Edit note" size="sm">
                        <ArrowUpRight size={19} />
                      </IconButton>
                    }
                    title="Studio note"
                  >
                    <div className="lab-stack">
                      <Textarea
                        label="Note"
                        value={note}
                        onChange={(e) => write(e.target.value)}
                        placeholder="Try a new ink color…"
                      />
                      <DialogClose asChild>
                        <Button>
                          <Check size={18} />
                          Done
                        </Button>
                      </DialogClose>
                    </div>
                  </Dialog>
                </div>
                <div className="lab-note">
                  {note || 'Try a new ink color, then save a wave study to keep.'}
                </div>
              </Card>
            </div>
          </main>
          {!offline && <Explore />}
          <footer className="lab-line">
            <span>Facet {version}</span>
            <span>Local preview · Invites are simulated</span>
          </footer>
        </div>
        <Toast
          open={!!message}
          onOpenChange={(v) => {
            if (!v) say('')
          }}
          title={message}
        />
      </ToastProvider>
    </Theme>
  )
}
export { Settings }
