import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Button, GlassIcon, Rating, ReactionButton, Surface, Switch, Theme } from '../src'

function Samples() {
  const [shown, toggle] = useState(true)
  return (
    <Theme mode="light">
      <button onClick={() => toggle(!shown)}>Mount controls</button>
      <Surface variant="glass">
        <GlassIcon name="star" aria-label="Favorite" />
        <ReactionButton aria-label="Save" icon="bookmark" defaultPressed count={0} />
        <Rating aria-label="Score" defaultValue={3} />
      </Surface>
      {shown && (
        <>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Switch key={size} size={size} aria-label={size} defaultChecked />
          ))}
          {Array.from({ length: 48 }, (_, index) => (
            <Button style={{ width: 172 }} key={index}>
              Save
            </Button>
          ))}
        </>
      )}
    </Theme>
  )
}

createRoot(document.getElementById('sample')!).render(<Samples />)
