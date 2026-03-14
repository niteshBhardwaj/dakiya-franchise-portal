import { useContext } from 'react'
import { ThemeContext, type ThemeMode } from '@/contexts/ThemeContext'

interface ThemeHook {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  isDark: boolean
}

export function useTheme(): ThemeHook {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
