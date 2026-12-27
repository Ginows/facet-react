import pkg from './package.json' with { type: 'json' }
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
export default defineConfig({
  // Discover these before Vite starts running stories. A mid-suite reload
  // otherwise invalidates every browser context already collecting tests.
  optimizeDeps: {
    include: [
      ...Object.keys(pkg.dependencies).filter((name) => name !== '@base-ui/react'),
      '@base-ui/react/combobox',
      '@base-ui/react/number-field',
      '@base-ui/react/otp-field',
      '@base-ui/react/autocomplete',
    ],
  },
  plugins: [storybookTest({ configDir: '.storybook' })],
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
  },
})
