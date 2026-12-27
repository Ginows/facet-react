import { type ReactNode, useState } from 'react'
import { ArrowLeftRight, Moon, Sun, Timer, Grid2X2, Waves } from 'lucide-react'
import { Theme, Button, Slider, palettes } from '../src'
import { GlassSample, type GlassSampleProps } from './GlassSample'
import './material.css'
type PaletteName = keyof typeof palettes
const names = Object.keys(palettes) as PaletteName[]

export function MaterialLab({
  previous,
  initial = 'Lagoon',
}: {
  previous?: (props: GlassSampleProps) => ReactNode
  initial?: PaletteName
}) {
  const [name, choose] = useState<PaletteName>(initial)
  const [dark, toggle] = useState(false)
  const [value, setValue] = useState('edit')
  const [checked, check] = useState(true)
  const [copied, confirm] = useState(false)
  const [lines, rule] = useState(false)
  const [offset, slide] = useState(50)
  const [slow, step] = useState(false)
  const mode = dark ? 'dark' : 'light'
  const brand = palettes[name]
  const sample: GlassSampleProps = {
    mode,
    brand,
    value,
    checked,
    lines,
    copied,
    slow,
    offset,
    change(key, next) {
      if (key === 'permission') setValue(String(next))
      if (key === 'notify') check(Boolean(next))
      if (key === 'offset') slide(Number(next))
      if (key === 'copied') {
        confirm(true)
        setTimeout(() => confirm(false), 1550)
      }
    },
  }
  return (
    <Theme className="mat" mode={mode} brand={brand}>
      <main>
        <header>
          <div className="mat-caption">
            <svg width="25" height="26" viewBox="0 0 35 36" aria-hidden>
              <path d="M1 3h34L24 14H1Z" fill="var(--facet-tint-end)" />
              <path d="M1 3l12 11v9L1 35Z" fill="var(--facet-accent)" />
              <path d="M1 17h23L13 28H1Z" fill="var(--facet-tint-start)" opacity=".8" />
            </svg>
            Facet <span>Material study</span>
          </div>
          <div className="mat-bar">
            <Button size="sm" variant="secondary" aria-pressed={slow} onClick={() => step(!slow)}>
              <Timer size={15} />
              Slow motion
            </Button>
            <Button size="sm" variant="secondary" aria-pressed={lines} onClick={() => rule(!lines)}>
              {lines ? <Waves size={16} /> : <Grid2X2 size={15} />}
              {lines ? 'Waves' : 'Fine lines'}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => toggle(!dark)}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
              {dark ? 'Light' : 'Dark'}
            </Button>
          </div>
        </header>
        <h1>Glass, in motion.</h1>
        <p className="mat-intro">
          Switch permissions or slide the artwork under the buttons. Both panels move together.
        </p>
        <div className="mat-choices" role="group" aria-label="Color palette">
          {names.map((n) => (
            <button type="button" aria-pressed={name === n} onClick={() => choose(n)} key={n}>
              <i
                style={{
                  background:
                    'linear-gradient(116deg,' +
                    palettes[n][mode].tintStart +
                    ',' +
                    palettes[n][mode].tintEnd +
                    ')',
                }}
              />
              {n}
            </button>
          ))}
        </div>
        <div className="mat-pair">
          <section>
            <div className="mat-label">
              {previous ? 'Previous' : dark ? 'Dark' : 'Light'}{' '}
              <span>{previous ? 'v0.2.2' : name}</span>
            </div>
            {previous ? previous(sample) : <GlassSample {...sample} />}
          </section>
          <section>
            <div className="mat-label">
              {previous ? 'New glass' : dark ? 'Light' : 'Dark'}
              <span>{previous ? name : ' ' + name}</span>
            </div>
            <GlassSample {...sample} mode={previous ? mode : dark ? 'light' : 'dark'} />
          </section>
        </div>
        <div className="mat-drag">
          <span>
            <ArrowLeftRight size={17} /> Move artwork
          </span>
          <Slider aria-label="Artwork position" value={offset} onValueChange={slide} />
        </div>
        <footer>
          Look for the bend at the rim in Chrome or Edge. Other browsers can show a straight line
          through the glass. The copy action is simulated.
        </footer>
      </main>
    </Theme>
  )
}
