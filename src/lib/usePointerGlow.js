import { useCallback } from 'react'

/**
 * Lightweight pointer-move handler updating CSS custom properties (--mx, --my)
 * for smooth GPU-composited glossy specular glare reflections on glass elements.
 */
export function usePointerGlow() {
  return useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }, [])
}
