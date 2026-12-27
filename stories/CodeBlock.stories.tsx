import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from '../src'

const meta = {
  title: 'Data display/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Show plain code with a copy action and keyboard scrolling. On a restricted clipboard the text is selected for manual copying.',
      },
    },
  },
  args: {
    language: 'tsx',
    children: '<Grid min={240} gap={16}>\n  <Card>Studio</Card>\n  <Card>Proofs</Card>\n</Grid>',
  },
} satisfies Meta<typeof CodeBlock>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
