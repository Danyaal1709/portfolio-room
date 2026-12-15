import { useEffect, useRef, useState } from 'react'
import { contacts } from '../../../content/portfolio'
import { desktopEducation, desktopExperience, desktopProjects, projectCategories, projectEntries, skillGroups, type ProjectId } from '../../../content/desktop'

interface ProjectLinks {
  openProject: (id: ProjectId) => void
}

export function ProjectsApp({ projectId, openProject, clearProject, active }: ProjectLinks & {
  projectId: ProjectId | null
  clearProject: () => void
  active: boolean
}) {
  const [category, setCategory] = useState('all')
  const detail = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const filter = useRef<HTMLSelectElement>(null)
  const previousProject = useRef<ProjectId | null>(null)
  const project = projectId ? desktopProjects[projectId] : null
  const visible = projectEntries.filter(([, entry]) => category === 'all' || entry.category === category)

  useEffect(() => {
    if (!active) return
    if (projectId && previousProject.current !== projectId) {
      detail.current?.closest('.developer-window__body')?.scrollTo?.(0, 0)
      detail.current?.focus({ preventScroll: true })
    } else if (!projectId && previousProject.current) {
      const target = launcher.current?.isConnected ? launcher.current : filter.current
      target?.focus()
    }
    previousProject.current = projectId
  }, [active, projectId])

  return (
    <>
      <div hidden={Boolean(project)}>
        <div className="developer-filter">
          <label htmlFor="project-category">Categorie</label>
          <select ref={filter} id="project-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">Alle projecten</option>
            {Object.entries(projectCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <span aria-live="polite">{visible.length} projecten</span>
        </div>
        <ul className="developer-projects">
          {visible.map(([id, entry]) => (
            <li key={id}>
              <button type="button" onClick={(event) => {
                launcher.current = event.currentTarget
                openProject(id)
              }}>
                <strong>{entry.title}</strong>
                <span>{projectCategories[entry.category]}{entry.period && ` · ${entry.period}`}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {project && (
        <article className="developer-document" tabIndex={-1} ref={detail}>
          <div className="developer-detail-head">
            <button type="button" onClick={clearProject}>Alle projecten</button>
            <span>{projectCategories[project.category]}{project.period && ` · ${project.period}`}</span>
          </div>
          <h3>{project.title}</h3>
          {project.organization && <p className="developer-meta">{project.organization}</p>}
          <dl className="developer-facts">
            <dt>Mijn rol</dt><dd>{project.role}</dd>
            <dt><h4>Mijn bijdrage</h4></dt><dd>{project.contribution}</dd>
            <dt>Doel</dt><dd>{project.objective}</dd>
            <dt>{projectId === 'competitor' ? 'Methoden' : 'Technologie'}</dt><dd>{project.technologies.join(' · ')}</dd>
            <dt>Uitkomst</dt><dd>{project.outcome}</dd>
          </dl>
          {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Open website</a>}
        </article>
      )}
    </>
  )
}

export function SkillsApp({ openProject }: ProjectLinks) {
  const [category, setCategory] = useState('all')
  const groups = skillGroups.filter(({ label }) => category === 'all' || label === category)

  return (
    <>
      <div className="developer-filter">
        <label htmlFor="skill-category">Categorie</label>
        <select id="skill-category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">Alle skills</option>
          {skillGroups.map(({ label }) => <option key={label}>{label}</option>)}
        </select>
        <span aria-live="polite">{groups.reduce((sum, { skills }) => sum + skills.length, 0)} skills</span>
      </div>
      <div className="developer-skill-list">
        {groups.map(({ label, skills }) => (
          <section key={label}>
            <h3>{label}</h3>
            <ul>
              {skills.map(({ name, context, project }) => (
                <li key={name}>
                  <div><strong>{name}</strong><p>{context}</p></div>
                  {project && <button type="button" onClick={() => openProject(project)}>{desktopProjects[project].title}</button>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

export function ExperienceApp({ openProject }: ProjectLinks) {
  return (
    <ol className="developer-timeline developer-timeline--experience">
      {desktopExperience.map(({ id, organization, role, period, type, description, projects }) => (
        <li key={id}>
          <details>
            <summary>
              <span className="developer-experience__company">{organization}</span>
              <span className="developer-meta">{type} · {period}</span>
              <span className="developer-experience__role">{role}</span>
            </summary>
            <div className="developer-experience__body">
              <p>{description}</p>
              {projects && <div className="developer-related">
                {projects.map((project) => <button key={project} type="button" onClick={() => openProject(project)}>{desktopProjects[project].title}</button>)}
              </div>}
            </div>
          </details>
        </li>
      ))}
    </ol>
  )
}

export function EducationApp() {
  return (
    <div className="developer-document">
      <p className="developer-meta">{desktopEducation.studyYear} · {desktopEducation.period}</p>
      <h3>{desktopEducation.institution} · {desktopEducation.program}</h3>
      <ol className="developer-timeline">
        {desktopEducation.milestones.map(({ title, period, detail }) => (
          <li key={title}>
            <p className="developer-meta">{period}</p><h4>{title}</h4><p>{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ContactApp() {
  return (
    <div className="developer-document">
      <h3>Contact</h3>
      {Object.keys(contacts).length > 0 ? (
        <ul className="developer-contact-links">
          {contacts.email && <li><a href={contacts.email.href}>{contacts.email.label}</a></li>}
          {contacts.phone && <li><a href={contacts.phone.href}>{contacts.phone.label}</a></li>}
          {contacts.linkedin && <li><a href={contacts.linkedin.href} target="_blank" rel="noopener noreferrer">{contacts.linkedin.label}</a></li>}
          {contacts.cv && <li><a href={contacts.cv.href} download={contacts.cv.filename}>{contacts.cv.label}</a></li>}
        </ul>
      ) : <p>Deze voorbeeldweergave bevat geen contactgegevens.</p>}
    </div>
  )
}

export function CvApp() {
  return (
    <div className="developer-document">
      {contacts.cv ? <a href={contacts.cv.href} download={contacts.cv.filename}>{contacts.cv.label}</a> : <p>Er is geen cv opgenomen in deze voorbeeldweergave.</p>}
    </div>
  )
}
