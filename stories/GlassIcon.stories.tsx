import type { Meta, StoryObj } from '@storybook/react-vite'
import { GlassIcon, Flex, type GlassIconName } from '../src'

const shapes: GlassIconName[] = [
  'heart',
  'upvote',
  'downvote',
  'bookmark',
  'star',
  'spark',
  'bolt',
  'check',
]
const meta = {
  title: 'Data display/GlassIcon',
  component: GlassIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Small vector symbols with a curved highlight and a colored edge. They are decorative by default. Give a standalone image an aria-label, or put it beside text and let the text name the action. For a toggle, use ReactionButton.',
      },
    },
  },
  argTypes: {
    name: { options: shapes, control: 'select' },
    size: { control: { type: 'number', min: 12, max: 144 } },
  },
  args: { name: 'heart', size: 56 },
} satisfies Meta<typeof GlassIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const Symbols: Story = {
  render: () => (
    <Flex gap={14} align="center" wrap>
      {shapes.map((name) => (
        <GlassIcon name={name} size={36} aria-label={name} key={name} />
      ))}
    </Flex>
  ),
}
export const BrandAndStatus: Story = {
  render: () => (
    <Flex gap={14} align="center" wrap>
      {(['accent', 'success', 'warning', 'danger', 'neutral'] as const).map((tone) => (
        <GlassIcon name="star" tone={tone} size={40} aria-label={tone} key={tone} />
      ))}
    </Flex>
  ),
}
export const InText: Story = {
  render: () => (
    <span>
      <GlassIcon name="check" size="1.25em" /> Saved to your library
    </span>
  ),
}
