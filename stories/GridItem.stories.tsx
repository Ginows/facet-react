import type { Meta, StoryObj } from '@storybook/react-vite'
import { GridItem, Grid, Card } from '../src'

const meta = {
  title: 'Layout/GridItem',
  component: GridItem,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Only wrap cells that need to span more than one track. In a fluid grid, use the full span for a section heading.',
      },
    },
  },
  args: { span: 2, children: <Card>Wide cell</Card> },
} satisfies Meta<typeof GridItem>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <Grid columns={3}>
      <GridItem {...args} />
      <Card>Next</Card>
    </Grid>
  ),
}
