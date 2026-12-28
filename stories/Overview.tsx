import { coast, printUrl } from './coast'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Shuffle } from 'lucide-react'
import { Button, CodeBlock, GlassBackground, Switch, Theme, palettes } from '../src'
import { version } from '../package.json'
import catalog from './catalog.json'
import './overview.css'

const count = Object.values(catalog).flat().length
const names = Object.keys(palettes) as (keyof typeof palettes)[]

// Keep the wash in the image. An opacity layer inside a foreignObject can
// bypass the SVG filter in WebKit.
const images = names.map(
  (name) => `linear-gradient(#fff4, #fff4), url("${printUrl(coast(name))}") center / cover`,
)

function Guide({ id, children }: { id: string; children: string }) {
  return (
    <a target="_top" href={'./?path=/docs/start-here-' + id + '--docs'}>
      {children} <ArrowRight size={15} />
    </a>
  )
}

export function Overview() {
  const [ink, change] = useState(0)
  const [notify, toggle] = useState(true)
  const name = names[ink]
  const sample = `import '@ginows/facet-react/styles.css'
import { Switch } from '@ginows/facet-react'

export function Notifications() {
  return <Switch label="Notify by email"${notify ? ' defaultChecked' : ''} />
}`
  return (
    <div className="sb-unstyled">
      <Theme className="facet-overview" mode="light" brand={palettes[name]}>
        <header>
          <div>
            <div className="ov-version">
              <svg width="26" height="28" viewBox="0 0 35 36" aria-hidden>
                <path d="M1 3h34L24 14H1Z" fill="var(--facet-tint-end)" />
                <path d="M1 3h13v20L1 35Z" fill="var(--facet-accent)" />
                <path d="M1 17h23L13 28H1Z" fill="var(--facet-tint-start)" />
              </svg>
              v{version}
            </div>
            <h1>Facet for React</h1>
            <p>
              {count} components for web apps, with adjustable colors, fonts and glass finishes.
            </p>
            <nav aria-label="Library">
              <a href="./?path=/story/start-here-catalog--all-components&panel=false" target="_top">
                Component catalog <ArrowRight size={16} />
              </a>
              <a href="https://github.com/Ginows/facet-react" target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={16} />
              </a>
            </nav>
          </div>
          <GlassBackground className="ov-art" background={images[ink]}>
            <Button
              aria-label={`${name} · Change palette`}
              onClick={() => change((ink + 1) % names.length)}
            >
              <span aria-live="polite">{name}</span>
              <Shuffle size={17} aria-hidden />
            </Button>
          </GlassBackground>
        </header>
        <section>
          <div className="ov-row">
            <h2>Install</h2>
            <Guide id="installation">React and Next.js setup</Guide>
          </div>
          <CodeBlock className="ov-command" language="npm">
            npm install @ginows/facet-react
          </CodeBlock>
        </section>
        <section>
          <div className="ov-row">
            <h2>Try a switch</h2>
            <Guide id="choosing-variants">Choosing variants</Guide>
          </div>
          <p>
            Toggle the switch to change its starting state in the example. Import the stylesheet
            once in your app.
          </p>
          <div className="ov-sample">
            <Switch
              label="Notify by email"
              checked={notify}
              onChange={(event) => toggle(event.target.checked)}
            />
          </div>
          <CodeBlock language="TSX">{sample}</CodeBlock>
        </section>
        <nav className="ov-foot" aria-label="More guides">
          <Guide id="brand-colors-and-fonts">Brand colors and fonts</Guide>
          <Guide id="layout-and-composition">Layout and composition</Guide>
          <Guide id="glass-and-refraction">Glass and refraction</Guide>
          <a href="./?path=/story/examples-postcard--coastline&panel=false" target="_top">
            Make a postcard <ArrowRight size={15} />
          </a>
        </nav>
      </Theme>
    </div>
  )
}
