import type { Brand } from '../src'

// Original linework for the material demo. A CSS background lets the same
// artwork run behind the control and through the glass in every engine.
export function waves(brand: Brand, mode: 'light' | 'dark') {
  const palette = brand[mode]!
  const lines = Array.from(
    { length: 10 },
    (_, i) =>
      `<path d="M-12 ${10 + i * 5} C130 ${271 + i * 5} 223 ${-94 + i * 4} 394 ${46 + i * 3} S552 ${194 - i * 7} 694 ${91 - i * 5}"/>`,
  ).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="158" preserveAspectRatio="none" viewBox="0 0 640 158">
  <g fill="none" opacity="${mode === 'light' ? 0.54 : 0.33}">
    <path d="M-65 118 Q160 -14 223 97 T512 40 Q620 -49 739 8" stroke="${palette.tintEnd}" stroke-width="64"/>
    <path d="M-25 127 C102 -13 137 -30 199 92 S452 217 529 84 S592 -2 709 28" stroke="${palette.tintStart}" stroke-width="55"/>
    <g stroke="${palette.accent}" stroke-width="1.25">${lines}</g>
  </g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

export const rulings =
  'repeating-linear-gradient(52deg, transparent 0 10px, color-mix(in oklab,var(--facet-accent) 32%, transparent) 10px 12px)'
