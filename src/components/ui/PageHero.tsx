import type { ReactNode } from 'react'
import { Container } from './Container.tsx'

type Props = {
  kicker?: string
  title: string
  intro?: ReactNode
  image?: string
  imagePosition?: string
  children?: ReactNode
}

export function PageHero({ kicker, title, intro, image = '/brand/walk-field.jpg', imagePosition = 'center', children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      <img
        src={image}
        alt=""
        className="hero-photo absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f3d2a]/95 via-[#14532d]/80 to-[#0d2f4a]/40" />
      <span className="leaf-shape float-slow -left-6 top-10 h-24 w-24 opacity-60" />
      <span className="leaf-shape float-slower right-10 top-6 hidden h-16 w-16 opacity-50 sm:block" />
      <Container className="relative pb-20 pt-14 sm:pb-24 sm:pt-20">
        {kicker ? (
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            {kicker}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {intro ? <div className="mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">{intro}</div> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
      <svg className="page-wave text-white" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 48h1440V20c-160 18-320 26-480 18S640 6 480 4 160 18 0 30z" />
      </svg>
    </section>
  )
}
