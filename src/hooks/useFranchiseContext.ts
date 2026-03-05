import { useContext } from 'react'
import { FranchiseContext } from '@/contexts/FranchiseContext'

export function useFranchiseContext() {
  const context = useContext(FranchiseContext)
  if (!context) {
    throw new Error('useFranchiseContext must be used within a FranchiseProvider')
  }
  return context
}
