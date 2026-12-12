// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { PlayBoard } from './PlayBoard'

afterEach(cleanup)

function boardProps() {
  return {
    dealerDrawing: false,
    dealerPackages: [],
    dealerTotalMB: 0,
    isLoadingDeck: false,
    isLoadingPlayer: false,
    onHit: vi.fn(),
    onStand: vi.fn(),
    onNewGame: vi.fn(),
    playerPackages: [],
    playerTotalMB: 0,
    targetMB: 1.25,
  }
}
const card = { name: '@scope/pkg', version: '2.0.0', unpackedSize: 524288 }

it('only allows standing after the first package arrives', () => {
  const props = boardProps()
  const { rerender } = render(<PlayBoard {...props} status="playing" />)
  const stand = screen.getByRole('button', { name: 'Stand' })
  const hit = screen.getByRole('button', { name: 'Hit' })
  fireEvent.click(stand)
  fireEvent.click(hit)
  expect(props.onHit).toHaveBeenCalledOnce()
  rerender(<PlayBoard {...props} status="playing" isLoadingPlayer />)
  fireEvent.click(hit)
  fireEvent.click(stand)
  expect(props.onHit).toHaveBeenCalledOnce()
  expect(props.onStand).not.toHaveBeenCalled()
  rerender(<PlayBoard {...props} status="playing" playerPackages={[card]} playerTotalMB={0.5} />)
  expect(screen.getByRole('status').textContent).toContain('0.750 MB')
  fireEvent.click(stand)
  expect(props.onStand).toHaveBeenCalledOnce()
})

it('waits for the dealer before offering another round', () => {
  const props = { ...boardProps(), playerPackages: [card], playerTotalMB: 0.5 }
  const { rerender } = render(<PlayBoard {...props} status="dealerTurn" dealerDrawing />)
  expect(screen.queryByRole('button')).toBeNull()
  rerender(
    <PlayBoard
      {...props}
      status="dealerBust"
      dealerTotalMB={1.5}
      dealerPackages={[{ ...card, name: 'large', unpackedSize: 1572864 }]}
    />,
  )
  expect(screen.getByRole('status').textContent).toContain('You win')
  expect(screen.getByText('1.500 MB')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: /new round/i }))
  expect(props.onNewGame).toHaveBeenCalledOnce()
})
