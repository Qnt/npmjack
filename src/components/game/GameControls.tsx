import { play } from '#/lib/audio'

import type { GameStatus } from '#/hooks/useGame'

interface GameControlsProps {
  status: GameStatus
  isLoading: boolean
  playerCardCount: number
  onHit: () => void
  onStand: () => void
  onNewGame: () => void
}

export function GameControls({
  status,
  isLoading,
  playerCardCount,
  onHit,
  onStand,
  onNewGame,
}: GameControlsProps) {
  if (status === 'dealerTurn') return null
  if (status !== 'playing')
    return (
      <button
        className="action"
        onClick={() => {
          play('start')
          onNewGame()
        }}
      >
        New round
      </button>
    )
  return (
    <>
      <button
        className="action"
        disabled={isLoading}
        onClick={() => {
          play('draw')
          onHit()
        }}
      >
        Hit
      </button>
      <button
        className="action stand"
        disabled={isLoading || !playerCardCount}
        onClick={() => {
          play('stand')
          onStand()
        }}
      >
        Stand
      </button>
    </>
  )
}
