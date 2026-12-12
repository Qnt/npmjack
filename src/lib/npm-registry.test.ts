import { afterEach, describe, expect, it, vi } from 'vitest'

import { fetchPackageInfo } from './npm-registry'

vi.mock('ofetch', () => ({
  ofetch: vi.fn(),
}))

import { ofetch } from 'ofetch'

const mockedOfetch = vi.mocked(ofetch)

afterEach(() => {
  mockedOfetch.mockReset()
})

describe('fetchPackageInfo', () => {
  it('requests only the latest manifest and keeps scoped names encoded', async () => {
    mockedOfetch.mockResolvedValueOnce({
      name: '@scope/pkg',
      version: '1.0.0',
      dist: { unpackedSize: 123 },
      description: 'unused',
    })
    await expect(fetchPackageInfo('@scope/pkg')).resolves.toEqual({
      name: '@scope/pkg',
      version: '1.0.0',
      unpackedSize: 123,
    })
    expect(mockedOfetch).toHaveBeenCalledWith('https://registry.npmjs.org/@scope%2Fpkg/latest', {
      timeout: 5000,
    })
  })
  it('returns null for a missing unpacked size', async () => {
    mockedOfetch.mockResolvedValueOnce({ name: 'react', version: '19.0.0' })
    await expect(fetchPackageInfo('react')).resolves.toMatchObject({ unpackedSize: null })
  })
  it.each([
    { name: 'react' },
    { name: 'other', version: '1' },
    { name: 'react', version: '1', dist: { unpackedSize: -1 } },
  ])('rejects invalid metadata %j', async (manifest) => {
    mockedOfetch.mockResolvedValueOnce(manifest)
    await expect(fetchPackageInfo('react')).rejects.toMatchObject({
      code: 'INVALID_PAYLOAD',
      retryable: false,
    })
  })
})
