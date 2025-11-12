"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

type Locale = "es" | "en"

interface LocaleStore {
  locale: Locale
  setLocale: (locale: Locale) => void
}

export const useLocale = create<LocaleStore>()(
  persist(
    (set) => ({
      locale: "es",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: "catalog-locale",
    },
  ),
)
