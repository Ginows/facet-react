import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Postcard } from './Postcard'

const meta = {
  title: 'Examples/Postcard',
  component: Postcard,
  parameters: { standalone: true, controls: { disable: true } },
  render: (_, { globals: { mode } }) => (
    <Postcard
      key={mode}
      initialDark={
        mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme:dark)').matches)
      }
    />
  ),
} satisfies Meta<typeof Postcard>
export default meta
type Story = StoryObj<typeof meta>
export const Coastline: Story = {}
export const Edit: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('link', { name: 'Save SVG' })
    const previous = save.getAttribute('href')
    await userEvent.click(canvas.getByRole('switch', { name: 'Seabirds' }))
    await expect(save.getAttribute('href')).not.toBe(previous)
    const sun = canvas.getByRole('switch', { name: 'Sun' })
    await userEvent.click(sun)
    const slider = canvas.getByRole('slider', { name: 'Sun height' })
    await expect(slider).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(sun)
    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(slider).toHaveAttribute('aria-valuetext', '71%')
    await userEvent.click(canvas.getByRole('button', { name: /Change palette/ }))
    await expect(save).toHaveAttribute('download', 'cove.svg')
  },
}
