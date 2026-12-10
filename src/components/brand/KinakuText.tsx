const letters = 'KINAKU'.split('')

type Props = {
  variant?: 'intro' | 'loading'
}

export function KinakuText({ variant = 'loading' }: Props) {
  const intro = variant === 'intro'

  return (
    <p className={intro ? 'intro-name' : 'brand-name'} aria-hidden="true">
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          style={{ animationDelay: `${intro ? 0.45 + index * 0.08 : index * 0.1}s` }}
        >
          {letter}
        </span>
      ))}
    </p>
  )
}
