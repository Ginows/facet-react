import { useState } from 'react'
import { Check, Moon, Sun, ArrowRight, RotateCcw } from 'lucide-react'
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  CodeBlock,
  Container,
  DataTable,
  Flex,
  Form,
  Grid,
  Heading,
  IconButton,
  Input,
  NumberInput,
  Progress,
  RadioGroup,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Tag,
  Text,
  Theme,
  Toggle,
  type CardProps,
  type ControlSize,
  type ControlVariant,
  type FieldVariant,
  type TableProps,
} from '../src'

const stock = [
  { label: 'Matte', value: 'matte' },
  { label: 'Gloss', value: 'gloss' },
]
const sizes = [
  { label: 'Small', value: 'sm' },
  { label: 'Medium', value: 'md' },
  { label: 'Large', value: 'lg' },
]
const surfaces = ['raised', 'glass', 'outline', 'soft', 'plain'] as const
const fields = ['outline', 'filled', 'underline'] as const
const names = {
  glass: 'Glass',
  solid: 'Solid',
  raised: 'Raised',
  outline: 'Outline',
  soft: 'Soft',
  plain: 'Plain',
  filled: 'Filled',
  underline: 'Underline',
  striped: 'Striped',
  lines: 'Lines',
  compact: 'Compact',
  comfortable: 'Comfortable',
  spacious: 'Spacious',
}
const team = [
  { id: 1, name: 'Pia James', edition: 12, stock: 'Matte' },
  { id: 2, name: 'Ravi Das', edition: 4, stock: 'Gloss' },
  { id: 3, name: 'Liv Park', edition: 30, stock: 'Matte' },
]

export function Variants({ initialMode = 'light' }: { initialMode?: 'light' | 'dark' }) {
  const [mode, setMode] = useState(initialMode)
  const [size, resize] = useState<ControlSize>('md')
  const [field, setField] = useState<FieldVariant>('outline')
  const [material, setMaterial] = useState<ControlVariant>('glass')
  const [surface, setSurface] = useState<NonNullable<CardProps['variant']>>('raised')
  const [table, setTable] = useState<NonNullable<TableProps['variant']>>('striped')
  const [density, setDensity] = useState<NonNullable<TableProps['density']>>('comfortable')
  const [action, tryAction] = useState('')
  const [saved, save] = useState('')

  const jsx = `<Card variant="${surface}">
  <Form>
    <Input name="title" label="Title" variant="${field}" size="${size}" />
    <NumberInput name="copies" label="Copies" min={1} variant="${field}" size="${size}" />
    <SegmentedControl aria-label="Paper" name="stock"
      variant="${material}" size="${size}" defaultValue="matte"
      options={[{ value: 'matte', label: 'Matte' }, { value: 'gloss', label: 'Gloss' }]}
    />
    <Switch name="signed" label="Sign prints" variant="${material}" size="${size}" />
    <Button type="submit" variant="${material}" size="${size}">Save proof</Button>
  </Form>
</Card>`
  return (
    <Theme
      mode={mode}
      style={{
        paddingBlock: 'clamp(24px, 5vw, 58px)',
        minHeight: '100dvh',
        boxSizing: 'border-box',
      }}
    >
      <Container maxWidth={1090}>
        <Stack gap={34}>
          <Flex justify="space-between">
            <Stack gap={8}>
              <Heading level={1} size="lg">
                Component variants
              </Heading>
              <Text tone="muted" as="p">
                Try a combination, then copy its JSX.
              </Text>
            </Stack>
            <IconButton
              aria-label={mode === 'light' ? 'Dark mode' : 'Light mode'}
              onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
            >
              {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </IconButton>
          </Flex>
          <Grid min={325} gap={28} align="start">
            <Stack gap={20}>
              <Flex justify="space-between">
                <Heading size="sm">Appearance</Heading>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    resize('md')
                    setField('outline')
                    setMaterial('glass')
                    setSurface('raised')
                  }}
                >
                  <RotateCcw size={14} />
                  Reset styles
                </Button>
              </Flex>
              <Stack gap={7}>
                <Text size="sm" weight={660}>
                  Control size
                </Text>
                <SegmentedControl
                  aria-label="Control size"
                  value={size}
                  options={sizes}
                  onValueChange={(v) => resize(v as ControlSize)}
                />
              </Stack>
              <Grid min={135} gap={14}>
                <Select
                  label="Fields"
                  value={field}
                  onChange={(event) => setField(event.target.value as FieldVariant)}
                >
                  {fields.map((value) => (
                    <option key={value} value={value}>
                      {names[value]}
                    </option>
                  ))}
                </Select>
                <Select
                  label="Card"
                  value={surface}
                  onChange={(event) => setSurface(event.target.value as typeof surface)}
                >
                  {surfaces.map((value) => (
                    <option key={value} value={value}>
                      {names[value]}
                    </option>
                  ))}
                </Select>
              </Grid>
              <RadioGroup
                orientation="horizontal"
                variant="cards"
                aria-label="Material"
                value={material}
                options={[
                  { label: 'Glass', value: 'glass' },
                  { label: 'Solid', value: 'solid' },
                ]}
                onValueChange={(v) => setMaterial(v as ControlVariant)}
              />
              <Text as="p" size="sm" tone="muted">
                Use glass on calm surfaces. Solid controls keep their own background over art,
                photos, and patterns.
              </Text>
            </Stack>
            <Card variant={surface}>
              <Form
                onValues={(data) =>
                  save(
                    String(data.get('title')).trim() +
                      ' · ' +
                      data.get('copies') +
                      ' × ' +
                      data.get('stock'),
                  )
                }
                onChange={() => save('')}
              >
                <Flex justify="space-between">
                  <Heading size="sm">Print proof</Heading>
                  <Badge tone="accent">Preview</Badge>
                </Flex>
                <Grid min={135} gap={14}>
                  <Input
                    label="Title"
                    name="title"
                    size={size}
                    variant={field}
                    required
                    defaultValue="Sea glass"
                  />
                  <NumberInput
                    label="Copies"
                    name="copies"
                    size={size}
                    variant={field}
                    min={1}
                    required
                    defaultValue={12}
                  />
                </Grid>
                <SegmentedControl
                  aria-label="Paper"
                  name="stock"
                  options={stock}
                  size={size}
                  variant={material}
                  defaultValue="matte"
                  onValueChange={() => save('')}
                />
                <Switch
                  defaultChecked
                  name="signed"
                  label="Sign prints"
                  size={size}
                  variant={material}
                />
                <Button type="submit" variant={material} size={size}>
                  {saved ? (
                    <>
                      <Check size={17} />
                      Saved
                    </>
                  ) : (
                    <>
                      Save proof
                      <ArrowRight size={17} />
                    </>
                  )}
                </Button>
                <Text
                  as="div"
                  size="sm"
                  tone="muted"
                  role="status"
                  style={{ overflowWrap: 'anywhere' }}
                >
                  {saved || 'Changes stay in this example.'}
                </Text>
              </Form>
            </Card>
          </Grid>
          <CodeBlock language="JSX" key={jsx}>
            {jsx}
          </CodeBlock>
          <Stack>
            <Heading>Actions</Heading>
            <Flex wrap gap={14}>
              {(['glass', 'solid', 'secondary', 'soft', 'ghost', 'danger'] as const).map(
                (variant) => {
                  const name = variant[0].toUpperCase() + variant.slice(1)
                  return (
                    <Button
                      key={variant}
                      size={size}
                      variant={variant}
                      onClick={() => tryAction(name)}
                    >
                      {name}
                    </Button>
                  )
                },
              )}
            </Flex>
            <Text as="div" size="sm" tone="muted" role="status">
              {action ? action + ' button pressed.' : 'Press a button to try its feedback.'}
            </Text>
          </Stack>
          <Stack>
            <Heading>Status and identity</Heading>
            <Grid min={220}>
              {(['soft', 'outline', 'solid'] as const).map((variant, i) => (
                <Card variant="outline" padding={18} key={variant}>
                  <Stack>
                    <Flex>
                      <Avatar
                        name="Pia James"
                        shape={(['rounded', 'circle', 'square'] as const)[i]}
                        size={size}
                      />
                      <Text weight={690}>{names[variant]}</Text>
                    </Flex>
                    <Flex wrap gap={8}>
                      <Badge tone="success" variant={variant}>
                        Approved
                      </Badge>
                      <Tag tone="warning" variant={variant}>
                        In review
                      </Tag>
                    </Flex>
                    <Progress
                      tone="success"
                      size={size}
                      value={35 + i * 30}
                      aria-label="Print run"
                    />
                    <Alert tone="accent" variant={variant}>
                      A proof is ready.
                    </Alert>
                  </Stack>
                </Card>
              ))}
            </Grid>
          </Stack>
          <Stack>
            <Heading>Selection</Heading>
            <Card variant="outline">
              <Grid min={180} gap={20}>
                <RadioGroup
                  aria-label="Binding"
                  size={size}
                  defaultValue="loose"
                  options={[
                    { label: 'Loose leaf', value: 'loose' },
                    { label: 'Bound', value: 'bound' },
                  ]}
                />
                <Stack gap={8}>
                  <Checkbox label="Add a margin" size={size} defaultChecked />
                  <Switch label="Crop marks" placement="start" variant={material} size={size} />
                </Stack>
                <Flex wrap>
                  <Toggle size={size} variant={material} defaultPressed>
                    Front
                  </Toggle>
                  <Toggle size={size} variant={material}>
                    Back
                  </Toggle>
                </Flex>
              </Grid>
            </Card>
          </Stack>
          <Stack>
            <Heading>Tables</Heading>
            <Grid min={136}>
              <Select
                label="Row style"
                value={table}
                onChange={(event) => setTable(event.target.value as typeof table)}
              >
                {(['lines', 'striped', 'plain'] as const).map((value) => (
                  <option key={value} value={value}>
                    {names[value]}
                  </option>
                ))}
              </Select>
              <Select
                label="Density"
                value={density}
                onChange={(event) => setDensity(event.target.value as typeof density)}
              >
                {(['compact', 'comfortable', 'spacious'] as const).map((value) => (
                  <option key={value} value={value}>
                    {names[value]}
                  </option>
                ))}
              </Select>
            </Grid>
            <Card variant="outline" padding={16}>
              <DataTable
                caption="Editions"
                density={density}
                variant={table}
                rowKey="id"
                rows={team}
                columns={[
                  { key: 'name', header: 'Artist', sortable: true },
                  { key: 'stock', header: 'Paper', sortable: true },
                  { key: 'edition', header: 'Copies', sortable: true, align: 'end' },
                ]}
              />
            </Card>
            <Text size="sm" as="div" style={{ overflowWrap: 'anywhere' }}>
              <code>
                &lt;DataTable variant="{table}" density="{density}" … /&gt;
              </code>
            </Text>
          </Stack>
          <Accordion
            variant="cards"
            items={[
              {
                label: 'When should I change size?',
                value: 'size',
                content:
                  'Use medium for most forms. Large makes frequent touch interactions easier. Small fits supporting actions in dense toolbars. Fields also accept their native numeric size where HTML provides it.',
              },
              {
                label: 'Which properties can I combine?',
                value: 'props',
                content:
                  'Variant sets the surface. Tone communicates meaning. Size affects control dimensions. Shape changes the avatar silhouette. Density sets table spacing. Each component documents the properties it accepts.',
              },
            ]}
          />
        </Stack>
      </Container>
    </Theme>
  )
}
