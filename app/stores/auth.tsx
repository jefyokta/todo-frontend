import { create } from "zustand"
import type { User } from "~/types"

type AuthState = {
  accessToken: string | null
  setUser: (t: string | null, u: User | null) => void
  clear: () => void
  user: User | null
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,

  setUser(token, user) {
    set({ accessToken: token, user: user })
  },

  clear() {
    set({ accessToken: null })
  }
}))
