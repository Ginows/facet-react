import { build } from 'esbuild'
import { copyFile } from 'node:fs/promises'
const font = 'node_modules/@fontsource-variable/plus-jakarta-sans/'
await copyFile('src/font.css', 'dist/font.css')
await build({ entryPoints: ['src/styles.css'], bundle: true, outfile: 'dist/styles.css' })
await copyFile(font + 'files/plus-jakarta-sans-latin-wght-normal.woff2', 'dist/jakarta.woff2')
await copyFile(font + 'LICENSE', 'dist/FONT-LICENSE.txt')
