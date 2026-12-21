import { useEffect, useState } from 'react'
import './App.css'

type BackendStatus = 'checking' | 'healthy' | 'unhealthy'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '') ?? ''

function isHealthyResponse(payload: unknown): boolean {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'status' in payload &&
    payload.status === 'ok'
  )
}

const colors: Record<string, string> = {
  k: '#23242b', w: '#ffffff', c: '#f3ead8', b: '#3f6fa8', g: '#2f9a6c', y: '#eab545', r: '#d9604c',
}

// Each character is one pixel. Characters listed in `blink` are animated.
function Pixel({ art, blink = '', className = '' }: { art: string[]; blink?: string; className?: string }) {
  return (
    <svg className={`s0-pixel ${className}`} viewBox={`0 0 ${art[0].length} ${art.length}`}
      shapeRendering="crispEdges" aria-hidden="true">
      {art.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '.' ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c]}
              className={blink.includes(c) ? 's0-blink' : undefined}
              style={blink.includes(c) ? { animationDelay: `${(x + y) * 0.08}s` } : undefined} />
          ),
        ),
      )}
    </svg>
  )
}

const search = [
  '..kkkk......', '.kwwwwk.....', 'kwwbbwwk....', 'kwbwwwwk....', 'kwbwwwwk....', 'kwwwwwwk....',
  '.kwwwwk.....', '..kkkkkk....', '......kkk...', '.......kkk..', '........kkk.', '.........kk.',
]
const plan = [
  '.kkkkkkk....', '.kwwwwwkk...', '.kwwwwwkwk..', '.kwggwwkkkk.', '.kwwwwwwwwk.', '.kwbbbbbbwk.',
  '.kwwwwwwwwk.', '.kwbbbbwwwk.', '.kwwwwwwwwk.', '.kwggggggwk.', '.kwwwwwwwwk.', '.kkkkkkkkkk.',
]
const rocket = [
  '.....kk.....', '....kwwk....', '...kwwwwk...', '...kwbbwk...', '...kwbbwk...', '...kwwwwk...',
  '..kkwwwwkk..', '.krkwwwwkrk.', '.krrkkkkrrk.', '.kk.yyyy.kk.', '....yrry....', '.....yy.....',
]
const client = [
  'kkkkkkkkkkkkkkkk', 'kwkwkwkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', 'kcccccccccccccck',
  'kcbbbbccccccgcck', 'kccccccccgccgcck', 'kcbbbbbccgccgcck', 'kccccccgcgccgcck',
  'kcccccccccccccck', 'kkkkkkkkkkkkkkkk',
]
const server = [
  'kkkkkkkkkkkk', 'kcccccccccck', 'kcgcckkkkcck', 'kcccccccccck', 'kkkkkkkkkkkk',
  'kcccccccccck', 'kcgcckkkkcck', 'kcccccccccck', 'kkkkkkkkkkkk',
]

const steps = [
  { title: 'Agree on the problem', art: search, blink: 'b',
    description: 'Define who you are building for and what problem matters.' },
  { title: 'Make the plan visible', art: plan, blink: 'bg',
    description: 'Capture scope, architecture, and API decisions in the docs.' },
  { title: 'Start from a working base', art: rocket, blink: 'y',
    description: 'Run the React client and FastAPI health check before adding features.' },
]

export default function App() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus>('checking')

  useEffect(() => {
    let active = true
    let controller: AbortController | undefined

    const checkBackend = async () => {
      controller?.abort()
      const requestController = new AbortController()
      controller = requestController

      try {
        const response = await fetch(`${apiBaseUrl}/api/health`, {
          signal: requestController.signal,
        })

        if (!response.ok) {
          throw new Error(`Backend health check returned ${response.status}.`)
        }

        const payload: unknown = await response.json()

        if (!isHealthyResponse(payload)) {
          throw new Error('Backend health check returned an unexpected response.')
        }

        if (active) {
          setBackendStatus('healthy')
        }
      } catch {
        if (active && !requestController.signal.aborted) {
          setBackendStatus('unhealthy')
        }
      }
    }

    void checkBackend()
    const intervalId = window.setInterval(() => void checkBackend(), 5000)

    return () => {
      active = false
      window.clearInterval(intervalId)
      controller?.abort()
    }
  }, [])

  const connectionLabel = {
    checking: 'Checking connection to the FastAPI backend',
    healthy: 'Connected to the FastAPI backend',
    unhealthy: 'Connection to the FastAPI backend is unavailable',
  }[backendStatus]

  return (
    <main className="s0">
      <div className="s0-panel">
        <header className="s0-hero">
          <p className="s0-label">Sprint 0 project starter</p>
          <h1>Build with a shared plan.</h1>
          <p className="s0-intro">
            Use this React and FastAPI starter to turn a project idea into a
            scoped, documented, and runnable foundation.
          </p>
          <div
            className={`s0-connect s0-connect--${backendStatus}`}
            role="img"
            aria-label={connectionLabel}
          >
            <Pixel art={client} blink="g" />
            <span className="s0-wire" />
            <Pixel art={server} blink="g" />
          </div>
        </header>

        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading">A useful Sprint 0 leaves you with</h2>
          <ol className="s0-cards">
            {steps.map((step, i) => (
              <li className="s0-card" key={step.title}>
                <Pixel art={step.art} blink={step.blink} className="s0-bob" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="s0-number">0{i + 1}</span>
              </li>
            ))}
          </ol>
        </section>

        <footer>
          <ul className="s0-stack" aria-label="Tech stack">
            {['React', 'TypeScript', 'Vite', 'FastAPI', 'Python'].map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </footer>
      </div>
    </main>
  )
}