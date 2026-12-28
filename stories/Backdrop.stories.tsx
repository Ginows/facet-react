import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { expect } from 'storybook/test'
import { Backdrop, Button, type BackdropProps } from '../src'
import { prints } from './prints'

function Proof({ variant }: BackdropProps) {
  const [covered, cover] = useState(true)
  return (
    <div
      style={{
        position: 'relative',
        display: 'grid',
        placeItems: 'center',
        borderRadius: 'var(--facet-panel-radius)',
        background: 'url("' + prints[0].src + '") center / cover',
        aspectRatio: '3 / 2',
      }}
    >
      {covered && <Backdrop variant={variant} />}
      <Button variant="solid" style={{ position: 'relative' }} onClick={() => cover(!covered)}>
        {covered ? <Eye size={16} /> : <EyeOff size={16} />}
        {covered ? 'Reveal print' : 'Cover print'}
      </Button>
    </div>
  )
}
const meta = {
  title: 'Feedback/Backdrop',
  component: Backdrop,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Put this decorative layer inside a positioned container. Dim keeps the details sharp. Blur softens them where supported. The backdrop has no focus management and cannot protect private content. Use Dialog for a modal.',
      },
    },
  },
  args: { variant: 'dim' },
  render: (args) => <Proof {...args} />,
} satisfies Meta<typeof Backdrop>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Blur: Story = { args: { variant: 'blur' } }
export const Reveal: Story = {
  ...Blur,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Reveal print' })
    await userEvent.click(button)
    await expect(button).toHaveAccessibleName('Cover print')
    await userEvent.click(button)
    await expect(button).toHaveAccessibleName('Reveal print')
  },
}
