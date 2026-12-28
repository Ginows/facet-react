import { Check, Copy, Folder, MoveHorizontal } from 'lucide-react'
import { useMemo } from 'react'
import { GlassBackground, Button, Card, Theme, SegmentedControl, Switch, type Brand } from '../src'
import { waves, rulings } from './waves'
import './material.css'

export interface GlassSampleProps {
  mode: 'light' | 'dark'
  brand: Brand
  value: string
  checked: boolean
  copied: boolean
  lines: boolean
  slow: boolean
  offset: number
  change: (
    key: 'permission' | 'notify' | 'copied' | 'offset',
    value: string | boolean | number,
  ) => void
}

export function GlassSample({
  mode,
  brand,
  value,
  checked,
  lines,
  slow,
  copied,
  offset,
  change,
}: GlassSampleProps) {
  const art = useMemo(() => (lines ? rulings : waves(brand, mode)), [brand, mode, lines])
  const background = art + ' ' + (50 - (offset - 50) * 0.79) + '% 50% / 158% 100% no-repeat'
  return (
    <Theme mode={mode} brand={brand} className="mat-sample" data-slow={slow}>
      <Card className="mat-specimen">
        <div className="mat-project">
          <span>
            <Folder size={21} />
          </span>
          <div>
            <h2>Studio files</h2>
            <p>Anyone with the link</p>
          </div>
        </div>
        <SegmentedControl
          aria-label="Permission"
          value={value}
          onValueChange={(v) => change('permission', v)}
          options={[
            { label: 'Can edit', value: 'edit' },
            { label: 'Can view', value: 'view' },
          ]}
        />
        <Switch
          label="Notify by email"
          checked={checked}
          onChange={(e) => change('notify', e.target.checked)}
        />
        <Button size="lg" fullWidth onClick={() => change('copied', !copied)}>
          {copied ? (
            <>
              <Check size={18} /> Link copied
            </>
          ) : (
            <>
              <Copy size={17} /> Copy link
            </>
          )}
        </Button>
      </Card>
      <GlassBackground className="mat-stage" background={background}>
        <Button size="lg" onClick={() => change('offset', offset > 50 ? 20 : 80)}>
          <MoveHorizontal size={19} /> Shift the light
        </Button>
      </GlassBackground>
    </Theme>
  )
}
