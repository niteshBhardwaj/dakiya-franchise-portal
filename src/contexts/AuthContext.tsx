import { createContext, useCallback, useState, type ReactNode } from 'react'
import { apolloClient } from '@/graphql/client'
import {
  FRANCHISE_FORGOT_PASSWORD,
  FRANCHISE_MANAGER_LOGIN,
  FRANCHISE_ME,
  FRANCHISE_RESET_PASSWORD,
} from '@/graphql/mutations/auth'

interface AuthFranchise {
  id: string
  name: string
  code: string
  status: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
  phone: string | null
  isActive: boolean
  franchiseId: string
  franchise: AuthFranchise | null
}

export interface AuthContextType {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  forgotPassword: (identifier: string) => Promise<string>
  resetPassword: (token: string, password: string) => Promise<string>
  refreshMe: () => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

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
  const [isLoading, setIsLoading] = useState(false)

  const persistAuth = useCallback((nextToken: string, nextUser: AuthUser) => {
    setToken(nextToken)
    setUser(nextUser)
    localStorage.setItem('franchise_token', nextToken)
    localStorage.setItem('franchise_user', JSON.stringify(nextUser))
  }, [])

  const refreshMe = useCallback(async () => {
    const response = await apolloClient.query<{ franchiseMe: AuthUser | null }>({
      query: FRANCHISE_ME,
      fetchPolicy: 'network-only',
    })
    if (!response.data?.franchiseMe) {
      throw new Error('Unable to fetch manager profile')
    }
    setUser(response.data.franchiseMe)
    localStorage.setItem('franchise_user', JSON.stringify(response.data.franchiseMe))
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await apolloClient.mutate<{
        franchiseManagerLogin: {
          token: string
          manager: AuthUser
        }
      }>({
        mutation: FRANCHISE_MANAGER_LOGIN,
        variables: {
          request: { email, password },
        },
      })

      const result = response.data?.franchiseManagerLogin
      if (!result?.token || !result.manager) {
        throw new Error('Invalid email or password')
      }

      persistAuth(result.token, result.manager)
    } finally {
      setIsLoading(false)
    }
  }, [persistAuth])

  const forgotPassword = useCallback(async (identifier: string) => {
    const response = await apolloClient.mutate<{
      franchiseForgotPassword: { message: string }
    }>({
      mutation: FRANCHISE_FORGOT_PASSWORD,
      variables: {
        request: { identifier },
      },
    })
    return response.data?.franchiseForgotPassword?.message || 'If an account exists, OTP has been sent.'
  }, [])

  const resetPassword = useCallback(async (resetToken: string, password: string) => {
    const response = await apolloClient.mutate<{
      franchiseResetPassword: { message: string }
    }>({
      mutation: FRANCHISE_RESET_PASSWORD,
      variables: {
        request: { token: resetToken, password },
      },
    })
    return response.data?.franchiseResetPassword?.message || 'Password updated successfully'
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
        forgotPassword,
        resetPassword,
        refreshMe,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
