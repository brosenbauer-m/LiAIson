// The LiAIson spider (owner decision 2026-12-05): a small, friendly spider is
// the logo and the face of every LiAIson. Round body, big eyes, eight soft
// legs. `color` = body and legs, `eye` = the whites of the eyes.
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
    'M30 54 C18 44, 12 40, 6 28', 'M29 60 C16 58, 10 62, 4 72', 'M31 66 C20 72, 16 80, 14 92', 'M34 70 C28 80, 28 88, 30 96',
    'M70 54 C82 44, 88 40, 94 28', 'M71 60 C84 58, 90 62, 96 72', 'M69 66 C80 72, 84 80, 86 92', 'M66 70 C72 80, 72 88, 70 96',
  ]
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} fill="none">
      {title && <title>{title}</title>}
      {legs.map(d => <path key={d} d={d} stroke={color} strokeWidth="6" strokeLinecap="round" />)}
      <circle cx="50" cy="64" r="22" fill={color} />
      <circle cx="50" cy="40" r="17" fill={color} />
      <ellipse cx="43" cy="39" rx="6.2" ry="7" fill={eye} />
      <ellipse cx="57" cy="39" rx="6.2" ry="7" fill={eye} />
      <circle cx="44.5" cy="40.5" r="3.2" fill={color} />
      <circle cx="58.5" cy="40.5" r="3.2" fill={color} />
      <circle cx="45.8" cy="39" r="1.1" fill={eye} />
      <circle cx="59.8" cy="39" r="1.1" fill={eye} />
      <path d="M46 50 Q50 53 54 50" stroke={eye} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
