import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Facet · React',
    brandUrl: '?path=/story/start-here-playground--showcase',
    brandTarget: '_self',
    colorPrimary: '#005d62',
    colorSecondary: '#005d62',
    barSelectedColor: '#005d62',
    appBg: '#eff7f8',
    appContentBg: '#f9fdfe',
    appBorderColor: '#cfdee2',
    appBorderRadius: 10,
    textColor: '#10252a',
    inputBorderRadius: 8,
  }),
})
