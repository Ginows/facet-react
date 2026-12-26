import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Facet · React',
    brandUrl: '?path=/story/start-here-playground--showcase',
    brandTarget: '_self',
    colorPrimary: '#5047bb',
    colorSecondary: '#5047bb',
    barSelectedColor: '#5047bb',
    appBg: '#f6f7ff',
    appContentBg: '#fafbff',
    appBorderColor: '#dce0ef',
    appBorderRadius: 10,
    textColor: '#181c3b',
    inputBorderRadius: 8,
  }),
})
