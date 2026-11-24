import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useLoadingStore } from '../../stores/loadingStore.ts'

export function RouteLoading() {
  const { pathname } = useLocation()
  const seenPath = useRef<string | null>(null)
  const begin = useLoadingStore((state) => state.begin)
  const end = useLoadingStore((state) => state.end)

  useLayoutEffect(() => {
    if (seenPath.current === null || seenPath.current === pathname) {
      seenPath.current = pathname
      return
    }

    seenPath.current = pathname
    begin()
    let settled = false
    const settle = () => {
      if (settled) {
        return
      }
      settled = true
      end()
    }
    const timer = window.setTimeout(settle, 1000)
    return () => {
      window.clearTimeout(timer)
      settle()
    }
  }, [begin, end, pathname])

  return null
}
