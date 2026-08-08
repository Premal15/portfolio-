import { useEffect, useState } from 'react'

export type PerfTier = 'high' | 'medium' | 'low' | 'off'

/**
 * Cheap, synchronous heuristic — no benchmarking, just device signals.
 * - 'off'    : no WebGL, or the user asked for reduced motion.
 * - 'low'    : coarse pointer (touch) devices, or low core/memory count.
 * - 'medium' : everything else that isn't clearly high-end.
 * - 'high'   : desktop, fine pointer, decent cores/memory.
 */
export function usePerformanceTier(): PerfTier {
  const [tier, setTier] = useState<PerfTier>('medium')

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setTier('off')
      return
    }

    let hasWebGL = false
    try {
      const canvas = document.createElement('canvas')
      hasWebGL = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
    } catch {
      hasWebGL = false
    }
    if (!hasWebGL) {
      setTier('off')
      return
    }

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const cores = navigator.hardwareConcurrency || 4
    // deviceMemory isn't in the TS lib types or all browsers — read defensively.
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4
    const smallViewport = window.innerWidth < 640

    if (coarsePointer && (smallViewport || cores <= 4)) {
      setTier('low')
    } else if (cores >= 8 && memory >= 8 && !coarsePointer) {
      setTier('high')
    } else {
      setTier('medium')
    }
  }, [])

  return tier
}
