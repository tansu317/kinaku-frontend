import { useLayoutEffect } from 'react'
import { useLoadingStore } from '../../stores/loadingStore.ts'

export function SuspenseLoading() {
  const begin = useLoadingStore((state) => state.begin)
  const end = useLoadingStore((state) => state.end)

  useLayoutEffect(() => {
    begin()
    return () => end()
  }, [begin, end])

  return null
}
