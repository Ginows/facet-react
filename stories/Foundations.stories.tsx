import { Theme, Card, Button, Switch, palettes } from '../src'
import { Settings } from './Playground'
import type { Meta, StoryObj } from '@storybook/react-vite'
const meta = {
  title: 'Start here/Foundations',
  component: Theme,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Import @ginows/facet-react/styles.css once. Add the optional @ginows/facet-react/font.css for Plus Jakarta Sans. Theme applies light, dark or system colors to its children and carries the mode into dialogs. Adjust --facet-radius, --facet-font or --facet-accent in your app stylesheet.',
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
