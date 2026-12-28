import { useState } from 'react'
import { ArrowDownToLine, Moon, Shuffle, Sun } from 'lucide-react'
import {
  Button,
  Card,
  Flex,
  GlassBackground,
  IconButton,
  Slider,
  Stack,
  Switch,
  Theme,
  palettes,
} from '../src'
import { coast, printUrl } from './coast'
import './postcard.css'

const names = Object.keys(palettes) as (keyof typeof palettes)[]

export function Postcard({ initialDark = false }) {
  const [ink, change] = useState(0)
  const [dark, setDark] = useState(initialDark)
  const [sun, setSun] = useState(true)
  const [birds, setBirds] = useState(false)
  const [contours, setContours] = useState(true)
  const [height, setHeight] = useState(70)
  const name = names[ink]
  const image = printUrl(coast(name, { sun, birds, contours, height }))
  return (
    <Theme className="postcard" brand={palettes[name]} mode={dark ? 'dark' : 'light'}>
      <main>
        <Flex justify="space-between" gap={4}>
          <h1>Postcard</h1>
          <Flex gap={4}>
            <IconButton
              aria-label={dark ? 'Light mode' : 'Dark mode'}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </IconButton>
            <a href={image} download={name.toLowerCase() + '.svg'}>
              <ArrowDownToLine size={17} aria-hidden /> Save SVG
            </a>
          </Flex>
        </Flex>
        <Theme mode="light" style={{ background: 'transparent' }}>
          <GlassBackground className="postcard-print" background={`url("${image}") center / cover`}>
            <Button
              aria-label={name + ' · Change palette'}
              onClick={() => change((ink + 1) % names.length)}
            >
              <span aria-live="polite">{name}</span> <Shuffle size={17} aria-hidden />
            </Button>
          </GlassBackground>
        </Theme>
        <Card variant="outline" padding="14px 21px 17px">
          <Stack gap={8}>
            <Switch label="Sun" checked={sun} onChange={(e) => setSun(e.target.checked)} />
            <Switch label="Seabirds" checked={birds} onChange={(e) => setBirds(e.target.checked)} />
            <Switch
              label="Tide lines"
              checked={contours}
              onChange={(e) => setContours(e.target.checked)}
            />
            <Stack gap={3} className="postcard-height">
              <Flex justify="space-between" aria-hidden>
                Sun height <span>{height}%</span>
              </Flex>
              <Slider
                aria-label="Sun height"
                aria-valuetext={height + '%'}
                value={height}
                onValueChange={setHeight}
                disabled={!sun}
              />
            </Stack>
          </Stack>
        </Card>
      </main>
    </Theme>
  )
}
