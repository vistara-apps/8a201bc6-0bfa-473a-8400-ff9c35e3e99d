'use client'

import { useMiniKit } from '@coinbase/minikit'
import { useAuthenticate } from '@coinbase/onchainkit/minikit'

interface AppShellProps {
  children: React.ReactNode
  variant?: 'default'
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const { context } = useMiniKit()
  const { user } = useAuthenticate()

  return (
    <div className="max-w-lg mx-auto min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <div className="relative">
        {children}
      </div>
      
      {/* Debug info in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white p-2 rounded text-xs max-w-xs">
          <div>Context: {context?.user?.displayName || 'None'}</div>
          <div>User: {user ? 'Authenticated' : 'Not authenticated'}</div>
        </div>
      )}
    </div>
  )
}
