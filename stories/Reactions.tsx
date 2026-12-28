import { useMemo, useState } from 'react'
import { Check, FlipHorizontal, Moon, Palette, RotateCcw, Sun } from 'lucide-react'
import {
  Container,
  DropdownMenu,
  Flex,
  IconButton,
  Progress,
  ReactionButton,
  SegmentedControl,
  Surface,
  Theme,
  type GlassIconName,
  type SurfaceVariant,
} from '../src'
import { inks, plates, printSource } from './prints'
import './reactions.css'

const covers = [
  { plate: 0, votes: 47, alternatives: [0, 3, 5] },
  { plate: 1, votes: 35, alternatives: [1, 4, 2] },
  { plate: 5, votes: 24, alternatives: [5, 0, 1] },
]
const symbols: [GlassIconName, string][] = [
  ['heart', 'Heart'],
  ['upvote', 'Upvote'],
  ['downvote', 'Downvote'],
  ['bookmark', 'Bookmark'],
  ['star', 'Star'],
  ['spark', 'Spark'],
  ['bolt', 'Bolt'],
  ['check', 'Check'],
]
const total = covers.reduce((sum, item) => sum + item.votes, 0)
function Cover({
  cover,
  variant,
  selected,
  onVote,
}: {
  cover: (typeof covers)[number]
  variant: SurfaceVariant
  selected: number | null
  onVote: (plate: number | null) => void
}) {
  const { plate, votes, alternatives } = cover
  const { name, alt } = plates[plate]
  const [ink, changeInk] = useState(plate)
  const [mirrored, flip] = useState(false)
  const src = useMemo(() => printSource(plate, ink, 100, mirrored), [plate, ink, mirrored])
  const pressed = selected === plate
  const count = votes + Number(pressed)
  const share = (100 * count) / (total + Number(selected !== null))
  return (
    <article>
      <div className="vote-print">
        <img src={src} alt={ink === plate ? alt : name + ' in ' + inks[ink].name + ' inks'} />
        <Surface variant={variant} className="vote-inks" padding={0}>
          <DropdownMenu
            variant={variant}
            trigger={
              <IconButton aria-label={'Change inks for ' + name}>
                <Palette size={20} />
              </IconButton>
            }
            items={[
              ...alternatives.map((i) => ({
                label: (
                  <>
                    <i className="vote-color" style={{ background: inks[i].mid }} />
                    {inks[i].name}
                    {i === ink && <Check size={16} aria-label="Current" role="img" />}
                  </>
                ),
                onSelect: () => changeInk(i),
              })),
              {
                label: (
                  <>
                    <FlipHorizontal size={16} /> Mirror print
                  </>
                ),
                onSelect: () => flip(!mirrored),
              },
            ]}
          />
        </Surface>
        <Surface variant={variant} className="vote-title" padding={8}>
          <h2>{name}</h2>
          <ReactionButton
            variant={variant}
            icon="heart"
            aria-label={'Save ' + name}
            defaultPressed={plate === 1}
          />
          <ReactionButton
            variant={variant}
            icon="upvote"
            aria-label={'Upvote ' + name}
            count={count}
            pressed={pressed}
            onPressedChange={(active) => onVote(active ? plate : null)}
          />
        </Surface>
      </div>
      <div className="vote-result">
        <Progress
          aria-label={name + ' share of votes'}
          value={share}
          size="sm"
          variant={variant === 'glass' ? 'gradient' : 'solid'}
        />
        <span>{Math.round(share)}%</span>
      </div>
    </article>
  )
}

export function Reactions({ initialMode = 'light' }: { initialMode?: 'light' | 'dark' }) {
  const [dark, setDark] = useState(initialMode === 'dark')
  const [variant, setVariant] = useState<SurfaceVariant>('glass')
  const [selected, vote] = useState<number | null>(0)
  const [revision, reset] = useState(0)
  return (
    <Theme mode={dark ? 'dark' : 'light'} className="vote">
      <Container maxWidth={1240}>
        <main>
          <header>
            <div>
              <div className="vote-edition">
                Print club <span /> Summer edition
              </div>
              <h1>Pick a cover</h1>
              <p>Upvote one print and save any you love. Try changing the inks.</p>
            </div>
            <Flex align="center" gap={8} wrap>
              <SegmentedControl
                aria-label="Finish"
                variant={variant}
                value={variant}
                onValueChange={(next) => setVariant(next as SurfaceVariant)}
                options={[
                  { value: 'glass', label: 'Glass' },
                  { value: 'solid', label: 'Solid' },
                ]}
              />
              <IconButton
                aria-label={dark ? 'Light mode' : 'Dark mode'}
                onClick={() => setDark(!dark)}
              >
                {dark ? <Sun size={20} /> : <Moon size={20} />}
              </IconButton>
              <IconButton
                aria-label="Reset demo"
                onClick={() => {
                  vote(0)
                  reset(revision + 1)
                  setVariant('glass')
                }}
              >
                <RotateCcw size={19} />
              </IconButton>
            </Flex>
          </header>
          <div className="vote-covers" key={revision}>
            {covers.map((cover) => (
              <Cover key={cover.plate} {...{ cover, variant, selected }} onVote={vote} />
            ))}
          </div>
          <footer>
            <div>
              <h2>Reactions</h2>
              <p>Toggle a symbol to try it. Changes stay in this demo.</p>
            </div>
            <div className="vote-symbols" key={revision} role="group" aria-label="Try reactions">
              {symbols.map(([icon, text]) => (
                <div key={icon}>
                  <ReactionButton
                    size="lg"
                    variant={variant}
                    icon={icon}
                    defaultPressed
                    aria-label={text}
                  />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </footer>
        </main>
      </Container>
    </Theme>
  )
}
