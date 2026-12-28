import { expect, screen, waitFor } from 'storybook/test'
import { Theme, Card, Button, Switch, palettes, Combobox } from '../src'
import { Settings } from './Playground'
import type { Meta, StoryObj } from '@storybook/react-vite'
const meta = {
  title: 'Explore/Theme',
  id: 'start-here-foundations',
  component: Theme,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Import @ginows/facet-react/styles.css once. Add the optional @ginows/facet-react/font.css for Plus Jakarta Sans. Theme applies light, dark or system colors to its children and carries the mode into dialogs. A nested Theme inherits the mode and brand unless it overrides them. Adjust --facet-radius, --facet-font or --facet-accent in your app stylesheet.',
      },
    },
  },
  args: {
    mode: 'light',
    children: (
      <Card>
        <div className="lab-stack">
          <Switch label="Email updates" defaultChecked />
          <Button>Save changes</Button>
        </div>
      </Card>
    ),
  },
} satisfies Meta<typeof Theme>
export default meta
type Story = StoryObj<typeof meta>
export const Light: Story = {}
export const Dark: Story = { args: { mode: 'dark' } }
export const Preferences: Story = { render: () => <Settings /> }
export const OneColor: Story = { args: { brand: { light: { accent: '#00675e' } } } }
export const Lagoon: Story = { args: { brand: palettes.Lagoon } }
export const Iris: Story = { args: { brand: palettes.Iris } }
export const Cove: Story = { args: { brand: palettes.Cove } }
export const Sorbet: Story = { args: { brand: palettes.Sorbet } }
export const Saffron: Story = { args: { brand: palettes.Saffron } }

export const Nested: Story = {
  render: () => (
    <Theme mode="dark">
      <Card>
        <Theme brand={palettes.Sorbet}>
          <Combobox
            label="Format"
            placeholder="Choose a size"
            options={[
              { value: 'A4', label: 'A4' },
              { value: 'A5', label: 'A5' },
            ]}
          />
        </Theme>
      </Card>
    </Theme>
  ),
}
export const NestedInteraction: Story = {
  ...Nested,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Format' })
    const theme = input.closest('.fc-theme')!
    await expect(theme).toHaveAttribute('data-facet-theme', 'dark')
    await userEvent.type(input, 'A')
    const list = await screen.findByRole('listbox', { name: 'Format' })
    const portal = list.closest('[data-facet-theme]')!
    await expect(portal).toHaveAttribute('data-facet-theme', 'dark')
    await expect(getComputedStyle(portal).getPropertyValue('--facet-accent').trim()).toBe(
      palettes.Sorbet.dark.accent,
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(list).not.toBeInTheDocument())
  },
}
