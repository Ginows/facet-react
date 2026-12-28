import { useEffect, useState } from 'react'
import { Catalog } from './Catalog'
import { Explore, sections } from './Explore'
import { MaterialLab } from './MaterialLab'
import { Playground } from './Playground'
import { Reactions } from './Reactions'
import { Pressroom } from './Pressroom'
import { Variants } from './Variants'

function current() {
  return sections.find((s) => s.id === window.location.hash.slice(1))?.id ?? 'playground'
}

/** Preserve the visitor's work when switching between examples in the file. */
export function Offline() {
  const [active, show] = useState(current)
  const [visited, remember] = useState(() => new Set([active]))
  useEffect(() => {
    function sync() {
      const next = current()
      show(next)
      remember((prev) => new Set([...prev, next]))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const views = {
    playground: <Playground offline />,
    pressroom: <Pressroom />,
    reactions: <Reactions />,
    variants: <Variants />,
    material: <MaterialLab />,
    catalog: <Catalog offline />,
  }
  return (
    <>
      <Explore active={active} />
      {sections.map(({ id }) =>
        visited.has(id) ? (
          <div key={id} hidden={id !== active}>
            {views[id]}
          </div>
        ) : null,
      )}
    </>
  )
}
