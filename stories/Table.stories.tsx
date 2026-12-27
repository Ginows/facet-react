import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table } from '../src'

const meta = {
  title: 'Surfaces/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Compose with caption, thead and tbody. Include scope on column headings. Wide tables scroll inside their container.',
      },
    },
  },
  args: {
    variant: 'lines',
    density: 'comfortable',
    children: (
      <>
        <caption>Files</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ripple.svg</td>
            <td>30 KB</td>
          </tr>
          <tr>
            <td>Fold.png</td>
            <td>3 MB</td>
          </tr>
        </tbody>
      </>
    ),
  },
} satisfies Meta<typeof Table>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Plain: Story = { args: { variant: 'plain', density: 'spacious' } }
export const Striped: Story = { args: { variant: 'striped', density: 'compact' } }
