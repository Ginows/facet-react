import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Catalog } from './Catalog'
const meta = {
  title: 'Explore/Component catalog',
  id: 'start-here-catalog',
  component: Catalog,
  parameters: { standalone: true },
  render: (_, { globals }) => <Catalog mode={globals.mode} />,
} satisfies Meta<typeof Catalog>
export default meta
export const AllComponents: StoryObj<typeof meta> = {}
export const AllComponentsInteraction: StoryObj<typeof meta> = {
  ...AllComponents,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole('searchbox')
    await userEvent.type(search, 'Input OTP')
    await expect(canvas.getByRole('link', { name: 'PinInput' })).toHaveAttribute(
      'href',
      './?path=/docs/forms-pininput--docs',
    )
    await userEvent.clear(search)
  },
}
