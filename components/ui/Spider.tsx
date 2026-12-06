// The LiAIson spider (owner decision 2026-12-05, simpler 2026-12-06): the
// logo and the face of every LiAIson. One round body, a small head with two
// eyes, eight plain legs. `color` = body and legs, `eye` = the eyes.
export default function Spider({
  className = 'h-6 w-6',
  color = '#5C3B28',
  eye = '#FAF6F0',
  title,
}: {
  className?: string
  color?: string
  eye?: string
  title?: string
}) {
  const legs = [
    'M33 52 L14 36', 'M31 60 L8 60', 'M32 68 L12 82', 'M36 74 L26 94',
    'M67 52 L86 36', 'M69 60 L92 60', 'M68 68 L88 82', 'M64 74 L74 94',
  ]
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} fill="none">
      {title && <title>{title}</title>}
      {legs.map(d => <path key={d} d={d} stroke={color} strokeWidth="5" strokeLinecap="round" />)}
      <circle cx="50" cy="62" r="20" fill={color} />
      <circle cx="50" cy="36" r="13" fill={color} />
      <circle cx="45" cy="35" r="3.2" fill={eye} />
      <circle cx="55" cy="35" r="3.2" fill={eye} />
    </svg>
  )
}
