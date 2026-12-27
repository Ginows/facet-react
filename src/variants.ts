/** Shared sizes align adjacent buttons, text fields and selectors. */
export type ControlSize = 'sm' | 'md' | 'lg'
export type ControlVariant = 'glass' | 'solid'
export type FieldVariant = 'outline' | 'filled' | 'underline'
export type StatusVariant = 'soft' | 'outline' | 'solid'

export interface FieldAppearance {
  size?: ControlSize
  variant?: FieldVariant
}

export function fieldAppearance(
  variant: FieldVariant = 'outline',
  size: ControlSize | number = 'md',
) {
  return {
    'data-variant': variant,
    'data-size': typeof size === 'number' ? 'md' : size,
  }
}
