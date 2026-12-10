export type Role = 'super_admin' | 'puskesmas_admin'

export type AuthUser = {
  id: number
  name: string
  email: string
  role: Role
  puskesmas_id: number | null
  puskesmas_name: string | null
}

export type Article = {
  slug: string
  title: string
  category: string
  excerpt: string
  body: string
  image?: string
  published_at: string | null
}

export type EducationPage = {
  slug: string
  title: string
  kicker: string
  summary: string
  sections: { heading: string; body: string }[]
}

export type Testimonial = {
  name: string
  role: string
  quote: string
}

export type AssessmentInstrument = {
  slug: string
  title: string
  description: string
  questions: { id: number; prompt: string }[]
}

export type AssessmentResult = {
  id: number
  instrument: string
  patient_name: string | null
  patient_code: string | null
  yes_count: number
  band: string
  explanation: string
  recommendation: string | null
  created_at: string
}

export type Puskesmas = {
  id: number
  name: string
  code: string
  is_active: boolean
}

export type ApiList<T> = {
  data: T[]
}
