import { createContext, useState, type ReactNode } from 'react'

export interface Franchise {
  id: string
  name: string
  code: string
  hubId: string
  hubName: string
  city: string
  state: string
  maxDailyCapacity: number
  alertThresholdPct: number
  bypassThresholdPct: number
  isActive: boolean
}

interface FranchiseContextType {
  franchise: Franchise | null
  setFranchise: (franchise: Franchise) => void
}

export const FranchiseContext = createContext<FranchiseContextType>({
  franchise: null,
  setFranchise: () => {},
})

// Mock franchise for development
const MOCK_FRANCHISE: Franchise = {
  id: 'fr_001',
  name: 'Delhi North Hub',
  code: 'DEL-N-001',
  hubId: 'hub_001',
  hubName: 'Delhi North Sorting Center',
  city: 'New Delhi',
  state: 'Delhi',
  maxDailyCapacity: 500,
  alertThresholdPct: 80,
  bypassThresholdPct: 95,
  isActive: true,
}

export function FranchiseProvider({ children }: { children: ReactNode }) {
  const [franchise, setFranchise] = useState<Franchise | null>(MOCK_FRANCHISE)

  return (
    <FranchiseContext.Provider value={{ franchise, setFranchise }}>
      {children}
    </FranchiseContext.Provider>
  )
}
