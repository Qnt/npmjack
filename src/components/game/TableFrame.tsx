import { useRef, useState, type ReactNode } from 'react'
import { CircleHelp, Volume2, VolumeX, X } from 'lucide-react'
import { toggleSound, soundEnabled } from '#/lib/audio'

export function TableFrame({ children, game = false }: { children: ReactNode; game?: boolean }) {
  const rules = useRef<HTMLDialogElement>(null)
  const [sound, setSound] = useState(soundEnabled)
  return (
    <div className={game ? 'scene game' : 'scene'}>
      <header>
        <a href="/" className="brand">
          <img width="30" height="30" src="/box.svg" alt="" />
          npmjack
        </a>
        <nav>
          <button
            className="icon"
            aria-label="Sound"
            aria-pressed={sound}
            title={sound ? 'Mute' : 'Enable sound'}
            onClick={() => setSound(toggleSound())}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          {game ? (
            <button
              className="icon"
              aria-label="How to play"
              onClick={() => rules.current?.showModal()}
            >
              <CircleHelp />
            </button>
          ) : (
            <a
              className="icon"
              aria-label="GitHub repository"
              href="https://github.com/Qnt/npmjack"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.38.82 1.11.82 2.24v3.28c0 .32.22.7.83.58A12 12 0 0 0 12 0" />
              </svg>
            </a>
          )}
        </nav>
      </header>
      <main>
        {children}
        {!game && (
          <button className="help" onClick={() => rules.current?.showModal()}>
            <CircleHelp size={19} />
            How to play
          </button>
        )}
      </main>
      <dialog ref={rules} aria-labelledby="rules">
        <form method="dialog">
          <button aria-label="Close" className="icon">
            <X />
          </button>
        </form>
        <h2 id="rules">How to play</h2>
        <p>Get closer to the target than the dealer without going over. Ties go to you.</p>
        <p>
          <b>Hit</b> draws a real npm package. Its unpacked size adds to your total.
        </p>
        <p>
          <b>Stand</b> locks your hand after at least one draw. The dealer then draws against the
          same target.
        </p>
        <p>
          <b>Bust!</b> Go over the target and you lose. If the dealer goes over, you win.
        </p>
      </dialog>
    </div>
  )
}
