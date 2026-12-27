import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Form,
  Input,
  Switch,
  Button,
  Autocomplete,
  Combobox,
  MultiSelect,
  PinInput,
  NumberInput,
  ListSelect,
  ColorPicker,
} from '../src'
import { expect, waitFor, screen, fn } from 'storybook/test'
const meta = {
  title: 'Forms/Form',
  component: Form,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use the native action and method or an optional onValues handler that receives FormData after browser validation. A submitter with a name contributes its own value.',
      },
    },
  },
  args: {
    onValues: fn(),
    children: (
      <>
        <Input name="project" label="Project" required />
        <Switch label="Notify" name="notify" defaultChecked />
        <Button type="submit" name="save" value="draft">
          Save draft
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Form>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent, args }) => {
    const submit = canvas.getByText('Save draft')
    await userEvent.click(submit)
    await expect(args.onValues).not.toHaveBeenCalled()
    await userEvent.type(canvas.getByLabelText('Project'), 'Shoal')
    await userEvent.click(submit)
    await expect(args.onValues).toHaveBeenCalledTimes(1)
    const data = (args.onValues as ReturnType<typeof fn>).mock.calls[0][0] as FormData
    await expect(Object.fromEntries(data)).toEqual({
      project: 'Shoal',
      notify: 'on',
      save: 'draft',
    })
  },
}

const cities = [
  { label: 'Osaka', value: 'OSA' },
  { label: 'Tokyo', value: 'TYO' },
]
export const Reset: Story = {
  args: {
    children: (
      <>
        <Autocomplete
          name="finish"
          label="Finish"
          defaultValue="Satin"
          options={['Satin', 'Silk']}
        />
        <Combobox name="city" label="Location" defaultValue="OSA" options={cities} />
        <MultiSelect name="markets" label="Markets" defaultValue={['TYO']} options={cities} />
        <ListSelect name="office" label="Office" defaultValue="TYO" options={cities} />
        <NumberInput name="copies" label="Copies" defaultValue={24} />
        <PinInput name="code" label="Code" defaultValue="0245" length={4} />
        <ColorPicker name="ink" label="Ink" defaultValue="#456688" />
        <Button type="reset">Reset</Button>
      </>
    ),
  },
}
export const ResetInteraction: Story = {
  ...Reset,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const reset = canvas.getByText('Reset')
    const form = reset.closest('form')!
    const read = () => Object.fromEntries(new FormData(form))
    const original = {
      finish: 'Satin',
      city: 'OSA',
      markets: 'TYO',
      office: 'TYO',
      copies: '24',
      code: '0245',
      ink: '#456688',
    }
    await expect(read()).toEqual(original)
    const finish = canvas.getByLabelText('Finish')
    await userEvent.clear(finish)
    await userEvent.type(finish, 'Matt')
    await userEvent.keyboard('{Escape}')
    const location = canvas.getByLabelText('Location')
    await userEvent.clear(location)
    await userEvent.type(location, 'Tok')
    await userEvent.click(await screen.findByRole('option', { name: 'Tokyo' }))
    await userEvent.click(canvas.getByLabelText('Remove Tokyo'))
    await userEvent.click(canvas.getByRole('combobox', { name: /Office/ }))
    await userEvent.click(await screen.findByRole('option', { name: 'Osaka' }))
    await userEvent.click(canvas.getByLabelText('Increase'))
    await userEvent.click(canvas.getAllByRole('textbox', { name: /Code/ })[0])
    await userEvent.keyboard('7')
    await userEvent.clear(canvas.getByLabelText('Ink'))
    await userEvent.type(canvas.getByLabelText('Ink'), '#122345')
    await expect(read()).toMatchObject({
      finish: 'Matt',
      city: 'TYO',
      office: 'OSA',
      copies: '25',
      ink: '#122345',
    })
    await expect(new FormData(form).getAll('markets')).toEqual([])
    await userEvent.click(reset)
    await waitFor(() => expect(read()).toEqual(original))
    await expect(canvas.getByLabelText('Location')).toHaveValue('Osaka')
    await expect(canvas.getByRole('combobox', { name: /Office/ })).toHaveTextContent('Tokyo')
  },
}
