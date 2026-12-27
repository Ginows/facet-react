import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShell, Box, Card, Grid, AppBar, Button } from '../src'

const meta = {
  title: 'Layout/AppShell',
  component: AppShell,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Supply header, sidebar, content and optionally a footer. The shell owns the main landmark. Its sidebar stacks above the content below 46rem of available width.',
      },
    },
  },
  args: {
    style: { minHeight: 340 },
    header: (
      <AppBar actions={<Button size="sm">Invite</Button>}>
        <strong>Current</strong>
      </AppBar>
    ),
    sidebar: <Box padding={20}>Library</Box>,
    children: (
      <Box padding={20}>
        <Grid min={175}>
          <Card>Files</Card>
          <Card>Tasks</Card>
        </Grid>
      </Box>
    ),
  },
} satisfies Meta<typeof AppShell>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
