import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { MaterialLab } from './MaterialLab'
const meta = {
  title: 'Start here/Material',
  component: MaterialLab,
  parameters: { standalone: true, controls: { disable: true } },
} satisfies Meta<typeof MaterialLab>
export default meta
type Story = StoryObj<typeof meta>
export const GlassAndColor: Story = {}
export const GlassAndColorInteraction: Story = {
  ...GlassAndColor,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const [edit, view] = canvas.getAllByRole('radio')
    await userEvent.click(view)
    await expect(edit).not.toBeChecked()
    const optics = canvas
      .getAllByRole('button', { name: 'Copy link' })[0]
      .querySelector('.fc-optics')!
    await waitFor(() =>
      expect(getComputedStyle(optics).backgroundImage).toContain('radial-gradient'),
    )
    await userEvent.click(edit)
  },
}
