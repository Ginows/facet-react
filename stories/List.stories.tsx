import type { Meta, StoryObj } from '@storybook/react-vite'
import { List, ListItem, Avatar } from '../src'

const meta = {
  title: 'Data display/List',
  component: List,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Plain list semantics with optional dividing lines. Compose each row with a ListItem, a leading visual and trailing actions.',
      },
    },
  },
  args: {
    children: (
      <>
        <ListItem leading={<Avatar name="Luca Voss" />} description="Art director">
          Luca Voss
        </ListItem>
        <ListItem leading={<Avatar name="Sol Chen" />} description="Printmaker">
          Sol Chen
        </ListItem>
      </>
    ),
  },
} satisfies Meta<typeof List>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
