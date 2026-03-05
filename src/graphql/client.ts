import { ApolloClient, InMemoryCache, createHttpLink, ApolloLink } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { API_URL, GRAPHQL_ENDPOINT } from '@/lib/constants'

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

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
})
