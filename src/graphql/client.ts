import { ApolloClient, InMemoryCache, createHttpLink, ApolloLink, Observable } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { API_MODE_STORAGE_KEY, type ApiMode } from '@/contexts/ApiModeContext'
import { API_URL, GRAPHQL_ENDPOINT } from '@/lib/constants'
import { resolveDemoOperation } from '@/graphql/mockMiddleware'

const httpLink = createHttpLink({
  uri: `${API_URL}${GRAPHQL_ENDPOINT}`,
})

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('franchise_token')
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
      'x-is-admin': 'true',
    },
  }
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
  link: ApolloLink.from([modeResolverLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
})
