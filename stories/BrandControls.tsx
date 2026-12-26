import { useState } from 'react'
import { Button, Card, Select, Dialog, type Brand } from '../src'
import { Code, RotateCcw } from 'lucide-react'
import '@fontsource-variable/open-sans/wght.css'

export const presets = {
  Facet: {
    light: { accent: '#5047bb', tintStart: '#6dd4f5', tintEnd: '#b898fd' },
    dark: { accent: '#beb8ff', tintStart: '#50ccff', tintEnd: '#c094ff' },
  },
  Fjord: {
    fontFamily: '"Open Sans Variable", sans-serif',
    light: {
      accent: '#00655d',
      tintStart: '#52dfcd',
      tintEnd: '#81c1d9',
      text: '#0a3436',
      surface: '#f9fffd',
      wash: '#d7efea',
      bg: '#e4f4ef',
      muted: '#466564',
      outline: '#688981',
      track: '#5c817e',
    },
    dark: {
      accent: '#6ee4c8',
      tintStart: '#37d7bb',
      tintEnd: '#56c3ea',
      text: '#ebfffd',
      surface: '#112d30',
      wash: '#234447',
      bg: '#092125',
      muted: '#ace0d7',
      outline: '#7baaa3',
      track: '#6d9792',
    },
  },
  Orchard: {
    fontFamily: '"Open Sans Variable", sans-serif',
    headingFontFamily: 'Georgia, serif',
    light: {
      accent: '#942647',
      tintStart: '#ffbe59',
      tintEnd: '#fc819c',
      text: '#3d2026',
      surface: '#fffaf6',
      wash: '#f9e5e2',
      bg: '#fbeee8',
      muted: '#7c505b',
      outline: '#986f77',
      track: '#97626b',
    },
    dark: {
      accent: '#ffabc1',
      tintStart: '#ffae55',
      tintEnd: '#fc7495',
      text: '#fff4f1',
      surface: '#392229',
      wash: '#553038',
      bg: '#27161c',
      muted: '#e8bbb9',
      outline: '#bd9c98',
      track: '#a97c79',
    },
  },
} satisfies Record<string, Brand>

const fonts = ['"Open Sans Variable", sans-serif', 'system-ui, sans-serif', 'Georgia, serif']
const fontNames = ['Open Sans', 'System UI', 'Georgia']
type EditorProps = {
  brand: Brand
  name: string
  setName: (s: string) => void
  setBrand: (b: Brand) => void
  dark: boolean
}
export function BrandControls({ brand, name, setBrand, setName, dark }: EditorProps) {
  const mode = dark ? 'dark' : 'light'
  const [copied, confirm] = useState(false)
  const config =
    (JSON.stringify(brand).includes('Open Sans')
      ? "import '@fontsource-variable/open-sans'\n"
      : '') +
    (!brand.fontFamily ? "import '@ginows/facet-react/font.css'\n" : '') +
    "import '@ginows/facet-react/styles.css'\nimport { Theme, type Brand } from '@ginows/facet-react'\n\nconst brand = " +
    JSON.stringify(brand, null, 2) +
    ' satisfies Brand\n\nexport function AppTheme({children}: {children: React.ReactNode}) {\n  return <Theme brand={brand} mode="system">{children}</Theme>\n}'
  function choose(preset: string) {
    setName(preset)
    setBrand(presets[preset as keyof typeof presets])
  }
  return (
    <Card role="region" aria-label="Brand editor" className="lab-brand">
      <div className="lab-picks">
        <Select label="Palette" value={name} onChange={(e) => choose(e.target.value)}>
          {Object.keys(presets).map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Select>
        {(['accent', 'tintStart', 'tintEnd'] as const).map((token, i) => {
          const color = brand[mode]?.[token] ?? '#000000'
          return (
            <label key={token}>
              {['Accent', 'Glass start', 'Glass end'][i]}
              <span>
                <input
                  type="color"
                  value={color}
                  onChange={(e) =>
                    setBrand({ ...brand, [mode]: { ...brand[mode], [token]: e.target.value } })
                  }
                />
                {color}
              </span>
            </label>
          )
        })}
        {(['fontFamily', 'headingFontFamily'] as const).map((key, i) => (
          <Select
            key={key}
            label={i ? 'Headings' : 'Body font'}
            value={brand[key] ?? ''}
            onChange={(e) => setBrand({ ...brand, [key]: e.target.value || undefined })}
          >
            <option value="">{i ? 'Match body' : 'Plus Jakarta Sans'}</option>
            {fonts.map((font, j) => (
              <option key={font} value={font}>
                {fontNames[j]}
              </option>
            ))}
          </Select>
        ))}
      </div>
      <div className="lab-line">
        <span>Editing {mode} colors · Fonts apply to both modes</span>
        <div className="lab-tools">
          <Button size="sm" variant="ghost" onClick={() => choose(name)}>
            <RotateCcw size={14} />
            Reset
          </Button>
          <Dialog
            title="Your theme"
            description={
              config.includes('@fontsource')
                ? 'Install @fontsource-variable/open-sans in your app, then add this wrapper.'
                : 'Add this wrapper to your app.'
            }
            trigger={
              <Button size="sm">
                <Code size={16} />
                Theme code
              </Button>
            }
            onOpenChange={() => confirm(false)}
          >
            <pre
              style={{
                fontSize: 12,
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
                maxHeight: '44vh',
                overflow: 'auto',
              }}
            >
              {config}
            </pre>
            <Button
              fullWidth
              onClick={async (e) => {
                const block = e.currentTarget.previousElementSibling!
                try {
                  await navigator.clipboard.writeText(config)
                  confirm(true)
                } catch {
                  const sel = getSelection()
                  sel?.selectAllChildren(block)
                }
              }}
            >
              {copied ? 'Copied' : 'Copy code'}
            </Button>
          </Dialog>
        </div>
      </div>
    </Card>
  )
}
