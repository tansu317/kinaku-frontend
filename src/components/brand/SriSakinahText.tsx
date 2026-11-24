const letters = 'Sri Sakinah'.split('')

type Props = {
  variant?: 'intro' | 'loading'
}

export function SriSakinahText({ variant = 'loading' }: Props) {
  const intro = variant === 'intro'

  return (
    <p className={intro ? 'intro-name' : 'brand-name'} aria-hidden="true">
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          style={{ animationDelay: `${intro ? 0.25 + index * 0.06 : index * 0.08}s` }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </p>
  )
}
