import { createRoot } from 'react-dom/client'
import { Button, GlassBackground, RangeSlider, Slider, Switch, Theme } from '../src'

createRoot(document.getElementById('sample')!).render(
  <Theme mode="light" dir="ltr">
    <form>
      <GlassBackground
        background="repeating-linear-gradient(45deg, #fff 0 6px, #004a56 6px 12px)"
        style={{ display: 'flex', justifyContent: 'center', padding: 28 }}
      >
        <Button size="lg" style={{ width: '75%' }}>
          View print
        </Button>
      </GlassBackground>
      <Switch label="Notify" defaultChecked name="notify" />
      <Slider aria-label="Volume" name="volume" defaultValue={30} />
      <RangeSlider
        aria-label="Interval"
        labels={['Start', 'End']}
        defaultValue={[25, 75]}
        dir="rtl"
      />
      <Slider aria-label="Locked" variant="solid" name="locked" disabled />
      <RangeSlider
        aria-label="Locked range"
        labels={['Floor', 'Ceiling']}
        variant="solid"
        name="bounds"
        disabled
      />
    </form>
    <GlassBackground background="red" style={{ display: 'flex', flexWrap: 'wrap' }}>
      <div>
        <Button>Separate surface</Button>
      </div>
      <Button variant="solid">Solid</Button>
      <Button>Back</Button>
      <Button>Next</Button>
    </GlassBackground>
  </Theme>,
)
