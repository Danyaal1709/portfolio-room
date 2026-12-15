import { useEffect, useReducer, useRef, useState, type KeyboardEvent } from 'react'
import type { ProjectId } from '../../content/desktop'
import { ContactApp, CvApp, EducationApp, ExperienceApp, ProjectsApp, SkillsApp } from './desktop/apps'
import { TerminalApp } from './desktop/TerminalApp'
import { desktopApps, desktopWindows, type AppId } from './desktop/windows'
import '../../styles/desktop.css'

function AppIcon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

export function ComputerDesktop({ onExit }: { onExit: () => void }) {
  const [open, dispatch] = useReducer(desktopWindows, [])
  const [projectId, setProjectId] = useState<ProjectId | null>(null)
  const screen = useRef<HTMLElement>(null)
  const bodies = useRef<Partial<Record<AppId, HTMLDivElement>>>({})
  const lastLaunch = useRef<HTMLButtonElement>(null)
  const active = open.at(-1)

  useEffect(() => {
    const target = active ? bodies.current[active] : lastLaunch.current ?? screen.current
    if (!target?.contains(document.activeElement)) target?.focus({ preventScroll: true })
  }, [active])

  function openProject(id: ProjectId) {
    setProjectId(id)
    dispatch({ type: 'activate', id: 'projects' })
  }

  function closeActive() {
    if (active === 'projects') setProjectId(null)
    dispatch({ type: 'close' })
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.key === 'Escape' && active) {
      event.preventDefault()
      event.stopPropagation()
      closeActive()
    }
  }

  const contents = {
    projects: <ProjectsApp projectId={projectId} openProject={openProject} clearProject={() => setProjectId(null)} active={active === 'projects'} />,
    skills: <SkillsApp openProject={openProject} />,
    experience: <ExperienceApp openProject={openProject} />,
    education: <EducationApp />,
    terminal: <TerminalApp />,
    contact: <ContactApp />,
    cv: <CvApp />,
  }

  return (
    <section ref={screen} tabIndex={-1} className="device developer-desktop" aria-label="Portfolio desktop" onKeyDown={handleKeys}>
      <header className="developer-top">
        <span>Portfolio Desktop</span>
        <button type="button" onClick={onExit}>Terug naar de kamer</button>
      </header>
      <section className="developer-workspace" aria-label="Bureaublad">
        <nav className="developer-launcher" aria-label="Bureaublad-apps" hidden={Boolean(active)}>
          {desktopApps.map(({ id, label, icon }) => (
            <button type="button" key={id} onClick={(event) => {
              lastLaunch.current = event.currentTarget
              dispatch({ type: 'activate', id })
            }}>
              <AppIcon path={icon} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        {desktopApps.filter(({ id }) => open.includes(id)).map(({ id, label, icon }) => (
          <section key={id} className="developer-window" aria-label={label} hidden={id !== active}>
            <header className="developer-window__bar">
              <AppIcon path={icon} />
              <h2>{label}</h2>
              <button type="button" onClick={closeActive} aria-label="App sluiten">×</button>
            </header>
            <div className="developer-window__body" tabIndex={-1} ref={(element) => {
              if (element) bodies.current[id] = element
              else delete bodies.current[id]
            }}>
              {contents[id]}
            </div>
          </section>
        ))}
      </section>
      <nav className="developer-dock" aria-label="Dock">
        {desktopApps.map(({ id, label, icon }) => (
          <button type="button" key={id} aria-label={label} title={label} aria-pressed={id === active} data-open={open.includes(id)} onClick={(event) => {
            lastLaunch.current = event.currentTarget
            dispatch({ type: 'activate', id })
          }}>
            <AppIcon path={icon} />
          </button>
        ))}
      </nav>
    </section>
  )
}
