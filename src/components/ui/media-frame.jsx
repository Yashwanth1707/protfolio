import { useState } from 'react'
import { motion } from 'framer-motion'
import { ImageOff, Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePointerGlow } from '@/lib/usePointerGlow'

/**
 * Glossy beveled image container with shimmer loading skeleton, structured error fallback,
 * pointer-reactive specular glare, and optional click-to-zoom lightbox trigger.
 */
const MediaFrame = ({
  src,
  alt,
  fallbackLabel = 'Preview unavailable',
  className,
  imgClassName,
  imgStyle,
  onInspect,
  inspectLabel = 'Inspect preview',
  children,
}) => {
  const [status, setStatus] = useState('loading') // 'loading' | 'loaded' | 'error'
  const handlePointerMove = usePointerGlow()

  const content = (
    <>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="media-shimmer absolute inset-0 overflow-hidden bg-surface-elevated"
        />
      )}

      {status !== 'error' ? (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          style={imgStyle}
          className={cn(
            'h-full w-full object-cover object-center transition-opacity duration-300',
            status === 'loaded' ? 'opacity-95' : 'opacity-0',
            imgClassName
          )}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-card px-6 text-center">
          <ImageOff className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <span className="font-mono text-xs text-muted-foreground">{fallbackLabel}</span>
        </div>
      )}

      {children}

      {onInspect && status !== 'error' && (
        <span className="gloss-icon-tile pointer-events-none absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-sky-200 opacity-0 transition-opacity duration-200 group-hover/media:opacity-100 group-focus-visible/media:opacity-100">
          <Maximize2 className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
    </>
  )

  if (onInspect) {
    return (
      <button
        type="button"
        onClick={onInspect}
        onPointerMove={handlePointerMove}
        aria-label={inspectLabel}
        className={cn(
          'group/media gloss-frame gloss-glare relative block w-full overflow-hidden rounded-xl border border-white/15 bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
      >
        {content}
      </button>
    )
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        'gloss-frame gloss-glare relative overflow-hidden rounded-xl border border-white/15 bg-card',
        className
      )}
    >
      {content}
    </div>
  )
}

export { MediaFrame }
