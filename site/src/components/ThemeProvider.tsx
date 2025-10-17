import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Theme = 'dark' | 'light'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('theme') as Theme | null
  if (saved === 'dark' || saved === 'light') return saved
  const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefers ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('theme', theme)
    // sync CSS variables for light/dark without full CSS duplication
    const set = (k: string, v: string) => document.documentElement.style.setProperty(k, v)
    if (theme === 'light') {
      set('--bg', '#f5f7fb')
      set('--bg-elev-1', '#ffffff')
      set('--bg-elev-2', '#eef1f7')
      set('--text', '#0b0d12')
      set('--text-dim', '#384152')
      set('--muted', '#6b7382')
    } else {
      set('--bg', '#0a0b0d')
      set('--bg-elev-1', '#0f1115')
      set('--bg-elev-2', '#13161b')
      set('--text', '#e6e9ef')
      set('--text-dim', '#a8b2c1')
      set('--muted', '#5b6472')
    }
  }, [theme])

  const value = useMemo<ThemeContextValue>(() => ({
    theme,
    toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
