import { API_MODE_STORAGE_KEY, type ApiMode } from '@/contexts/ApiModeContext'
import { API_URL } from '@/lib/constants'

export const AUTH_TOKEN_STORAGE_KEY = 'franchise_token'
export const REFRESH_TOKEN_STORAGE_KEY = 'franchise_refresh_token'
export const AUTH_USER_STORAGE_KEY = 'franchise_user'
export const AUTH_ACTOR_TYPE_STORAGE_KEY = 'franchise_actor_type'

const FRANCHISE_ACTOR_TYPE = 'FRANCHISE_MANAGER'
const AUTH_SESSION_EVENT = 'franchise-auth-session-change'
const TOKEN_EXPIRY_BUFFER_MS = 60_000
const DEMO_AUTH_TOKEN = 'mock-jwt-token-franchise-manager'
const DEMO_REFRESH_TOKEN = 'mock-refresh-token-franchise-manager'

interface RefreshTokenResponse {
  accessToken: string
  refreshToken: string
}

interface DecodedJwtPayload {
  exp?: number
}

interface StoredAuthSession {
  token: string | null
  refreshToken: string | null
  userJson: string | null
}

let refreshPromise: Promise<string | null> | null = null

function getApiMode(): ApiMode {
  return localStorage.getItem(API_MODE_STORAGE_KEY) === 'real' ? 'real' : 'demo'
}

function dispatchAuthSessionChange() {
  window.dispatchEvent(new Event(AUTH_SESSION_EVENT))
}

function decodeJwtPayload(token: string): DecodedJwtPayload | null {
  try {
    const payload = token.split('.')[1]
    if (!payload) {
      return null
    }

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(normalized)) as DecodedJwtPayload
  } catch {
    return null
  }
}

async function requestRefreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
  if (getApiMode() === 'demo') {
    return {
      accessToken: DEMO_AUTH_TOKEN,
      refreshToken: DEMO_REFRESH_TOKEN,
    }
  }

  const response = await fetch(`${API_URL}/auth/refresh-token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  })

  if (!response.ok) {
    throw new Error('Failed to refresh session')
  }

  const payload = (await response.json()) as Partial<RefreshTokenResponse>
  if (!payload.accessToken || !payload.refreshToken) {
    throw new Error('Invalid refresh response')
  }

  return {
    accessToken: payload.accessToken,
    refreshToken: payload.refreshToken,
  }
}

export function readStoredAuthSession(): StoredAuthSession {
  return {
    token: localStorage.getItem(AUTH_TOKEN_STORAGE_KEY),
    refreshToken: localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY),
    userJson: localStorage.getItem(AUTH_USER_STORAGE_KEY),
  }
}

export function persistAuthTokens(token: string, refreshToken: string) {
  localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken)
  localStorage.setItem(AUTH_ACTOR_TYPE_STORAGE_KEY, FRANCHISE_ACTOR_TYPE)
  dispatchAuthSessionChange()
}

export function clearStoredAuthSession() {
  localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
  localStorage.removeItem(AUTH_USER_STORAGE_KEY)
  localStorage.removeItem(AUTH_ACTOR_TYPE_STORAGE_KEY)
  dispatchAuthSessionChange()
}

export function subscribeToAuthSession(listener: () => void) {
  window.addEventListener(AUTH_SESSION_EVENT, listener)
  return () => window.removeEventListener(AUTH_SESSION_EVENT, listener)
}

export function isAccessTokenExpired(token: string): boolean {
  const payload = decodeJwtPayload(token)
  if (!payload?.exp) {
    return true
  }

  return Date.now() >= payload.exp * 1000 - TOKEN_EXPIRY_BUFFER_MS
}

export async function refreshStoredSession(force = false): Promise<string | null> {
  const { token, refreshToken } = readStoredAuthSession()

  if (!refreshToken) {
    clearStoredAuthSession()
    return null
  }

  if (!force && token && !isAccessTokenExpired(token)) {
    return token
  }

  if (refreshPromise) {
    return refreshPromise
  }

  refreshPromise = requestRefreshToken(refreshToken)
    .then(({ accessToken, refreshToken: nextRefreshToken }) => {
      persistAuthTokens(accessToken, nextRefreshToken)
      return accessToken
    })
    .catch((error) => {
      clearStoredAuthSession()
      throw error
    })
    .finally(() => {
      refreshPromise = null
    })

  return refreshPromise
}

export async function getValidAccessToken(): Promise<string | null> {
  const { token, refreshToken } = readStoredAuthSession()

  if (!token) {
    return refreshToken ? refreshStoredSession(true) : null
  }

  if (isAccessTokenExpired(token)) {
    return refreshStoredSession(true)
  }

  return token
}
