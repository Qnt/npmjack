import { fetchJsonWithTimeout } from '#/lib/server-fetch'
import { ServerFetchError } from '#/lib/server-fetch'

export interface PackageInfo {
  name: string
  version: string
  unpackedSize: number | null
}

export async function fetchPackageInfo(packageName: string): Promise<PackageInfo> {
  const encodedName = packageName.startsWith('@')
    ? `@${encodeURIComponent(packageName.slice(1))}`
    : encodeURIComponent(packageName)

  const manifest = await fetchJsonWithTimeout<{
    name: string
    version: string
    dist?: { unpackedSize?: number }
  }>(`https://registry.npmjs.org/${encodedName}/latest`)
  const size = manifest?.dist?.unpackedSize ?? null
  if (
    manifest?.name !== packageName ||
    typeof manifest.version !== 'string' ||
    !manifest.version ||
    (size !== null && (!Number.isSafeInteger(size) || size < 0))
  ) {
    throw new ServerFetchError('Invalid npm registry payload', 'INVALID_PAYLOAD', false)
  }
  return { name: manifest.name, version: manifest.version, unpackedSize: size }
}

export function formatSize(bytes: number | null): string {
  if (bytes === null) return 'Unknown'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
