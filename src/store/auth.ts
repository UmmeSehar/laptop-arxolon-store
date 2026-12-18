import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PublicUser } from "../types";

interface AuthState {
  user: PublicUser | null;
  set: (user: PublicUser | null) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      set: (user) => set({ user }),
    }),
    { name: "arxolon:auth" }
  )
);
