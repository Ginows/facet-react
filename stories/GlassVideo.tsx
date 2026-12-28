import { useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Waves } from 'lucide-react'
import { Button, GlassBackground, IconButton, Slider, Surface, Switch, Theme, Toggle } from '../src'
import './glass-video.css'

const clip = new URL('./assets/glass-motion.mp4', import.meta.url).href
const webm = new URL('./assets/glass-motion.webm', import.meta.url).href

export function GlassVideo({ mode = 'light' }: { mode?: 'light' | 'dark' | 'system' }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [show, setShow] = useState(true)
  const [slow, setSlow] = useState(false)
  const [sample, select] = useState('Button')
  const [failed, setFailed] = useState(false)
  function play() {
    const player = video.current!
    if (player.paused)
      void player.play().catch((error) => {
        if (error.name !== 'AbortError') setFailed(true)
      })
    else player.pause()
  }
  return (
    <Theme mode={mode} className="glass-video">
      <main>
        <header>
          <Waves size={22} /> Facet <span>Material study</span>
        </header>
        <h1>Glass over video</h1>
        <p>
          Follow a thin line through the edge of the glass. Pause the loop and hide the overlay to
          compare the same frame.
        </p>
        <GlassBackground
          className="gv-screen"
          background={
            <video
              ref={video}
              muted
              playsInline
              loop
              autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches}
              onPlaying={() => {
                setPlaying(true)
                setFailed(false)
              }}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
            >
              <source src={clip} type="video/mp4" />
              <source src={webm} type="video/webm" />
            </video>
          }
        >
          {show && sample === 'Button' && (
            <Button size="lg" aria-label={playing ? 'Pause loop' : 'Play loop'} onClick={play}>
              {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            </Button>
          )}
          {show && sample === 'Toggle' && (
            <Toggle size="lg" defaultPressed aria-label="Highlight waves">
              <Waves />
            </Toggle>
          )}
          {show && sample === 'Switch' && (
            <Switch size="lg" defaultChecked aria-label="Sample switch" />
          )}
          {show && sample === 'Slider' && <Slider defaultValue={50} aria-label="Sample slider" />}
          {show && sample === 'Panel' && (
            <Surface variant="glass" padding={22}>
              <strong>Coastal currents</strong>
              <br />8 seconds · Silent loop
            </Surface>
          )}
        </GlassBackground>
        <div className="gv-bar">
          <Button variant="solid" onClick={play}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
            {playing ? 'Pause' : 'Play'}
          </Button>
          <IconButton
            aria-label="Replay"
            variant="secondary"
            onClick={() => {
              video.current!.currentTime = 0
              if (video.current!.paused) play()
            }}
          >
            <RotateCcw size={18} />
          </IconButton>
          <Button
            variant={slow ? 'solid' : 'secondary'}
            aria-pressed={slow}
            onClick={() => {
              video.current!.playbackRate = slow ? 1 : 0.25
              setSlow(!slow)
            }}
          >
            ¼ speed
          </Button>
          <Switch label="Show overlay" checked={show} onChange={(e) => setShow(e.target.checked)} />
        </div>
        {failed && (
          <p role="alert">
            This browser couldn't play the video. <a href={clip}>Open the clip</a>
          </p>
        )}
        <div className="gv-bar" role="group" aria-label="Overlay">
          {['Button', 'Toggle', 'Switch', 'Slider', 'Panel'].map((name) => (
            <Button
              key={name}
              size="sm"
              variant={sample === name ? 'solid' : 'secondary'}
              aria-pressed={sample === name}
              onClick={() => {
                select(name)
                setShow(true)
              }}
            >
              {name}
            </Button>
          ))}
        </div>
      </main>
    </Theme>
  )
}
