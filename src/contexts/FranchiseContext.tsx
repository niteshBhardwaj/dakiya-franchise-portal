import { createContext, useMemo, useState, type ReactNode } from 'react'
import { useQuery } from '@apollo/client/react'
import { GET_FRANCHISE_BY_ID } from '@/graphql/queries/dashboard'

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

const DEFAULT_FRANCHISE: Franchise = {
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

interface FranchiseResponse {
  getFranchiseById: {
    id: string
    name: string
    code: string
    status: string
    maxDailyCapacity: number
    alertThresholdPct: number
    bypassThresholdPct: number
  }
}

export function FranchiseProvider({ children }: { children: ReactNode }) {
  const [manualFranchise, setManualFranchise] = useState<Franchise | null>(null)
  const savedUser = localStorage.getItem('franchise_user')
  const parsedUser = savedUser ? (JSON.parse(savedUser) as { franchiseId?: string }) : null
  const franchiseId = parsedUser?.franchiseId || DEFAULT_FRANCHISE.id
  const { data } = useQuery<FranchiseResponse>(GET_FRANCHISE_BY_ID, {
    variables: { request: { id: franchiseId } },
  })

  const queryFranchise = useMemo(() => {
    if (!data?.getFranchiseById) return null
    const f = data.getFranchiseById
    return {
      id: f.id,
      name: f.name,
      code: f.code,
      hubId: `${f.id}_hub`,
      hubName: `${f.name} Hub`,
      city: DEFAULT_FRANCHISE.city,
      state: DEFAULT_FRANCHISE.state,
      maxDailyCapacity: f.maxDailyCapacity,
      alertThresholdPct: f.alertThresholdPct,
      bypassThresholdPct: f.bypassThresholdPct,
      isActive: f.status === 'ACTIVE',
    }
  }, [data])

  const franchise = manualFranchise ?? queryFranchise ?? DEFAULT_FRANCHISE

  const value = useMemo(() => ({ franchise, setFranchise: setManualFranchise }), [franchise])

  return (
    <FranchiseContext.Provider value={value}>
      {children}
    </FranchiseContext.Provider>
  )
}
