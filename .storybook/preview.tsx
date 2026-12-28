import type { Preview } from '@storybook/react-vite'
import { Theme } from '../src'
import '../src/styles.css'
import '@fontsource-variable/plus-jakarta-sans'
import './preview.css'
const preview: Preview = {
  globalTypes: {
    mode: { toolbar: { icon: 'contrast', items: ['light', 'dark', 'system'], dynamicTitle: true } },
  },
  initialGlobals: { mode: 'light' },
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { source: { type: 'dynamic' } },
  },
  decorators: [
    (Story, ctx) =>
      ctx.parameters.standalone ? (
        <Story />
      ) : (
        <Theme
          mode={ctx.globals.mode}
          className={
            'sample ' +
            ((ctx.viewMode === 'docs' ? 'inline' : '') + (ctx.parameters.wide ? ' wide' : ''))
          }
        >
          <div>
            <Story />
          </div>
        </Theme>
      ),
  ],
}
export default preview
