/** Original SVG print plates. The same paths drive the thumbnails and exports. */
export const inks = [
  {
    name: 'Ultramarine',
    paper: '#ffe9bd',
    ink: '#092c83',
    mid: '#1a84da',
    accent: '#fa482a',
    light: '#fff6de',
  },
  {
    name: 'Poppy',
    paper: '#ffc5b4',
    ink: '#22241f',
    mid: '#f14418',
    accent: '#ffcf17',
    light: '#fff3df',
  },
  {
    name: 'Juniper',
    paper: '#ddeba0',
    ink: '#064532',
    mid: '#00ac82',
    accent: '#eaff4d',
    light: '#fffbe5',
  },
  {
    name: 'Indigo',
    paper: '#1b2792',
    ink: '#ffc5ef',
    mid: '#9981ff',
    accent: '#fc5328',
    light: '#fff3cf',
  },
  {
    name: 'Cherry',
    paper: '#ffceda',
    ink: '#3f1022',
    mid: '#ed1b35',
    accent: '#166947',
    light: '#fff4dc',
  },
  {
    name: 'Turquoise',
    paper: '#95e0d1',
    ink: '#032f3e',
    mid: '#008b89',
    accent: '#ff6239',
    light: '#fff2bd',
  },
]
type Ink = (typeof inks)[number]
const repeat = (count: number, element: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => element(i)).join('')
const path = (fill: string, d: string) => `<path fill="${fill}" d="${d}"/>`
const circle = (fill: string, x: number, y: number, r: number) =>
  `<circle fill="${fill}" cx="${x}" cy="${y}" r="${r}"/>`
const gull = (x: number, y: number, scale: number) =>
  `<path transform="translate(${x} ${y}) scale(${scale}) rotate(-8)" d="M-25 -9Q-8 -10 0 0Q12 -14 30 -9Q11 -7 0 6Q-10 -5 -25 -9"/>`

export const plates = [
  {
    name: 'Last ferry',
    group: 'Coast',
    alt: 'Two white sails cut through rolling waves below the setting sun.',
    draw: ({ ink, mid, accent, light }: Ink) => `
 ${circle(accent, 435, 188, 128)}
 <g fill="${ink}">${gull(120, 116, 0.83)}${gull(189, 81, 0.63)}${gull(240, 130, 0.4)}</g>
 ${path(ink, 'M0 175Q84 172 136 209T310 251H0ZM720 170Q636 196 621 208T501 251H720Z')}
 <path fill="${mid}" d="M0 239H720V520H0z"/>
 ${repeat(13, (i) => path(light, `M${275 + ((i * 29) % 82)} ${245 + i * 7}q${98 + ((i * 37) % 85)} -5 ${171 + ((i * 51) % 105)} 0q-88 4 -169 2Z`))}
 ${path(ink, 'M0 245H270Q173 247 136 283L55 320H0Z')}
 ${path(light, 'M201 127L201 309L101 309Q155 245 201 127M209 168L211 309H266Q221 254 209 168M574 218V286H531L574 218M580 228V287H611Z')}
 ${path(ink, 'M85 314H282L258 332H114ZM522 291H620L604 302H534Z')}
 ${repeat(11, (i) => `<path d="M-40 ${323 + i * 18} Q92 ${318 + i * 13} 218 ${337 + i * 22} T535 ${326 + i * 11} T820 ${332 + i * 17} V530H-40Z" fill="${i % 2 === 0 ? ink : mid}" stroke="${light}" stroke-width="${i % 3 === 0 ? 6 : 3}"/>`)}
 `,
  },
  {
    name: 'In bloom',
    group: 'Botanical',
    alt: 'An oversized poppy with a dark stem, red petals and a yellow center.',
    draw: ({ ink, light, mid, accent }: Ink) => `
 <path d="M255 540C290 396 450 355 381 138M340 400Q293 249 140 269" fill="none" stroke="${ink}" stroke-width="20"/>
 ${path(ink, 'M321 418C255 355 230 220 79 211Q145 380 321 418M315 482C431 476 613 442 636 270Q524 299 458 326T315 482')}
 ${path(light, 'M632 276Q559 333 506 373T346 464Q444 438 518 374Z')}
 <g transform="translate(390 172) rotate(-17)">
 ${repeat(12, (i) => `<path transform="rotate(${i * 30}) scale(${0.9 + ((i * 3) % 8) * 0.026} 1)" d="M0 30C-71 7 -114 -179 -31 -197C61 -216 72 -94 0 30Z" fill="${mid}"/>`)}
 ${circle(ink, 0, 0, 79)}
 ${repeat(48, (i) => `<path d="M0 -43l${i % 2 ? -1 : 2} -${40 + ((i * 23) % 40)}" stroke="${ink}" stroke-width="5" transform="rotate(${i * 7.5})"/>`)}
 ${circle(accent, 0, 0, 52)}
 ${repeat(45, (i) => circle(ink, Math.round(6 * Math.sqrt(i) * Math.cos(2.4 * i)), Math.round(6 * Math.sqrt(i) * Math.sin(2.4 * i)), 2.9))}
 </g>
 ${repeat(3, (i) => circle(ink, 83 + i * 20, 94, 5))}
 `,
  },
  {
    name: 'Switchback',
    group: 'Abstract',
    alt: 'Nested green stripes curl into a pair of angular loops.',
    draw: ({ ink, light, mid, accent }: Ink) => `
 ${circle(mid, 589, 395, 247)}
 ${circle(accent, 511, 182, 156)}
 <g transform="translate(360 240) rotate(-25)" fill="none" stroke-width="10">
 ${repeat(19, (i) => `<rect x="${-270 - i * 12}" y="${-56 - i * 17}" width="${335 + i * 24}" height="${596 + i * 18}" rx="${56 + i * 16}" stroke="${ink}"/>`)}
 </g>
 <g transform="translate(343 228) rotate(155)" fill="none" stroke-width="10">
 ${repeat(11, (i) => `<rect x="${-208 - i * 12}" y="${-46 - i * 17}" width="${227 + i * 24}" height="650" rx="${43 + i * 13}" stroke="${light}"/>`)}
 </g>`,
  },
  {
    name: 'After hours',
    group: 'Abstract',
    alt: 'A pink wire loop twists across an indigo sheet with a small orange disc.',
    draw: ({ ink, accent, light }: Ink) => `
 ${circle(accent, 525, 136, 102)}
 <g transform="translate(338 243) rotate(-25)" stroke="${ink}" fill="none" stroke-width="3">
 ${repeat(54, (i) => {
   const a = (i / 53) * Math.PI
   return `<ellipse rx="${(172 + 40 * Math.sin(a)).toFixed(1)}" ry="${(130 - 85 * Math.sin(a)).toFixed(1)}" transform="translate(${(134 * Math.cos(a)).toFixed(1)} ${(34 * Math.sin(2 * a)).toFixed(1)}) rotate(${i * 4.5 - 36})"/>`
 })}
 </g>
 <g fill="${light}"><path d="M138 72l5 22 22 5-22 5-5 22-5-22-22-5 22-5zm441 273 8 38 38 8-38 8-8 38-8-38-38-8 38-8z"/></g>`,
  },
  {
    name: 'Double cherry',
    group: 'Botanical',
    alt: 'A pair of bright cherries above a cream checkerboard tablecloth.',
    draw: ({ ink, mid, light, accent }: Ink) => `
 <g fill="${light}" transform="translate(-8 352) skewX(-16)">
 ${repeat(24, (i) => `<rect x="${(i % 8) * 122 + (Math.floor(i / 8) % 2) * 61}" y="${Math.floor(i / 8) * 52}" width="61" height="52"/>`)}
 </g>
 <ellipse cx="288" cy="382" rx="193" ry="28" fill="${ink}"/><ellipse cx="477" cy="397" rx="146" ry="30" fill="${ink}"/>
 ${circle(mid, 229, 290, 109)}${circle(mid, 472, 305, 112)}
 <path d="M218 222Q365 172 387 43Q426 100 471 248" fill="none" stroke="${ink}" stroke-width="14" stroke-linecap="round"/>
 ${path(accent, 'M393 51Q297 -14 156 78Q280 159 393 51M400 49Q545 11 635 170Q517 193 400 49')}
 ${path(light, 'M183 230Q140 252 153 312Q158 267 190 248Q210 217 183 230M428 247Q383 266 396 325Q404 283 436 264Q456 235 428 247')}
 `,
  },
  {
    name: 'Outer reef',
    group: 'Coast',
    alt: 'A steep headland above a turquoise beach, with birds crossing the sun.',
    draw: ({ ink, mid, light, accent }: Ink) => `
 ${circle(light, 466, 141, 103)}
 <g fill="${ink}">${gull(410, 129, 0.8)}${gull(479, 98, 0.45)}${gull(515, 150, 0.64)}</g>
 ${path(mid, 'M0 262H720V480H0ZM230 262Q296 224 313 190L341 191Q395 261 514 262ZM500 262Q567 221 592 211T720 194V282Z')}
 ${path(light, 'M720 266Q173 277 586 309Q724 319 673 331Q590 352 364 363T720 443V500H0V344Q179 320 557 326Q644 325 492 313T720 266')}
 ${path(accent, 'M720 287Q563 288 678 307L720 314ZM720 340Q671 360 425 371T720 435ZM228 381L440 490H720Q329 434 228 381')}
 ${path(ink, 'M0 -6L163 -6L193 68L225 74L245 124L275 235L354 261L322 282L155 293L278 328L125 374L159 407L321 435L348 480H0Z')}
 ${path(mid, 'M26 0H107L142 182L85 114L152 222L70 174L143 269L13 222L82 246L0 189ZM177 115L220 235L206 230ZM42 328L149 316L101 348Z')}
 ${circle(ink, 435, 331, 7)}${circle(ink, 449, 329, 5)}
 `,
  },
]

/** No user-provided strings enter SVG markup. Crop is a 100–160 percent scale. */
export function printSource(plate: number, palette: number, crop = 100, mirror = false) {
  const colors = inks[palette]
  const scale = crop / 100
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="960" viewBox="0 0 720 480">
 <defs>
 <filter id="grain" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="2" stitchTiles="stitch"/>
 <feColorMatrix type="saturate" values="0"/>
 </filter>
 </defs>
 <rect width="720" height="480" fill="${colors.paper}"/>
 <g transform="translate(360 240) scale(${mirror ? -scale : scale} ${scale}) translate(-360 -240)">${plates[plate].draw(colors)}</g>
 <rect width="720" height="480" opacity=".23" filter="url(#grain)" style="mix-blend-mode:overlay"/>
 </svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
export const prints = plates.map(({ alt }, i) => ({ alt, src: printSource(i, i) }))
