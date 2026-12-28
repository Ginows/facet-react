import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { GlassVideo } from './GlassVideo'
import { MaterialLab } from './MaterialLab'
const meta = {
  title: 'Explore/Glass and color',
  id: 'start-here-material',
  component: MaterialLab,
  parameters: { standalone: true, controls: { disable: true } },
} satisfies Meta<typeof MaterialLab>
export default meta
type Story = StoryObj<typeof meta>
export const GlassAndColor: Story = {}
export const GlassOverVideo: Story = {
  render: (_, { globals }) => <GlassVideo mode={globals.mode} />,
}
export const GlassAndColorInteraction: Story = {
  ...GlassAndColor,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const [edit, view] = canvas.getAllByRole('radio')
    await userEvent.click(view)
    await expect(edit).not.toBeChecked()
    const optics = canvas
      .getAllByRole('button', { name: 'Copy link' })[0]
      .querySelector('.fc-light')!
    await waitFor(() =>
      expect(getComputedStyle(optics).backgroundImage).toContain('radial-gradient'),
    )
    await userEvent.click(edit)
  },
}
