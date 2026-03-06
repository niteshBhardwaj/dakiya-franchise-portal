import { useContext } from 'react'
import { ApiModeContext } from '@/contexts/ApiModeContext'

export function useApiMode() {
  const context = useContext(ApiModeContext)
  if (!context) {
    throw new Error('useApiMode must be used within an ApiModeProvider')
  }
  return context
}
