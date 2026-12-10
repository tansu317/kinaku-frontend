import { useEffect, useLayoutEffect, useState } from 'react'
import { KinakuText } from '../brand/KinakuText.tsx'
import { useLoadingStore } from '../../stores/loadingStore.ts'

function seenAlready() {
  try {
    return sessionStorage.getItem('kinaku-intro') === '1'
  } catch {
    return false
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function IntroSplash() {
  const setIntroActive = useLoadingStore((state) => state.setIntroActive)
  const [phase, setPhase] = useState<'show' | 'leave' | 'done'>(() =>
    seenAlready() || prefersReducedMotion() ? 'done' : 'show',
  )

  useLayoutEffect(() => {
    setIntroActive(phase !== 'done')
  }, [phase, setIntroActive])

  useEffect(() => {
    if (phase === 'done') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'show') {
      const leaveTimer = window.setTimeout(() => setPhase('leave'), 2800)
      return () => window.clearTimeout(leaveTimer)
    }
    if (phase === 'leave') {
      const doneTimer = window.setTimeout(() => {
        sessionStorage.setItem('kinaku-intro', '1')
        setPhase('done')
      }, 700)
      return () => window.clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') {
    return null
  }

  return (
    <div className={`intro-overlay ${phase === 'leave' ? 'intro-leave' : ''}`} role="dialog" aria-label="KINAKU">
      <div className="px-6">
        <div className="intro-badge">
          <img src="/brand/kinaku-icon.png" alt="" />
        </div>
        <KinakuText variant="intro" />
        <p className="intro-line">Keperawatan Integratif Neuropati dalam Asuhan Kaki Diabetik</p>
      </div>
    </div>
  )
}
