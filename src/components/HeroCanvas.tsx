import { lazy, Suspense } from 'react'
import { usePerformanceTier } from '../hooks/usePerformanceTier'
import HeroFallback from './HeroFallback'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function HeroCanvas() {
  const tier = usePerformanceTier()

  if (tier === 'off') {
    return <HeroFallback />
  }

  return (
    <Suspense fallback={<HeroFallback />}>
      <HeroScene tier={tier} />
    </Suspense>
  )
}
