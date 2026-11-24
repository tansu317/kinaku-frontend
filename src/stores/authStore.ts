import { create } from 'zustand'
import type { AuthUser } from '../types/models.ts'

type AuthState = {
  user: AuthUser | null
  ready: boolean
  setUser: (user: AuthUser | null) => void
  setReady: (ready: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  ready: false,
  setUser: (user) => set({ user }),
  setReady: (ready) => set({ ready }),
}))
