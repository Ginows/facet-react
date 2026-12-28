import { palettes } from '../src'

// A cropped, two-ink coastal print. The contour lines run underneath the
// palette control so the first example also demonstrates the optical edge.
export function coast(
  name: keyof typeof palettes,
  { sun = true, birds = true, contours = true, height = 70 } = {},
) {
  const { accent, tintStart, tintEnd, wash, bg } = palettes[name].light
  const lines = Array.from(
    { length: 16 },
    (_, i) =>
      `<path d="M-20 ${121 + i * 5} C136 ${21 + i * 9},214 ${242 - i * 2},432 ${86 + i * 8}"/>`,
  ).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="246" viewBox="0 0 420 246">
    <rect width="420" height="246" fill="${bg}"/>
    <circle cx="301" cy="${155 - height}" r="67" fill="${tintEnd}" opacity="${sun ? 1 : 0}"/>
    <path d="M0 22C160-34 154 92 294 63Q364 49 420 19V0H0Z" fill="${wash}"/>
    <path d="M-2 74C127 24 179 179 420 75V246H0Z" fill="${tintStart}" opacity=".28"/>
    <g fill="none" stroke="${accent}" stroke-width="1.25" opacity=".58">${contours ? lines : ''}</g>
    <path d="M0 124C78 156 85 228 253 176Q341 146 420 189V248H0Z" fill="${tintStart}"/>
    <path d="M0 151Q90 245 236 199T420 219V249H0Z" fill="${accent}"/>
    <g opacity="${birds ? 1 : 0}" stroke="${accent}" stroke-width="2.4" fill="none"><path d="M102 57q11-5 19 2q6-10 18-11"/><path d="M145 36q7-3 13 2q4-7 12-6"/></g>
  </svg>`
}
export function printUrl(image: string) {
  return `data:image/svg+xml,${encodeURIComponent(image)}`
}
