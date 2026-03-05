import { createContext, useCallback, useState, type ReactNode } from 'react'

export interface AuthUser {
  id: string
  name: string
  email: string
  phone: string
  role: string
  franchiseId: string
}

export interface AuthContextType {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (phone: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

async function mockLogin(phone: string, password: string): Promise<{ token: string; user: AuthUser }> {
  void password
  await new Promise((r) => setTimeout(r, 800))
  if (phone === 'demo' || phone === '9999999999') {
    return {
      token: 'mock-jwt-token-franchise-manager',
      user: {
        id: 'mgr_001',
        name: 'Rajesh Kumar',
        email: 'rajesh@dakiya.com',
        phone: '9999999999',
        role: 'FRANCHISE_MANAGER',
        franchiseId: 'fr_001',
      },
    }
  }
  throw new Error('Invalid credentials')
}

function getInitialAuth(): { token: string | null; user: AuthUser | null } {
  const savedToken = localStorage.getItem('franchise_token')
  const savedUser = localStorage.getItem('franchise_user')
  if (savedToken && savedUser) {
    return { token: savedToken, user: JSON.parse(savedUser) }
  }
  return { token: null, user: null }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => getInitialAuth().user)
  const [token, setToken] = useState<string | null>(() => getInitialAuth().token)
  const [isLoading] = useState(false)

  const login = useCallback(async (phone: string, password: string) => {
    const result = await mockLogin(phone, password)
    setToken(result.token)
    setUser(result.user)
    localStorage.setItem('franchise_token', result.token)
    localStorage.setItem('franchise_user', JSON.stringify(result.user))
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('franchise_token')
    localStorage.removeItem('franchise_user')
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
