import remarkGfm from 'remark-gfm'
import type { StorybookConfig } from '@storybook/react-vite'
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Start here',
        [
          'Overview',
          'Installation',
          'Choosing variants',
          'Brand colors and fonts',
          'Layout and composition',
          'Glass and refraction',
          'Motion and accessibility',
        ],
        'Explore',
        ['Component catalog', 'Variants', 'Theme', 'Glass and color'],
        'Examples',
        ['Playground', 'Postcard', 'Pressroom', 'Reactions'],
        'Actions',
        'Forms',
        'Layout',
        'Data display',
        'Typography',
        'Navigation',
        'Surfaces',
        'Feedback',
        'Overlays',
      ],
    },
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) =>
        !prop.parent?.fileName.includes('node_modules/@types/react') ||
        [
          'disabled',
          'defaultValue',
          'defaultChecked',
          'checked',
          'value',
          'required',
          'type',
          'name',
          'placeholder',
          'max',
          'min',
          'children',
          'aria-label',
        ].includes(prop.name),
    },
  },
  core: { disableTelemetry: true },
}
export default config
