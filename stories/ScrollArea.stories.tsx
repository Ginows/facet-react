import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea, List, ListItem } from '../src'

const meta = {
  title: 'Layout/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A named, focusable native scroll region. Choose an axis to avoid trapping scroll on neighboring content.',
      },
    },
  },
  args: {
    maxHeight: 156,
    'aria-label': 'Edition history',
    children: (
      <List>
        {Array.from({ length: 18 }, (_, i) => (
          <ListItem key={i}>Edition {i + 1}</ListItem>
        ))}
      </List>
    ),
  },
} satisfies Meta<typeof ScrollArea>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
