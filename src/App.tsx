import { RouterProvider } from '@tanstack/react-router'
import { ApolloProvider } from '@apollo/client/react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/contexts/AuthContext'
import { FranchiseProvider } from '@/contexts/FranchiseContext'
import { ApiModeProvider } from '@/contexts/ApiModeContext'
import { TooltipProvider } from '@/components/ui/tooltip'
import { apolloClient } from '@/graphql/client'
import { router } from '@/router'

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ApiModeProvider>
        <AuthProvider>
          <FranchiseProvider>
            <TooltipProvider>
              <RouterProvider router={router} />
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: { fontSize: '14px' },
                }}
              />
            </TooltipProvider>
          </FranchiseProvider>
        </AuthProvider>
      </ApiModeProvider>
    </ApolloProvider>
  )
}

export default App
