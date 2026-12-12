import { formatSize, type PackageInfo } from '#/lib/npm-registry'

function getWeight(size: number | null) {
  if (size === null) return 'unknown'
  if (size < 50 * 1024) return 'tiny'
  if (size < 500 * 1024) return 'light'
  if (size < 2 * 1024 * 1024) return 'heavy'
  return 'mythic'
}

export function PackageCard({ packageInfo }: { packageInfo: PackageInfo }) {
  const { name, version, unpackedSize } = packageInfo
  const weight = getWeight(unpackedSize)
  return (
    <article className={'package ' + weight} aria-label={'Package ' + name}>
      <div>
        <img src="/box.svg" alt="" width="20" height="20" />
        {weight}
      </div>
      <strong className={name.length > 20 ? 'long' : undefined} title={name}>
        {name}
      </strong>
      <small>v{version}</small>
      <b>{formatSize(unpackedSize)}</b>
    </article>
  )
}
