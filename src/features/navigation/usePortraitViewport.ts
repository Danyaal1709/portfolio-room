import { useSyncExternalStore } from 'react'

function viewportQuery(query: string) {
  const subscribe = (onChange: () => void) => {
    const media = window.matchMedia(query)
    media.addEventListener?.('change', onChange)
    return () => media.removeEventListener?.('change', onChange)
  }
  const getSnapshot = () => window.matchMedia(query).matches
  return () => useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export const usePortraitViewport = viewportQuery('(max-width: 700px) and (orientation: portrait)')
export const useMobileViewport = viewportQuery(
  '(max-width: 700px) and (orientation: portrait), (max-width: 1000px) and (max-height: 550px) and (orientation: landscape), (max-width: 1200px) and (max-height: 600px) and (orientation: landscape) and (pointer: coarse)',
)
