import { GameControls } from '#/components/game/GameControls'
import { GameStatus } from '#/components/game/GameStatus'
import { PackageCard } from '#/components/game/PackageCard'
import { useRef, useEffect } from 'react'

import type { GameStatus as RoundStatus } from '#/hooks/useGame'
import type { PackageInfo } from '#/lib/npm-registry'

interface PlayBoardProps {
  dealerDrawing: boolean
  dealerPackages: PackageInfo[]
  dealerTotalMB: number
  isLoadingDeck: boolean
  isLoadingPlayer: boolean
  onHit: () => void
  onNewGame: () => void
  onStand: () => void
  playerPackages: PackageInfo[]
  playerTotalMB: number
  status: RoundStatus
  targetMB: number
}

export function PlayBoard({
  dealerDrawing,
  dealerPackages,
  dealerTotalMB,
  isLoadingDeck,
  isLoadingPlayer,
  onHit,
  onNewGame,
  onStand,
  playerPackages,
  playerTotalMB,
  status,
  targetMB,
}: PlayBoardProps) {
  return (
    <div className="board">
      <div className="target">
        Target <strong>{targetMB.toFixed(3)} MB</strong>
      </div>
      <HandLane
        label="Dealer"
        total={dealerTotalMB}
        target={targetMB}
        packages={dealerPackages}
        drawing={dealerDrawing}
      />
      <HandLane
        label="You"
        total={playerTotalMB}
        target={targetMB}
        packages={playerPackages}
        drawing={isLoadingPlayer}
      />
      <div className="message" role="status">
        <GameStatus
          status={status}
          remaining={targetMB - playerTotalMB}
          loading={isLoadingDeck}
          first={!playerPackages.length}
        />
      </div>
      <div className="buttons">
        <GameControls
          isLoading={isLoadingDeck || isLoadingPlayer}
          onHit={onHit}
          onNewGame={onNewGame}
          onStand={onStand}
          playerCardCount={playerPackages.length}
          status={status}
        />
      </div>
    </div>
  )
}

function HandLane({
  label,
  total,
  target,
  packages,
  drawing,
}: {
  label: string
  total: number
  target: number
  packages: PackageInfo[]
  drawing: boolean
}) {
  const lane = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = lane.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [packages.length, drawing])
  return (
    <section className="hand" aria-label={label}>
      <div className="score">
        <h2>{label}</h2>
        <span aria-live="polite">{total.toFixed(3)} MB</span>
      </div>
      <div className="meter" aria-hidden="true">
        <div
          className={total > target ? 'over' : ''}
          style={{ width: Math.min((total / target) * 100, 100) + '%' }}
        />
      </div>
      <div ref={lane} className="cards">
        {packages.map((pkg) => (
          <PackageCard key={pkg.name} packageInfo={pkg} />
        ))}
        {drawing ? (
          <div className="back" aria-label="Drawing">
            <img src="/box.svg" alt="" width="38" />
          </div>
        ) : (
          !packages.length && (
            <div className="slot" aria-hidden="true">
              <img src="/box.svg" alt="" width="36" />
            </div>
          )
        )}
      </div>
    </section>
  )
}
