import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react'

export type ApiMode = 'demo' | 'real'

interface ApiModeContextType {
  mode: ApiMode
  setMode: (mode: ApiMode) => void
  toggleMode: () => void
  isDemoMode: boolean
}

export const API_MODE_STORAGE_KEY = 'franchise_api_mode'

function getInitialMode(): ApiMode {
  const saved = localStorage.getItem(API_MODE_STORAGE_KEY)
  return saved === 'real' ? 'real' : 'demo'
}

export const ApiModeContext = createContext<ApiModeContextType | null>(null)

export function ApiModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ApiMode>(getInitialMode)

  const setMode = useCallback((nextMode: ApiMode) => {
    setModeState(nextMode)
    localStorage.setItem(API_MODE_STORAGE_KEY, nextMode)
  }, [])

  const toggleMode = useCallback(() => {
    setMode(mode === 'demo' ? 'real' : 'demo')
  }, [mode, setMode])

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggleMode,
      isDemoMode: mode === 'demo',
    }),
    [mode, setMode, toggleMode],
  )

  return (
    <ApiModeContext.Provider value={value}>
      {children}
    </ApiModeContext.Provider>
  )
}
