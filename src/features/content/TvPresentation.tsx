import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { portfolio } from '../../content/portfolio'

type Slide = typeof portfolio.slides[number]

function SlideContent({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'intro':
      return (
        <div className="tv-intro">
          <div>
            <h2>{slide.title}</h2>
            <p>{slide.summary}</p>
          </div>
          <ul className="tv-intro__facts" aria-label="Profiel">
            {slide.facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        </div>
      )
    case 'education':
      return (
        <>
          <h2>{slide.title}</h2>
          <ol className="tv-education-track" aria-label="Opleiding">
            {slide.milestones.map(({ year, detail }) => (
              <li key={year}><strong>{year}</strong><span>{detail}</span></li>
            ))}
          </ol>
          <dl className="tv-skill-grid">
            {slide.areas.map(({ label, detail }) => (
              <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </>
      )
    case 'experience':
      return (
        <>
          <h2>{slide.title}</h2>
          <ol className="tv-timeline">
            {slide.entries.map(({ context, title, contribution }) => (
              <li key={title}>
                <div><p>{context}</p><h3>{title}</h3></div>
                <p>{contribution}</p>
              </li>
            ))}
          </ol>
          <ul className="tv-other-roles" aria-label="Overige werkervaring">
            {slide.otherRoles.map(({ title, detail }) => (
              <li key={title}><strong>{title}</strong><span>{detail}</span></li>
            ))}
          </ul>
        </>
      )
    case 'projects':
      return (
        <>
          <h2>{slide.title}</h2>
          <ul className="tv-project-grid">
            {slide.previews.map(({ name, summary, toolkit }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{summary}</p>
                <p className="tv-project-grid__tools">{toolkit}</p>
              </li>
            ))}
          </ul>
        </>
      )
    case 'ambition':
      return (
        <>
          <h2>{slide.title}</h2>
          <div className="tv-ambition">
            <section><h3>Automotive & ondernemen</h3><p>{slide.interests}</p></section>
            <section><h3>Software, Cloud & AI</h3><p>{slide.direction}</p></section>
          </div>
          <p className="tv-next-step"><strong>Volgende stap</strong> {slide.next}</p>
        </>
      )
  }
}

export function TvPresentation({ onExit, scrollable = false }: { onExit: () => void; scrollable?: boolean }) {
  const [index, setIndex] = useState(0)
  const presentation = useRef<HTMLElement>(null)
  const slideContent = useRef<HTMLDivElement>(null)
  const { slides } = portfolio
  const slide = slides[index]

  useEffect(() => {
    presentation.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (scrollable && slideContent.current) slideContent.current.scrollTop = 0
  }, [index, scrollable])

  function move(delta: number) {
    setIndex((current) => Math.min(slides.length - 1, Math.max(0, current + delta)))
  }

  function handleKeys(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowLeft': move(-1); break
      case 'ArrowRight': move(1); break
      case 'Home': setIndex(0); break
      case 'End': setIndex(slides.length - 1); break
      default: return
    }
    event.preventDefault()
  }

  return (
    <section ref={presentation} tabIndex={-1} className="device device--tv" aria-label="TV-presentatie Over mij" onKeyDown={handleKeys}>
      <header className="device__bar">
        <span>Over mij</span>
        <button type="button" onClick={onExit}>Terug naar de kamer</button>
      </header>
      <div ref={slideContent} tabIndex={scrollable ? 0 : undefined} role="region" aria-label="Dia-inhoud" className={`tv-slide tv-slide--${slide.kind}`} aria-live="polite" aria-atomic="true">
        <p className="device__label">{slide.label}</p>
        <SlideContent slide={slide} />
      </div>
      <footer className="device__bar tv-controls">
        <button type="button" aria-disabled={index === 0} onClick={() => move(-1)}>Vorige</button>
        <span aria-label={`Dia ${index + 1} van ${slides.length}`}>{index + 1} / {slides.length}</span>
        <button type="button" aria-disabled={index === slides.length - 1} onClick={() => move(1)}>Volgende</button>
      </footer>
    </section>
  )
}
