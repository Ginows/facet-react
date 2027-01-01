import { createRoot } from 'react-dom/client'
import {
  Theme,
  Surface,
  Button,
  IconButton,
  SegmentedControl,
  Badge,
  palettes,
  Toggle,
} from '../src'
import { presets } from '../stories/BrandControls'
import type { ReactNode } from 'react'
const probe = (name: string, text: string) => <span data-probe={name}>{text}</span>
const modes = ['light', 'dark'] as const
const Label = ({ color, children }: { color: string; children: ReactNode }) => (
  <span style={{ color: 'var(--facet-' + color + ')' }}>{children}</span>
)
function Matrix() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 400px)' }}>
      {Object.entries(presets).map(([name, brand]) =>
        modes.map((mode) => (
          <Theme key={name + mode} brand={brand} mode={mode} data-preset={name + ' ' + mode}>
            {(['surface', 'bg'] as const).map((surface) => (
              <div
                key={surface}
                data-back={surface}
                style={{
                  background: 'var(--facet-' + surface + ')',
                  display: 'grid',
                  padding: '12px 24px',
                  gap: 10,
                }}
              >
                <Button size="lg" fullWidth style={{ justifyContent: 'space-between' }}>
                  {probe('primary', 'Create')}
                  {probe('primary', 'Project')}
                  {probe('primary', 'Save')}
                </Button>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Button size="sm">{probe('small', 'Send')}</Button>
                  <Button variant="solid">{probe('solid', 'Submit')}</Button>
                  <IconButton size="sm" variant="glass" aria-label="Add">
                    +
                  </IconButton>
                  <Toggle defaultPressed>{probe('toggle', 'Edit')}</Toggle>
                </div>
                {['one', 'two'].map((value) => (
                  <SegmentedControl
                    key={value}
                    aria-label="Review"
                    value={value}
                    options={[
                      { value: 'one', label: probe('segment', 'Can edit') },
                      { value: 'two', label: probe('segment', 'Can view') },
                    ]}
                  />
                ))}
                {(['soft', 'solid', 'outline'] as const).map((variant) => (
                  <div key={variant} style={{ display: 'flex', gap: 9 }}>
                    {(['neutral', 'success', 'danger', 'warning', 'accent'] as const).map(
                      (tone) => (
                        <Badge key={tone} variant={variant} tone={tone}>
                          {probe('badge-' + variant, tone)}
                        </Badge>
                      ),
                    )}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="soft">{probe('soft', 'Apply')}</Button>
                  <Button variant="danger">{probe('danger', 'Discard')}</Button>
                  <Toggle variant="solid" defaultPressed>
                    {probe('solid', 'Bold')}
                  </Toggle>
                </div>
                <SegmentedControl
                  aria-label="View"
                  variant="solid"
                  size="sm"
                  defaultValue="one"
                  options={[
                    { value: 'one', label: probe('solid', 'List') },
                    { value: 'two', label: probe('segment', 'Grid') },
                  ]}
                />
                <div className="fc-input-group" data-variant="filled">
                  <Label color="muted">{probe('field', 'Search projects')}</Label>
                </div>
                <div style={{ background: surface === 'surface' ? '#000' : '#fff', padding: 18 }}>
                  <Surface variant="glass" padding={12}>
                    {['text', 'muted', 'accent', 'danger'].map((token) => (
                      <div key={token} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        {['Label', 'Menu', 'Next'].map((word) => (
                          <Label key={word} color={token}>
                            {probe('panel-' + token, word)}
                          </Label>
                        ))}
                      </div>
                    ))}
                  </Surface>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {['text', 'accent', 'muted', 'outline', 'track'].map((token) => (
                    <Label key={token} color={token}>
                      {probe(token, token)}
                    </Label>
                  ))}
                </div>
              </div>
            ))}
          </Theme>
        )),
      )}
    </div>
  )
}
function OpticsCheck() {
  return (
    <Theme brand={palettes.Iris} mode="light">
      <div
        id="probe"
        style={{
          width: 360,
          padding: '20px 24px',
          background: 'repeating-linear-gradient(45deg,#161616 0 7px,#eeeeee 7px 14px)',
        }}
      >
        <Button aria-label="Clear" size="lg" style={{ width: 360 }} />
      </div>
    </Theme>
  )
}
createRoot(document.getElementById('sample')!).render(
  <>
    <OpticsCheck />
    <Matrix />
  </>,
)
