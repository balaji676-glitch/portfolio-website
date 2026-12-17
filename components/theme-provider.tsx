'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { defaultTheme, THEME_STORAGE_KEY, themeOrder, themes, type ThemeName } from '@/lib/themes'

type ThemeContextValue = {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(defaultTheme)

  useEffect(() => {
    const current = document.documentElement.dataset.theme as ThemeName | undefined
    if (current && themeOrder.includes(current)) setThemeState(current)
  }, [])

  const setTheme = useCallback((next: ThemeName) => {
    setThemeState(next)
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes[next].background)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {}
  }, [])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
