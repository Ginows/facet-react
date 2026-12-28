import { expect, screen, waitFor } from 'storybook/test'
import { Playground } from './Playground'
import type { Meta, StoryObj } from '@storybook/react-vite'
const meta = {
  title: 'Examples/Playground',
  id: 'start-here-playground',
  component: Playground,
  parameters: { standalone: true },
  render: (args, { globals }) => (
    <Playground
      {...args}
      key={globals.mode}
      initialMode={
        globals.mode === 'dark' ||
        (globals.mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
          ? 'dark'
          : 'light'
      }
    />
  ),
} satisfies Meta<typeof Playground>
export default meta
type Story = StoryObj<typeof meta>
export const Showcase: Story = {}
export const Branding: Story = { args: { customize: true } }
export const Night: Story = { globals: { mode: 'dark' } }
export const Workflow: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Add task'))
    await userEvent.type(await screen.findByLabelText('Task'), 'Pack prints')
    await userEvent.click(screen.getByRole('dialog').querySelector('button[type=submit]')!)
    await expect(await canvas.findByText('Pack prints')).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'Can view' }))
    await userEvent.type(canvas.getByLabelText('Email address'), 'test@example.com')
    await userEvent.click(canvas.getByRole('button', { name: 'Invite' }))
    await expect(await canvas.findByText('test@example.com')).toBeVisible()
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Can edit' })).toBeChecked())
  },
}
export const BrandedDialog: Story = {
  tags: ['!dev', '!autodocs', '!manifest'],
  args: { customize: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Palette'), 'Fjord')
    const accent = canvas.getByText('Invite')
    await waitFor(() =>
      expect(getComputedStyle(accent).getPropertyValue('--facet-accent').trim()).toBe('#00655d'),
    )
    await expect(getComputedStyle(accent).fontFamily).toContain('Open Sans')
    await userEvent.click(canvas.getByText('Theme code'))
    const dialog = await screen.findByRole('dialog')
    await expect(getComputedStyle(dialog).fontFamily).toContain('Open Sans')
    await expect(getComputedStyle(dialog).getPropertyValue('--facet-accent').trim()).toBe('#00655d')
    await userEvent.keyboard('{Escape}')
  },
}
