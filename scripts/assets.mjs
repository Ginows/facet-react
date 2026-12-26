import { copyFile } from 'node:fs/promises'
const font = 'node_modules/@fontsource-variable/plus-jakarta-sans/'
for (const file of ['font.css', 'styles.css']) await copyFile('src/' + file, 'dist/' + file)
await copyFile(font + 'files/plus-jakarta-sans-latin-wght-normal.woff2', 'dist/jakarta.woff2')
await copyFile(font + 'LICENSE', 'dist/FONT-LICENSE.txt')
