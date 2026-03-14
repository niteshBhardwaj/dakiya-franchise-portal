import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react'
import { apolloClient } from '@/graphql/client'
import {
  FRANCHISE_FORGOT_PASSWORD,
  FRANCHISE_MANAGER_LOGIN,
  FRANCHISE_LOGOUT,
  FRANCHISE_ME,
  FRANCHISE_RESET_PASSWORD,
  VERIFY_OTP,
} from '@/graphql/mutations/auth'
import {
  AUTH_USER_STORAGE_KEY,
  clearStoredAuthSession,
  persistAuthTokens,
  readStoredAuthSession,
  refreshStoredSession,
  subscribeToAuthSession,
} from '@/lib/auth-session'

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

export interface ForgotPasswordResult {
  token: string
  contactIdentifier: string | null
}

export interface AuthContextType {
  user: AuthUser | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (contactIdentifier: string, password: string) => Promise<void>
  forgotPassword: (identifier: string) => Promise<ForgotPasswordResult>
  verifyOtp: (token: string, code: string | number) => Promise<string>
  resetPassword: (token: string, password: string) => Promise<string>
  refreshMe: () => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)

function getInitialAuth(): {
  token: string | null
  refreshToken: string | null
  user: AuthUser | null
} {
  const { token, refreshToken, userJson } = readStoredAuthSession()
  if (!token || !refreshToken) {
    return { token: null, refreshToken: null, user: null }
  }

  let parsedUser: AuthUser | null = null
  if (userJson) {
    try {
      parsedUser = JSON.parse(userJson) as AuthUser
    } catch {
      localStorage.removeItem(AUTH_USER_STORAGE_KEY)
    }
  }

  return {
    token,
    refreshToken,
    user: parsedUser,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const initialAuth = getInitialAuth()
  const [user, setUser] = useState<AuthUser | null>(() => initialAuth.user)
  const [token, setToken] = useState<string | null>(() => initialAuth.token)
  const [refreshToken, setRefreshToken] = useState<string | null>(() => initialAuth.refreshToken)
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    const stored = readStoredAuthSession()
    return Boolean(stored.token || stored.refreshToken)
  })

  const persistUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser)
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(nextUser))
  }, [])

  const persistTokens = useCallback((nextToken: string, nextRefreshToken: string) => {
    setToken(nextToken)
    setRefreshToken(nextRefreshToken)
    persistAuthTokens(nextToken, nextRefreshToken)
  }, [])

  const clearAuth = useCallback(() => {
    setToken(null)
    setRefreshToken(null)
    setUser(null)
    clearStoredAuthSession()
  }, [])

  const syncTokensFromStorage = useCallback(() => {
    const stored = readStoredAuthSession()
    setToken(stored.token)
    setRefreshToken(stored.refreshToken)
    if (!stored.token) {
      setUser(null)
    }
  }, [])

  const refreshMe = useCallback(async () => {
    const response = await apolloClient.query<{ franchiseMe: AuthUser | null }>({
      query: FRANCHISE_ME,
      fetchPolicy: 'network-only',
    })
    if (!response.data?.franchiseMe) {
      throw new Error('Unable to fetch manager profile')
    }
    persistUser(response.data.franchiseMe)
  }, [persistUser])

  useEffect(() => {
    return subscribeToAuthSession(syncTokensFromStorage)
  }, [syncTokensFromStorage])

  useEffect(() => {
    let active = true

    const bootstrapSession = async () => {
      const stored = readStoredAuthSession()
      if (!stored.token && !stored.refreshToken) {
        if (active) {
          setIsLoading(false)
        }
        return
      }

      setIsLoading(true)
      try {
        const nextToken = await refreshStoredSession(true)
        if (!nextToken || !active) {
          return
        }

        syncTokensFromStorage()
        await refreshMe()
      } catch {
        if (active) {
          clearAuth()
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    void bootstrapSession()

    return () => {
      active = false
    }
  }, [clearAuth, refreshMe, syncTokensFromStorage])

  const login = useCallback(async (contactIdentifier: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await apolloClient.mutate<{
        franchiseManagerLogin: {
          authToken: string
          refreshToken: string
        }
      }>({
        mutation: FRANCHISE_MANAGER_LOGIN,
        variables: {
          request: { contactIdentifier, password },
        },
      })

      const result = response.data?.franchiseManagerLogin
      if (!result?.authToken || !result.refreshToken) {
        throw new Error('Invalid email or password')
      }

      persistTokens(result.authToken, result.refreshToken)
      await refreshMe()
    } catch (error) {
      clearAuth()
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [clearAuth, persistTokens, refreshMe])

  const forgotPassword = useCallback(async (identifier: string) => {
    const response = await apolloClient.mutate<{
      franchiseForgotPassword: ForgotPasswordResult
    }>({
      mutation: FRANCHISE_FORGOT_PASSWORD,
      variables: {
        request: { contactIdentifier: identifier },
      },
    })
    return {
      token: response.data?.franchiseForgotPassword?.token || '',
      contactIdentifier: response.data?.franchiseForgotPassword?.contactIdentifier || null,
    }
  }, [])

  const verifyOtp = useCallback(async (token: string, code: string | number) => {
    const parsedCode = typeof code === 'string' ? Number(code) : code
    if (!Number.isInteger(parsedCode)) {
      throw new Error('Please enter a valid 6-digit OTP')
    }

    const response = await apolloClient.mutate<{
      verifyOtp: { token: string }
    }>({
      mutation: VERIFY_OTP,
      variables: {
        request: { token, code: parsedCode },
      },
    })

    const verifiedToken = response.data?.verifyOtp?.token
    if (!verifiedToken) {
      throw new Error('Failed to verify OTP')
    }

    return verifiedToken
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

  const logout = useCallback(async () => {
    const currentRefreshToken = readStoredAuthSession().refreshToken ?? refreshToken

    try {
      if (currentRefreshToken) {
        await apolloClient.mutate<{
          franchiseLogout: { message: string }
        }>({
          mutation: FRANCHISE_LOGOUT,
          variables: {
            request: { refreshToken: currentRefreshToken },
          },
        })
      }
    } catch {
      // Clear local session even if the server revoke call fails.
    } finally {
      clearAuth()
      await apolloClient.clearStore().catch(() => undefined)
    }
  }, [clearAuth, refreshToken])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        isAuthenticated: !!token,
        isLoading,
        login,
        forgotPassword,
        verifyOtp,
        resetPassword,
        refreshMe,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
