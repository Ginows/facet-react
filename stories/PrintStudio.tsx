import { useMemo, useState } from 'react'
import { Check, Download, Plus, Printer, Shuffle } from 'lucide-react'
import {
  Badge,
  Button,
  Dialog,
  Drawer,
  Flex,
  Form,
  Grid,
  Image,
  Input,
  NumberInput,
  Select,
  Slider,
  Stack,
  Switch,
  Text,
  useToast,
} from '../src'
import { inks, plates, printSource } from './prints'
import type { ReactElement } from 'react'

export interface Print {
  id: number
  title: string
  plate: number
  palette: number
  crop: number
  mirror: boolean
}

export function preview(print: Print) {
  return printSource(print.plate, print.palette, print.crop, print.mirror)
}

function Editor({ onSave }: { onSave: (print: Omit<Print, 'id'>) => void }) {
  const [title, rename] = useState('')
  const [plate, draw] = useState(0)
  const [palette, paint] = useState(5)
  const [crop, zoom] = useState(106)
  const [mirror, flip] = useState(false)
  const src = useMemo(
    () => printSource(plate, palette, crop, mirror),
    [plate, palette, crop, mirror],
  )
  function shuffle() {
    draw((plate + 1 + Math.floor(Math.random() * (plates.length - 1))) % plates.length)
    paint((palette + 1 + Math.floor(Math.random() * (inks.length - 1))) % inks.length)
  }
  return (
    <Form onValues={() => onSave({ title: title.trim(), plate, palette, crop, mirror })}>
      <Grid min={250} gap={24} align="start">
        <Stack gap={14}>
          <Image src={src} alt={plates[plate].alt} ratio={1.5} />
          <Flex justify="space-between" wrap>
            <Button variant="secondary" size="sm" onClick={shuffle}>
              <Shuffle size={15} />
              Remix
            </Button>
            <Switch
              label="Mirror"
              size="sm"
              checked={mirror}
              onChange={(event) => flip(event.target.checked)}
            />
          </Flex>
        </Stack>
        <Stack gap={14}>
          <Input
            name="title"
            label="Print title"
            required
            maxLength={54}
            value={title}
            onChange={(e) => rename(e.target.value)}
            placeholder="Name this print"
          />
          <Grid min={122} gap={12}>
            <Select label="Design" value={plate} onChange={(e) => draw(Number(e.target.value))}>
              {plates.map(({ name }, i) => (
                <option value={i} key={name}>
                  {name}
                </option>
              ))}
            </Select>
            <Select label="Ink set" value={palette} onChange={(e) => paint(Number(e.target.value))}>
              {inks.map(({ name }, i) => (
                <option value={i} key={name}>
                  {name}
                </option>
              ))}
            </Select>
          </Grid>
          <Stack gap={3}>
            <Flex justify="space-between">
              <Text size="sm" weight={650}>
                Zoom
              </Text>
              <Text size="sm" tone="muted">
                {crop}%
              </Text>
            </Flex>
            <Slider
              aria-label="Zoom"
              min={100}
              max={160}
              value={crop}
              onValueChange={zoom}
              aria-valuetext={crop + '%'}
            />
          </Stack>
          <Button type="submit" disabled={!title.trim()}>
            <Check size={17} />
            Add to library
          </Button>
        </Stack>
      </Grid>
    </Form>
  )
}

export function NewPrint({ create }: { create: (print: Omit<Print, 'id'>) => void }) {
  const [open, toggle] = useState(false)
  return (
    <Dialog
      size="lg"
      className="press-editor"
      title="New print"
      open={open}
      onOpenChange={toggle}
      trigger={
        <Button>
          <Plus size={18} />
          New print
        </Button>
      }
    >
      <Editor
        onSave={(print) => {
          create(print)
          toggle(false)
        }}
      />
    </Dialog>
  )
}

export function DownloadPrint({ print, compact = false }: { print: Print; compact?: boolean }) {
  return (
    <Button
      variant="secondary"
      size={compact ? 'sm' : 'md'}
      aria-label={'Download ' + print.title + ' as SVG'}
      onClick={() => {
        const anchor = document.createElement('a')
        anchor.href = preview(print)
        anchor.download = print.title + '.svg'
        anchor.click()
      }}
    >
      <Download size={16} />
      SVG
    </Button>
  )
}

export function PrintDetails({
  print,
  trigger,
  add,
}: {
  print: Print
  trigger: ReactElement
  add: (copies: number) => void
}) {
  const [open, toggle] = useState(false)
  const notify = useToast()
  return (
    <Drawer open={open} onOpenChange={toggle} title={print.title} trigger={trigger}>
      <Stack gap={22}>
        <Image src={preview(print)} alt={plates[print.plate].alt} ratio={1.5} />
        <Flex wrap gap={8}>
          <Badge tone="accent">{plates[print.plate].group}</Badge>
          <Text size="sm" tone="muted">
            {inks[print.palette].name} · 1440 × 960 · SVG
          </Text>
        </Flex>
        <Form
          onValues={(data) => {
            const copies = Number(data.get('copies'))
            add(copies)
            toggle(false)
            notify(copies + ' × ' + print.title + ' added to the print queue')
          }}
        >
          <NumberInput
            name="copies"
            label="Copies"
            defaultValue={1}
            min={1}
            max={99}
            step={1}
            required
          />
          <Flex wrap>
            <Button type="submit" style={{ flex: 1 }}>
              <Printer size={16} />
              Add to queue
            </Button>
            <DownloadPrint print={print} />
          </Flex>
        </Form>
        <Text as="p" tone="muted" size="sm">
          The queue stays in this tab. Download the SVG to keep a copy.
        </Text>
      </Stack>
    </Drawer>
  )
}
