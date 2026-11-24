import { useEffect, useLayoutEffect, useState } from 'react'
import { SriSakinahText } from '../brand/SriSakinahText.tsx'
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
      const leaveTimer = window.setTimeout(() => setPhase('leave'), 2400)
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
    <div className={`intro-overlay ${phase === 'leave' ? 'intro-leave' : ''}`} role="dialog" aria-label="Sri Sakinah">
      <div>
        <p className="intro-kicker">Kinaku</p>
        <SriSakinahText variant="intro" />
        <p className="intro-line">Otot Kuat, Kaki Sehat</p>
      </div>
    </div>
  )
}
