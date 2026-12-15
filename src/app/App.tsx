import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { SceneChrome } from './SceneChrome'
import { WelcomeScreen } from './WelcomeScreen'
import { MobileDeviceScreen } from './MobileDeviceScreen'
import { enterLandscape, exitLandscape } from './deviceOrientation'
import { Panels } from '../features/content/Panels'
import { isObjectViewpoint } from '../content/personalObjects'
import { NavigationProvider, useNavigation } from '../features/navigation/NavigationContext'
import { useMobileViewport, usePortraitViewport } from '../features/navigation/usePortraitViewport'
import type { EntryStage } from '../scene/RoomCanvas'
import '../styles/devices.css'
import '../styles/portrait.css'
import '../styles/personal-objects.css'

const RoomCanvas = lazy(() => import('../scene/RoomCanvas').then((module) => ({ default: module.RoomCanvas })))

class SceneErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    console.error('De 3D-kamer kon niet worden gestart.', error)
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

function SceneUnavailable() {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="scene-fallback scene-fallback--error" aria-labelledby="scene-error-title">
      <h1 id="scene-error-title" ref={title} tabIndex={-1}>De 3D-kamer is niet beschikbaar.</h1>
      <p>Dit portfolio heeft een browser en apparaat met werkende WebGL 2-ondersteuning nodig. Probeer het opnieuw of open het op een ander apparaat.</p>
      <button className="button button--primary" type="button" onClick={() => window.location.reload()}>Probeer opnieuw</button>
    </main>
  )
}

function RotateForRoom({ onConfirm }: { onConfirm: () => void }) {
  const confirm = useRef<HTMLButtonElement>(null)
  useEffect(() => { confirm.current?.focus({ preventScroll: true }) }, [])

  return (
    <section className="mobile-device room-rotate" role="dialog" aria-modal="true" aria-labelledby="room-rotate-title"
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          event.preventDefault()
          confirm.current?.focus()
        }
      }}
    >
      <div className="mobile-device__rotate">
        <h2 id="room-rotate-title">Verder in liggende weergave</h2>
        <button ref={confirm} className="button button--primary" type="button" onClick={onConfirm}>Oké</button>
      </div>
    </section>
  )
}

function Experience() {
  const [unavailable, setUnavailable] = useState(() => !canUseWebGL())
  const [entryStage, setEntryStage] = useState<EntryStage>('welcome')
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const portrait = usePortraitViewport()
  const mobileViewport = useMobileViewport()
  const { state, dispatch } = useNavigation()
  const shell = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLElement>(null)
  const landscapeSession = useRef(0)
  const [mobileActive, setMobileActive] = useState(false)
  const [confirmLandscape, setConfirmLandscape] = useState(false)
  const [preparingLandscape, setPreparingLandscape] = useState(false)
  const [orientationReady, setOrientationReady] = useState(false)
  const mobile = mobileViewport || mobileActive
  const entered = entryStage === 'room'
  const rotated = portrait && (mobileActive || entered)
  const [rotationFrame, setRotationFrame] = useState({ rotated: false, ready: false })
  if (rotationFrame.rotated !== rotated) setRotationFrame({ rotated, ready: false })

  const resizingToLandscape = entered && rotated && !rotationFrame.ready
  const coverLandscape = preparingLandscape || resizingToLandscape
  const device = entered && mobile
    ? state.panel === 'tv' ? 'tv'
      : state.panel === 'computer' || state.pendingPanel === 'computer' ? 'computer' : null
    : null
  const handleSceneError = useCallback(() => {
    landscapeSession.current += 1
    if (shell.current) void exitLandscape(shell.current)
    setUnavailable(true)
  }, [])
  const finishEntry = useCallback(() => setEntryStage('room'), [])
  const markRotationReady = useCallback(() => {
    setRotationFrame((frame) => frame.rotated && !frame.ready ? { rotated: true, ready: true } : frame)
  }, [])
  const revealLandscape = useCallback(() => {
    markRotationReady()
    setEntryStage(reducedMotion ? 'room' : 'opening')
    setPreparingLandscape(false)
  }, [markRotationReady, reducedMotion])

  useEffect(() => {
    if (entered && !device && !resizingToLandscape) room.current?.focus({ preventScroll: true })
  }, [entered, device, resizingToLandscape])

  function startEntry() {
    setConfirmLandscape(false)
    if (mobile) {
      const session = ++landscapeSession.current
      setMobileActive(true)
      setPreparingLandscape(true)
      const current = () => session === landscapeSession.current
      if (shell.current) {
        void enterLandscape(shell.current, current).then(() => { if (current()) setOrientationReady(true) })
      }
      return
    }
    setEntryStage(reducedMotion ? 'room' : 'opening')
  }

  function openDoor() {
    if (entryStage !== 'welcome' || preparingLandscape) return
    if (mobile && portrait) setConfirmLandscape(true)
    else startEntry()
  }

  if (unavailable) return <SceneUnavailable />

  return (
    <div ref={shell} className="app-shell">
      <div className="app-shell__surface" data-rotated={rotated || undefined}>
        <SceneErrorBoundary onError={handleSceneError}>
          <main ref={room} className="room-stage" data-mobile={mobile || undefined} data-object-view={isObjectViewpoint(state.destination) || undefined} aria-label="Portfolio Room" tabIndex={-1} inert={!entered || Boolean(device) || resizingToLandscape}>
            <Suspense fallback={<div className="scene-fallback" role="status"><span className="loader" aria-hidden="true" />De kamer wordt opgebouwd…</div>}>
              <div className="room-stage__scene">
                <RoomCanvas
                  reducedMotion={reducedMotion}
                  portrait={portrait && !rotated}
                  mobile={mobile}
                  rotated={rotated}
                  entryStage={entryStage}
                  onLandscapeReady={resizingToLandscape ? markRotationReady : preparingLandscape && orientationReady ? revealLandscape : undefined}
                  onEntered={finishEntry}
                  onContextLost={handleSceneError}
                />
              </div>
              <aside className="room-overlay"><SceneChrome mobile={mobile} /></aside>
            </Suspense>
          </main>
        </SceneErrorBoundary>
        {!entered && !confirmLandscape && !mobileActive && <WelcomeScreen opening={entryStage === 'opening'} onEnter={openDoor} />}
        {entered && <Panels />}
        {device && (
          <MobileDeviceScreen device={device} ready={state.panel === device} onExit={() => dispatch({ type: 'GO', destination: 'overview' })} />
        )}
        {confirmLandscape && <RotateForRoom onConfirm={startEntry} />}
      </div>
      <div className="landscape-cover" data-preparing={coverLandscape || undefined} aria-hidden={!coverLandscape}>
        <span role="status">{resizingToLandscape ? 'Liggende weergave openen…' : 'Kamer openen…'}</span>
      </div>
    </div>
  )
}

export function App() {
  return <NavigationProvider><Experience /></NavigationProvider>
}
