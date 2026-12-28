import {
  BookOpen,
  Heart,
  GalleryHorizontal,
  LayoutGrid,
  SlidersHorizontal,
  Waves,
} from 'lucide-react'
import './explore.css'

export const sections = [
  { id: 'playground', label: 'Playground', story: 'showcase', icon: GalleryHorizontal },
  { id: 'pressroom', label: 'Pressroom', story: 'studio', icon: LayoutGrid },
  { id: 'reactions', label: 'Reactions', story: 'cover-vote', icon: Heart },
  { id: 'variants', label: 'Variants', story: 'try-variants', icon: SlidersHorizontal },
  { id: 'material', label: 'Glass & color', story: 'glass-and-color', icon: Waves },
  { id: 'catalog', label: 'Catalog', story: 'all-components', icon: BookOpen },
] as const
export type Section = (typeof sections)[number]['id']

export function Explore({ active }: { active?: Section }) {
  return (
    <nav className="facet-explore" aria-label="Facet examples" data-offline={!!active}>
      {sections.map(({ label, id, story, icon: Icon }) =>
        !active && id === 'playground' ? null : (
          <a
            key={id}
            href={
              active ? '#' + id : './?path=/story/start-here-' + id + '--' + story + '&panel=false'
            }
            target={active ? undefined : '_top'}
            aria-current={active === id ? 'page' : undefined}
          >
            <Icon size={16} aria-hidden />
            {label}
          </a>
        ),
      )}
    </nav>
  )
}
