import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListItem, List, Badge } from '../src'

const meta = {
  title: 'Data display/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Place inside a List. Actions stay outside the text so they remain independently focusable.',
      },
    },
  },
  args: { description: 'Updated today', children: 'Coastline', trailing: <Badge>Draft</Badge> },
} satisfies Meta<typeof ListItem>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <List>
      <ListItem {...args} />
    </List>
  ),
}
