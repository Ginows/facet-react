import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { useState } from 'react'
import { ArrowLeftRight, Download } from 'lucide-react'
import { Button, GlassBackground } from '../src'
import { prints } from './prints'
import { rulings } from './waves'

const meta = {
  title: 'Surfaces/GlassBackground',
  component: GlassBackground,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Give direct glass buttons a CSS background they can refract on Safari, Firefox and Chromium. Use an image, a gradient or a combination. Labels remain ordinary HTML. Keep the area behind words calm and check contrast in both themes.',
      },
    },
  },
  args: {
    background: rulings,
    style: { display: 'grid', placeItems: 'center', padding: '56px 16px', borderRadius: 18 },
    children: (
      <Button size="lg" style={{ width: '82%' }}>
        Continue
      </Button>
    ),
  },
} satisfies Meta<typeof GlassBackground>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Artwork: Story = {
  render: ({ style }) => {
    const [flipped, flip] = useState(false)
    return (
      <GlassBackground
        style={style}
        background={`linear-gradient(color-mix(in srgb,var(--facet-surface) 77%,transparent),color-mix(in srgb,var(--facet-surface) 82%,transparent)),url("${prints[0].src}") center ${flipped ? '76%' : '22%'} / cover`}
      >
        <Button size="lg" onClick={() => flip(!flipped)}>
          <ArrowLeftRight size={17} />
          Shift artwork
        </Button>
      </GlassBackground>
    )
  },
}
export const Gradient: Story = {
  args: {
    background:
      'radial-gradient(ellipse at 70% 8%, color-mix(in srgb,var(--facet-tint-end) 36%,transparent) 0 34%,transparent 34.2%), linear-gradient(40deg, color-mix(in srgb,var(--facet-tint-start) 44%,transparent) 32%, var(--facet-surface) 32.2% 55%, var(--facet-wash) 55.2%)',
    children: (
      <Button>
        <Download size={18} />
        Save proof
      </Button>
    ),
  },
}
export const ArtworkInteraction: Story = {
  ...Artwork,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Shift artwork' })
    const host = button.parentElement!
    await waitFor(() => expect(button.querySelector('foreignObject')).toBeInTheDocument())
    await userEvent.click(button)
    await expect(host.style.getPropertyValue('--fc-art')).toContain('76%')
    await expect(button).toHaveAccessibleName('Shift artwork')
  },
}
