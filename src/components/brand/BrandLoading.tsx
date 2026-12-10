import { useEffect } from 'react'
import { useLoadingStore } from '../../stores/loadingStore.ts'
import { KinakuText } from './KinakuText.tsx'

export function BrandLoading() {
  const visible = useLoadingStore((state) => state.visible)
  const introActive = useLoadingStore((state) => state.introActive)
  const shown = visible && !introActive

  useEffect(() => {
    if (!shown) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [shown])

  if (!shown) {
    return null
  }

  return (
    <div className="brand-loading" role="status" aria-live="polite" aria-label="Memuat KINAKU">
      <div>
        <div className="loading-badge">
          <img src="/brand/kinaku-icon.png" alt="" />
        </div>
        <KinakuText />
      </div>
    </div>
  )
}
