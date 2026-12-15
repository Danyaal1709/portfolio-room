type LockableOrientation = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> }

export async function enterLandscape(element: HTMLElement, isCurrent: () => boolean) {
  const orientation: LockableOrientation | undefined = window.screen.orientation
  if (!orientation?.lock || !element.requestFullscreen || document.fullscreenElement) return

  try {
    await element.requestFullscreen()
    if (isCurrent()) await orientation.lock('landscape')
    else if (document.fullscreenElement === element) await document.exitFullscreen()
  } catch {
    // Keep the viewport-based fullscreen view when the native lock is unavailable.
    if (document.fullscreenElement === element) await document.exitFullscreen().catch(() => undefined)
  }
}

export async function exitLandscape(element: HTMLElement) {
  if (document.fullscreenElement !== element) return
  await document.exitFullscreen().catch(() => undefined)
}
