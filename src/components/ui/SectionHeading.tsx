export function SectionHeading({
  kicker,
  title,
  intro,
}: {
  kicker?: string
  title: string
  intro?: string
}) {
  return (
    <div className="max-w-3xl">
      {kicker ? <p className="text-sm font-semibold text-accent">{kicker}</p> : null}
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-7 text-muted">{intro}</p> : null}
    </div>
  )
}
