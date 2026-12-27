import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tree } from '../src'
import { expect } from 'storybook/test'
import { Folder } from 'lucide-react'
const meta = {
  title: 'Data display/Tree',
  component: Tree,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Single selection and expandable branches. Each value must be unique across the tree. Arrows navigate and expand, Space selects, Enter activates and typing searches visible labels.',
      },
    },
  },
  args: {
    'aria-label': 'Library',
    items: [
      {
        label: 'Prints',
        value: 'prints',
        icon: <Folder size={17} />,
        children: [
          { label: 'Dune', value: 'dune' },
          { label: 'Stone', value: 'stone' },
        ],
      },
      {
        label: 'Reference',
        value: 'ref',
        icon: <Folder size={17} />,
        children: [{ label: 'Scans', value: 'scans' }],
      },
      { label: 'Archive', value: 'archive' },
    ],
  },
} satisfies Meta<typeof Tree>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const top = canvas.getByRole('treeitem', { name: 'Prints' })
    top.focus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(canvas.getByRole('treeitem', { name: 'Dune' })).toHaveFocus()
    await userEvent.keyboard('s ')
    await expect(canvas.getByRole('treeitem', { name: 'Stone' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(top).toHaveFocus()
    await expect(top).toHaveAttribute('aria-expanded', 'false')
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('treeitem', { name: 'Archive' })).toHaveFocus()
  },
}
export const Expanded: Story = {
  args: { defaultExpanded: ['prints', 'ref'], defaultValue: 'stone' },
}
