import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../src'

const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use one primary action per task. The primary surface is glass. Choose solid for an opaque background, soft for a tinted action or secondary for a neutral border. The default type is button. Set type to submit inside forms. Loading preserves the label and disables repeat clicks.',
      },
    },
  },
  args: { children: 'Invite', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Quiet: Story = { args: { variant: 'ghost', children: 'Skip' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Remove' } }
export const Saving: Story = { args: { loading: true, children: 'Saving' } }
export const Disabled: Story = { args: { disabled: true } }
export const GlassSurface: Story = {
  args: { variant: 'primary' },
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByRole('button'))
    if (
      !matchMedia(
        '(forced-colors: active), (prefers-reduced-transparency: reduce), (prefers-contrast: more)',
      ).matches
    ) {
      if (!style.backgroundImage.includes('linear-gradient'))
        throw new Error('The primary surface lost its tint')
    }
    if (style.boxShadow.includes('inset')) throw new Error('Unexpected inner rim')
  },
}
export const Opaque: Story = { args: { variant: 'solid', children: 'Continue' } }
export const Soft: Story = { args: { variant: 'soft', children: 'Preview' } }
