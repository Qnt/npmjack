import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { packagePoolOptions } from '#/hooks/usePackagePool'
import { createFileRoute, Link } from '@tanstack/react-router'
import { TableFrame } from '#/components/game/TableFrame'
import { play } from '#/lib/audio'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const client = useQueryClient()
  useEffect(() => {
    void client.prefetchQuery(packagePoolOptions)
  }, [client])
  return (
    <TableFrame>
      <div className="fan" aria-hidden="true">
        <div className="ace left">
          <span>J</span>
          <strong>JS</strong>
        </div>
        <div className="ace right">
          <span>K</span>
          <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor">
            {[0, 60, 120].map((angle) => (
              <ellipse key={angle} rx="11" ry="4" transform={'rotate(' + angle + ')'} />
            ))}
            <circle r="1.6" fill="currentColor" />
          </svg>
        </div>
        <div className="ace front">
          <span>A</span>
          <img src="/box.svg" alt="" />
          <span>A</span>
        </div>
        <i />
        <i />
        <i />
        <i />
      </div>
      <h1>
        npm<span>jack</span>
      </h1>
      <p className="tagline">Blackjack with real npm packages</p>
      <Link className="action" to="/game" viewTransition onClick={() => play('start')}>
        <svg width="18" height="20" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true">
          <path d="M0 0h2v1h2v1h2v1h2v1h1v2H8v1H6v1H4v1H2v1H0z" />
        </svg>
        Play
      </Link>
    </TableFrame>
  )
}
