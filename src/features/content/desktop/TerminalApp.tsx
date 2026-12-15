import { useEffect, useRef, useState, type FormEvent } from 'react'
import { runPortfolioCommand } from './terminal'

interface TranscriptEntry {
  command: string
  lines: readonly string[]
}

export function TerminalApp() {
  const [input, setInput] = useState('')
  const [transcript, setTranscript] = useState<readonly TranscriptEntry[]>([])
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const body = log.current?.closest('.developer-window__body')
    if (body) body.scrollTop = body.scrollHeight
  }, [transcript])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const command = input.trim()
    if (!command) return
    const result = runPortfolioCommand(command)
    if (result.kind === 'clear') setTranscript([])
    else setTranscript((history) => [...history.slice(-19), { command, lines: result.lines }])
    setInput('')
  }

  return (
    <div className="developer-terminal">
      <div ref={log} role="log" aria-label="Terminaluitvoer">
        {transcript.length === 0 && <p>Portfolio-terminal. Typ <strong>help</strong> om te beginnen.</p>}
        {transcript.map(({ command, lines }, index) => (
          <div key={index} className="developer-terminal__entry">
            <p className="developer-terminal__prompt">$ {command}</p>
            {lines.map((line) => <p key={line}>{line}</p>)}
          </div>
        ))}
      </div>
      <form onSubmit={submit}>
        <span aria-hidden="true">$</span>
        <input aria-label="Terminalcommando" value={input} onChange={(event) => setInput(event.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
        <button type="submit">Uitvoeren</button>
      </form>
    </div>
  )
}
