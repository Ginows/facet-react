'use client'
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ForwardedRef, RefObject } from 'react'

export interface Controlled<T> {
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
}
/** Undefined means uncontrolled. Use null or an empty string to clear a controlled value. */
export function useValue<T>(
  value: T | undefined,
  initial: T,
  onValueChange?: (value: T) => void,
): [T, (next: T) => void] {
  const [local, set] = useState(initial)
  const current = value === undefined ? local : value
  return [
    current,
    (next) => {
      if (Object.is(current, next)) return
      if (value === undefined) set(next)
      onValueChange?.(next)
    },
  ]
}

/** Wait until a native reset has actually been accepted, including by React handlers. */
function useReset(ref: RefObject<HTMLElement | null>, reset: () => void, formId?: string) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const form = formId
      ? el.ownerDocument.getElementById(formId)
      : 'form' in el
        ? (el as HTMLInputElement).form
        : el.closest('form')
    if (!form) return
    const handle = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented) reset()
      })
    form.addEventListener('reset', handle)
    return () => form.removeEventListener('reset', handle)
  }, [ref, reset, formId])
}

/** Reset the primitive's private search/formatting state with its uncontrolled value. */
export function useResetKey<T extends HTMLElement>(
  forwarded: ForwardedRef<T> | null,
  controlled: boolean,
  formId?: string,
) {
  const [key, bump] = useState(0)
  const ref = useRef<T>(null)
  useImperativeHandle(forwarded, () => ref.current!, [key])
  useReset(
    ref,
    () => {
      if (!controlled) bump((n) => n + 1)
    },
    formId,
  )
  return { ref, key }
}

export function useFormValue<T>(
  value: T | undefined,
  initial: T,
  change?: (value: T) => void,
  onReset?: () => void,
) {
  const [local, set] = useState(initial)
  const ref = useRef<HTMLInputElement>(null)
  const current = value === undefined ? local : value
  useReset(ref, () => {
    if (value === undefined) set(initial)
    onReset?.()
  })
  return {
    ref,
    current,
    update: (next: T) => {
      if (Object.is(next, current)) return
      if (value === undefined) set(next)
      change?.(next)
    },
  }
}
