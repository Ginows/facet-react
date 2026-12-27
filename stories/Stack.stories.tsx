import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack, Input, Switch, Button } from '../src'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Space vertical content consistently. The default gap is 16px and child controls fill the width.',
      },
    },
  },
  args: {
    children: (
      <>
        <Input label="Project" />
        <Switch label="Private" defaultChecked />
        <Button>Create</Button>
      </>
    ),
  },
} satisfies Meta<typeof Stack>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
