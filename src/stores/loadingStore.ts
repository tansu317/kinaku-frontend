import { create } from 'zustand'

const MIN_VISIBLE_MS = 1100

type LoadingState = {
  visible: boolean
  introActive: boolean
  begin: () => void
  end: () => void
  setIntroActive: (active: boolean) => void
}

let depth = 0
let shownAt = 0
let hideTimer: number | undefined

function clearHideTimer() {
  if (hideTimer !== undefined) {
    window.clearTimeout(hideTimer)
    hideTimer = undefined
  }
}

export const useLoadingStore = create<LoadingState>((set) => ({
  visible: false,
  introActive: false,
  setIntroActive: (introActive) => set({ introActive }),
  begin: () => {
    depth += 1
    clearHideTimer()
    if (depth === 1) {
      shownAt = Date.now()
    }
    set({ visible: true })
  },
  end: () => {
    depth = Math.max(0, depth - 1)
    if (depth > 0) {
      return
    }
    const wait = Math.max(0, MIN_VISIBLE_MS - (Date.now() - shownAt))
    clearHideTimer()
    hideTimer = window.setTimeout(() => {
      hideTimer = undefined
      if (depth === 0) {
        set({ visible: false })
      }
    }, wait)
  },
}))
