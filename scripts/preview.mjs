import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
const result = await build({
  plugins: [
    {
      name: 'latin-demo',
      setup(b) {
        b.onResolve({ filter: /@fontsource-variable\/open-sans\/wght.css/ }, () => ({
          path: 'open.css',
          namespace: 'demo',
        }))
        b.onLoad({ filter: /.*/, namespace: 'demo' }, () => ({
          contents:
            '@font-face{font-family:"Open Sans Variable";font-weight:300 800;font-display:swap;src:url("./node_modules/@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2")}',
          loader: 'css',
          resolveDir: process.cwd(),
        }))
      },
    },
  ],
  stdin: {
    contents: `import {createRoot} from 'react-dom/client'
 import {Playground} from './stories/Playground'
 import './dist/font.css'
 import './dist/styles.css'
 createRoot(document.querySelector('#app')).render(<Playground/>)`,
    resolveDir: process.cwd(),
    loader: 'tsx',
  },
  bundle: true,
  jsx: 'automatic',
  loader: { '.woff2': 'dataurl' },
  write: false,
  minify: true,
  outfile: 'preview.js',
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
})
const asset = (ext) => result.outputFiles.find((f) => f.path.endsWith(ext)).text
const font = await readFile('dist/FONT-LICENSE.txt', 'utf8')
const openLicense = await readFile('node_modules/@fontsource-variable/open-sans/LICENSE', 'utf8')
const licenses = await Promise.all(
  ['react', 'react-dom', 'lucide-react', '@radix-ui/react-dialog'].map(
    async (name) => name + '\n' + (await readFile('node_modules/' + name + '/LICENSE', 'utf8')),
  ),
)
await writeFile(
  'preview.html',
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><title>Facet · Playground</title><style>body{margin:0}${asset('.css')}</style></head>
<body><div id="app"></div><template>${[font, openLicense, ...licenses].join('\n').replaceAll('<', '&lt;')}</template>
<script>${asset('.js').replaceAll('</script', '<\\/script')}</script></body></html>`,
)
