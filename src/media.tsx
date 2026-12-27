'use client'
import { forwardRef, useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx, Glyph } from './internal.js'
import { Button } from './surfaces.js'
export interface ImageProps extends Props<'img'> {
  alt: string
  src: string
  fallback?: ReactNode
  ratio?: number
}
export const Image = /* @__PURE__ */ forwardRef<HTMLImageElement, ImageProps>(function Image(
  { src, alt, ratio, fallback, style, onError, className, ...rest },
  ref,
) {
  const [failed, setFailed] = useState<string>()
  const sizing = { aspectRatio: ratio, ...style }
  if (src === failed)
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
        className={cx('fc-image fc-image-failed', className)}
        style={sizing}
      >
        {fallback ?? <Glyph path="M3 5h18v14H3zM4 16l5-6 4 5 3-3 5 5" />}
      </span>
    )
  return (
    <img
      {...rest}
      ref={ref}
      alt={alt}
      src={src}
      className={cx('fc-image', className)}
      style={sizing}
      onLoad={(e) => {
        setFailed(undefined)
        rest.onLoad?.(e)
      }}
      onError={(e) => {
        setFailed(src)
        onError?.(e)
      }}
    />
  )
})

export interface CodeBlockProps extends Omit<Props<'div'>, 'children'> {
  children: string
  language?: string
  copyable?: boolean
  copyLabel?: string
  copiedLabel?: string
}
export function CodeBlock({
  language,
  children,
  copyable = true,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  className,
  ...rest
}: CodeBlockProps) {
  const code = useRef<HTMLElement>(null)
  const [state, update] = useState<'ready' | 'copied' | 'select'>('ready')
  useEffect(() => {
    if (state === 'ready') return
    const pause = setTimeout(() => update('ready'), 2400)
    return () => clearTimeout(pause)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      update('copied')
    } catch {
      if (code.current) window.getSelection()?.selectAllChildren(code.current)
      update('select')
    }
  }
  return (
    <div {...rest} className={cx('fc-code fc-type', className)}>
      {(language || copyable) && (
        <div className="fc-code-head">
          <span className="fc-note">{language}</span>
          {copyable && (
            <Button size="sm" variant="ghost" onClick={copy}>
              <Glyph path={state === 'copied' ? 'M4 12l5 5L20 6' : 'M9 9h11v11H9zM15 5V3H4v12h2'} />
              <span aria-live="polite">
                {state === 'copied'
                  ? copiedLabel
                  : state === 'select'
                    ? 'Select and copy'
                    : copyLabel}
              </span>
            </Button>
          )}
        </div>
      )}
      <pre
        tabIndex={0}
        role="region"
        aria-label={language ? language + ' code' : 'Code'}
        className="fc-focus"
      >
        <code ref={code}>{children}</code>
      </pre>
    </div>
  )
}
