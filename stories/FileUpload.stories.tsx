import type { Meta, StoryObj } from '@storybook/react-vite'
import { FileUpload } from '../src'
import { expect, fn } from 'storybook/test'
const meta = {
  title: 'Forms/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Choose or drop files into the native file input. onFilesChange receives local File objects. The host app controls where and how they are uploaded.',
      },
    },
  },
  args: {
    label: 'Proofs',
    name: 'files',
    multiple: true,
    accept: '.pdf',
    prompt: 'Drop PDFs or choose files',
    hint: 'PDF documents',
    onFilesChange: fn(),
  },
} satisfies Meta<typeof FileUpload>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const file = new File(['sample'], 'proof.pdf', { type: 'application/pdf' })
    const field = canvas.getByLabelText('Proofs') as HTMLInputElement
    await userEvent.upload(field, file)
    await expect(field.files?.[0].name).toBe('proof.pdf')
    await expect(args.onFilesChange).toHaveBeenCalledWith([file])
    await userEvent.click(canvas.getByText('Clear files'))
    await expect(field.files).toHaveLength(0)
  },
}
