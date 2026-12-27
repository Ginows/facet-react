import type { Meta, StoryObj } from '@storybook/react-vite'
import { Grid, Card, Stat, GridItem } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Use min for a fluid card wall that responds to its available space. Use columns for a fixed or viewport-based grid. Plain children work directly. GridItem adds explicit spans and full-width rows.',
      },
    },
  },
  args: {
    min: 180,
    children: ['Dawn', 'Harbor', 'Tide', 'Dusk'].map((title, i) => (
      <Card key={title}>
        <Stat label={title} value={[142, 89, 217, 52][i]} detail="proofs" />
      </Card>
    )),
  },
} satisfies Meta<typeof Grid>
export default meta
type Story = StoryObj<typeof meta>
export const Fluid: Story = {}
export const Dashboard: Story = {
  args: {
    columns: { base: 1, sm: 2, lg: 3 },
    children: (
      <>
        <GridItem span="full">
          <Card>All projects</Card>
        </GridItem>
        <GridItem span={2}>
          <Card>Latest activity</Card>
        </GridItem>
        <Card>Files</Card>
      </>
    ),
  },
}
export const TwelveTracks: Story = {
  args: {
    columns: 12,
    gap: 8,
    children: (
      <>
        <GridItem span={4}>
          <Card>Four</Card>
        </GridItem>
        <GridItem span={8}>
          <Card>Eight</Card>
        </GridItem>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const left = canvas.getByText('Four'),
      right = canvas.getByText('Eight')
    await expect(right.offsetWidth).toBeGreaterThan(left.offsetWidth * 1.8)
    await expect(right.offsetTop).toBe(left.offsetTop)
  },
}
