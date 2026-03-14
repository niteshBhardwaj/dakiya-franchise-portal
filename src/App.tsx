import { RouterProvider } from '@tanstack/react-router'
import { ApolloProvider } from '@apollo/client/react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/contexts/AuthContext'
import { FranchiseProvider } from '@/contexts/FranchiseContext'
import { ApiModeProvider } from '@/contexts/ApiModeContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { TooltipProvider } from '@/components/ui/tooltip'
import { apolloClient } from '@/graphql/client'
import { useTheme } from '@/hooks/useTheme'
import { router } from '@/router'

function AppContent() {
  const { isDark } = useTheme()

  return (
    <ApiModeProvider>
      <AuthProvider>
        <FranchiseProvider>
          <TooltipProvider>
            <RouterProvider router={router} />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  fontSize: '14px',
                  background: isDark ? '#111827' : '#ffffff',
                  color: isDark ? '#e5e7eb' : '#0f172a',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.18)'}`,
                  boxShadow: isDark
                    ? '0 16px 48px rgba(2,6,23,0.34)'
                    : '0 16px 48px rgba(15,23,42,0.08)',
                },
              }}
            />
          </TooltipProvider>
        </FranchiseProvider>
      </AuthProvider>
    </ApiModeProvider>
  )
}

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </ApolloProvider>
  )
}

export default App
