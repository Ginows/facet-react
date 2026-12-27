import { Check, Copy, Folder, MoveHorizontal } from 'lucide-react'
import { Button, Card, Theme, SegmentedControl, Switch, type Brand } from '../src'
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
      <div className="mat-stage" data-lines={lines}>
        <div
          aria-hidden
          className="mat-curves"
          style={{ transform: 'translateX(' + (offset - 50) * 0.29 + '%)' }}
        >
          {lines ? null : (
            <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 640 158">
              <path
                d="M-65 118 Q160 -14 223 97 T512 40 Q620 -49 739 8"
                stroke="var(--facet-tint-end)"
                fill="none"
                strokeWidth="64"
              />
              <path
                d="M-25 127 C102 -13 137 -30 199 92 S452 217 529 84 S592 -2 709 28"
                stroke="var(--facet-tint-start)"
                fill="none"
                strokeWidth="55"
              />
              {Array.from({ length: 10 }, (_, i) => (
                <path
                  key={i}
                  d={`M-12 ${10 + i * 5} C130 ${271 + i * 5} 223 ${-94 + i * 4} 394 ${46 + i * 3} S552 ${194 - i * 7} 694 ${91 - i * 5}`}
                  stroke="var(--facet-accent)"
                  fill="none"
                  strokeWidth="1.25"
                />
              ))}
            </svg>
          )}
        </div>
        <Button size="lg" onClick={() => change('offset', offset > 50 ? 20 : 80)}>
          <MoveHorizontal size={19} /> Shift the light
        </Button>
      </div>
    </Theme>
  )
}
