# Component coverage

Facet 0.3 has **95 documented components**. The count excludes Theme, the toast provider and hook, both close helpers, palettes and TypeScript types.

This is a manual comparison of public React catalogs on December 27, 2026. A match means there is an implemented, documented solution for the primary user task. Each Facet component can match at most one entry per catalog. The last rows keep every unmatched entry in the denominator. The check in `scripts/check-catalog.mjs` verifies the counts, exports and live documentation links against the build.

| Source | Catalog scope | Matched | Coverage |
| --- | --- | ---: | ---: |
| [Material UI](https://mui.com/material-ui/all-components/) | Inputs through Layout | 46 / 49 | 93.9% |
| [Ant Design](https://ant.design/components/overview/) | General through Feedback | 57 / 68 | 83.8% |
| [shadcn/ui](https://ui.shadcn.com/docs/components) | All Components | 56 / 66 | 84.8% |

The target is 80% in each catalog. Material UI utilities, Lab and MUI X, Ant’s Other and third-party products, and the separate shadcn AI Elements directory are outside this comparison. The main catalog includes the deprecated Ant List and newer Listy, and even the specialized entries in shadcn’s All Components list. Catalogs overlap, so adding the three numerators would double count many components.

## What a match covers

This measures task coverage. It makes no claim of API, feature or accessibility parity. Examples of the limits follow.

- **Data** · DataTable sorts and pages in-memory rows. Tree is single-select. Image handles loading and fallback, with no lightbox. Use specialized tools for huge datasets, virtualization or charts.
- **Forms** · Form uses native validation and FormData. FileUpload collects files for the host to send. ColorPicker accepts six-digit sRGB hex. DatePicker selects one local day. TimePicker uses the browser control.
- **Navigation** · Drawer covers a modal side or bottom panel with managed focus, with no drag gesture. NavigationMenu covers links and one dropdown level. Sidebar and BottomNavigation render links. Stepper indicates progress and links to completed steps.
- **Composition** · The default Grid uses auto-fit. Explicit counts and spans use viewport breakpoints. SplitPane handles two panes and can be nested. For dedicated icon sets bring the icon package of your choice.

## Crosswalk

The first two columns identify the Storybook section and export. A dash in a source column means the row is uncounted for that catalog.

| Area | Facet | Material UI | Ant Design | shadcn/ui |
| --- | --- | --- | --- | --- |
| Actions | Button | Button | Button | Button |
| Actions | ButtonGroup | Button Group | — | Button Group |
| Actions | FloatingActionButton | Floating Action Button | FloatButton | — |
| Actions | IconButton | — | — | — |
| Actions | Toggle | Toggle Button | — | Toggle |
| Actions | ToggleGroup | — | — | Toggle Group |
| Data display | Carousel | — | Carousel | Carousel |
| Data display | CodeBlock | — | — | Code Block |
| Data display | DataTable | — | — | Data Table |
| Data display | DescriptionList | — | Descriptions | — |
| Data display | Image | — | Image | — |
| Data display | ImageGrid | Image List | — | — |
| Data display | Indicator | Badge | Badge | — |
| Data display | List | List | List | — |
| Data display | ListItem | — | — | Item |
| Data display | Stat | — | Statistic | — |
| Data display | Tag | Chip | Tag | — |
| Data display | Timeline | — | Timeline | — |
| Data display | Tree | — | Tree | — |
| Feedback | Alert | Alert | Alert | Alert |
| Feedback | Backdrop | Backdrop | — | — |
| Feedback | EmptyState | — | Empty | Empty |
| Feedback | Progress | Progress | Progress | Progress |
| Feedback | Result | — | Result | — |
| Feedback | Skeleton | Skeleton | Skeleton | Skeleton |
| Feedback | Spinner | — | Spin | Spinner |
| Feedback | Toast | Snackbar | Message | Toast |
| Forms | Autocomplete | — | AutoComplete | — |
| Forms | Calendar | — | Calendar | Calendar |
| Forms | Checkbox | Checkbox | Checkbox | Checkbox |
| Forms | ColorPicker | — | ColorPicker | — |
| Forms | Combobox | Autocomplete | — | Combobox |
| Forms | DatePicker | — | DatePicker | Date Picker |
| Forms | Field | — | — | Field |
| Forms | FileUpload | — | Upload | — |
| Forms | Form | — | Form | — |
| Forms | Input | Text Field | Input | Input |
| Forms | InputGroup | — | — | Input Group |
| Forms | Label | — | — | Label |
| Forms | ListSelect | — | — | Select |
| Forms | MultiSelect | — | — | — |
| Forms | NumberInput | Number Field | InputNumber | — |
| Forms | PasswordInput | — | — | — |
| Forms | PinInput | — | — | Input OTP |
| Forms | RadioGroup | Radio Group | Radio | Radio Group |
| Forms | RangeSlider | — | — | — |
| Forms | Rating | Rating | Rate | — |
| Forms | SegmentedControl | — | Segmented | — |
| Forms | Select | Select | Select | Native Select |
| Forms | Slider | Slider | Slider | Slider |
| Forms | Switch | Switch | Switch | Switch |
| Forms | Textarea | — | — | Textarea |
| Forms | TimePicker | — | TimePicker | — |
| Forms | TransferList | Transfer List | Transfer | — |
| Layout | AppBar | App Bar | — | — |
| Layout | AppShell | — | Layout | — |
| Layout | AspectRatio | — | — | Aspect Ratio |
| Layout | Box | Box | — | — |
| Layout | Container | Container | — | — |
| Layout | Flex | — | Flex | — |
| Layout | Grid | Grid | Grid | — |
| Layout | GridItem | — | — | — |
| Layout | ScrollArea | — | — | Scroll Area |
| Layout | Separator | Divider | Divider | Separator |
| Layout | SplitPane | — | Splitter | Resizable |
| Layout | Stack | Stack | Space | — |
| Layout | Surface | Paper | — | — |
| Navigation | BottomNavigation | Bottom Navigation | — | — |
| Navigation | Breadcrumbs | Breadcrumbs | Breadcrumb | Breadcrumb |
| Navigation | Menubar | Menubar | — | Menubar |
| Navigation | NavigationMenu | — | Menu | Navigation Menu |
| Navigation | Pagination | Pagination | Pagination | Pagination |
| Navigation | Sidebar | — | — | Sidebar |
| Navigation | Stepper | Stepper | Steps | — |
| Navigation | Tabs | Tabs | Tabs | Tabs |
| Overlays | AlertDialog | — | — | Alert Dialog |
| Overlays | Command | — | — | Command |
| Overlays | ContextMenu | — | — | Context Menu |
| Overlays | Dialog | Dialog | Modal | Dialog |
| Overlays | Drawer | Drawer | Drawer | Drawer |
| Overlays | DropdownMenu | Menu | Dropdown | Dropdown Menu |
| Overlays | HoverCard | — | — | Hover Card |
| Overlays | Popconfirm | — | Popconfirm | — |
| Overlays | Popover | — | Popover | Popover |
| Overlays | Tooltip | Tooltip | Tooltip | Tooltip |
| Surfaces | Accordion | Accordion | Collapse | Accordion |
| Surfaces | Avatar | Avatar | Avatar | Avatar |
| Surfaces | Badge | — | — | Badge |
| Surfaces | Card | Card | Card | Card |
| Surfaces | Collapsible | — | — | Collapsible |
| Surfaces | Table | Table | Table | Table |
| Typography | Heading | — | — | — |
| Typography | Kbd | — | — | Kbd |
| Typography | Link | Link | — | — |
| Typography | Text | Typography | Typography | Typography |
| Gap | — | Icons | — | — |
| Gap | — | Material Icons | — | — |
| Gap | — | Speed Dial | — | — |
| Gap | — | — | Icon | — |
| Gap | — | — | Masonry | — |
| Gap | — | — | Anchor | — |
| Gap | — | — | Cascader | — |
| Gap | — | — | Mentions | — |
| Gap | — | — | TreeSelect | — |
| Gap | — | — | Listy | — |
| Gap | — | — | QRCode | — |
| Gap | — | — | Tour | — |
| Gap | — | — | Notification | — |
| Gap | — | — | Watermark | — |
| Gap | — | — | — | Attachment |
| Gap | — | — | — | Bubble |
| Gap | — | — | — | Chart |
| Gap | — | — | — | Direction |
| Gap | — | — | — | Marker |
| Gap | — | — | — | Message |
| Gap | — | — | — | Message Scroller |
| Gap | — | — | — | Questionnaire |
| Gap | — | — | — | Sheet |
| Gap | — | — | — | Trace |
