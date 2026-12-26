import type { StorybookConfig } from '@storybook/react-vite'
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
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
