import { useEffect } from 'react'
import { play } from '#/lib/audio'
import type { GameStatus as Status } from '#/hooks/useGame'

const results = {
  won: 'You win!',
  lost: 'Dealer wins',
  bust: 'Bust! You lose',
  dealerBust: 'Dealer bust! You win',
}

export function GameStatus({
  status,
  remaining,
  loading,
  first,
}: {
  status: Status
  remaining: number
  loading: boolean
  first: boolean
}) {
  useEffect(() => {
    if (status === 'playing' || status === 'dealerTurn') return
    play(status === 'won' || status === 'dealerBust' ? 'win' : 'loss')
  }, [status])
  if (status === 'dealerTurn') return <>Dealer is drawing…</>
  if (status !== 'playing')
    return (
      <b className={status === 'lost' || status === 'bust' ? 'loss' : 'win'}>{results[status]}</b>
    )
  if (loading) return <>Shuffling packages…</>
  if (first) return <>Hit to draw your first package</>
  return <>{remaining.toFixed(3)} MB left before you bust</>
}
