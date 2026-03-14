import { ApolloClient, InMemoryCache, createHttpLink, ApolloLink, Observable } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { ErrorLink } from '@apollo/client/link/error'
import { API_MODE_STORAGE_KEY, type ApiMode } from '@/contexts/ApiModeContext'
import { clearStoredAuthSession, getValidAccessToken, readStoredAuthSession, refreshStoredSession } from '@/lib/auth-session'
import { API_URL, GRAPHQL_ENDPOINT } from '@/lib/constants'
import { resolveDemoOperation } from '@/graphql/mockMiddleware'

const httpLink = createHttpLink({
  uri: `${API_URL}${GRAPHQL_ENDPOINT}`,
})

const PUBLIC_OPERATION_NAMES = new Set([
  'FranchiseManagerLogin',
  'FranchiseForgotPassword',
  'VerifyOtp',
  'FranchiseResetPassword',
])

function isUnauthenticatedError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false
  }

  const graphQLErrors = 'errors' in error && Array.isArray(error.errors)
    ? error.errors as Array<{ extensions?: { code?: string }; message?: string }>
    : []

  const hasGraphqlAuthError = graphQLErrors.some(
    (entry) =>
      entry?.extensions?.code === 'UNAUTHENTICATED' ||
      entry?.message === 'Unauthorized',
  )

  const networkError = error as {
    statusCode?: number
    status?: number
    result?: { status?: number }
  }

  const hasNetworkAuthError =
    networkError.statusCode === 401 ||
    networkError.status === 401 ||
    networkError.result?.status === 401

  return hasGraphqlAuthError || hasNetworkAuthError
}

const authLink = setContext(async (_, { headers }) => {
  const token = await getValidAccessToken()
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }
})

const authGateLink = new ApolloLink((operation, forward) => {
  const mode = (localStorage.getItem(API_MODE_STORAGE_KEY) === 'real' ? 'real' : 'demo') as ApiMode
  if (mode !== 'real') {
    return forward!(operation)
  }

  if (PUBLIC_OPERATION_NAMES.has(operation.operationName ?? '')) {
    return forward!(operation)
  }

  const { token, refreshToken } = readStoredAuthSession()
  if (!token && !refreshToken) {
    return new Observable((observer) => {
      observer.error(new Error('Authentication required'))
    })
  }

  return forward!(operation)
})

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  if (!isUnauthenticatedError(error)) {
    return
  }

  if (operation.getContext().authRetry) {
    clearStoredAuthSession()
    return
  }

  return new Observable((observer) => {
    let retrySubscription: { unsubscribe: () => void } | undefined

    void refreshStoredSession(true)
      .then((nextToken) => {
        if (!nextToken) {
          clearStoredAuthSession()
          observer.error(error)
          return
        }

        operation.setContext(({ headers = {} }) => ({
          authRetry: true,
          headers: {
            ...headers,
            authorization: `Bearer ${nextToken}`,
          },
        }))

        retrySubscription = forward(operation).subscribe({
          next: (result) => observer.next(result),
          error: (retryError) => {
            if (isUnauthenticatedError(retryError)) {
              clearStoredAuthSession()
            }
            observer.error(retryError)
          },
          complete: () => observer.complete(),
        })
      })
      .catch((refreshError) => {
        clearStoredAuthSession()
        observer.error(refreshError)
      })

    return () => retrySubscription?.unsubscribe()
  })
})

const modeResolverLink = new ApolloLink((operation, forward) => {
  const mode = (localStorage.getItem(API_MODE_STORAGE_KEY) === 'real' ? 'real' : 'demo') as ApiMode

  if (mode === 'real') {
    return forward!(operation)
  }

  let mockData: Record<string, unknown> | null = null
  try {
    mockData = resolveDemoOperation(operation.operationName ?? '', operation.variables ?? {})
  } catch (error) {
    return new Observable((observer) => {
      observer.error(error)
    })
  }
  if (!mockData) {
    return forward!(operation)
  }

  return new Observable((observer) => {
    observer.next({ data: mockData })
    observer.complete()
  })
})

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([modeResolverLink, errorLink, authGateLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
})
