'use client'

import { Trophy, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center mb-4 mx-auto">
          <Trophy className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-white text-xl font-bold mb-2">
          Oops! Quest Interrupted
        </h2>
        <p className="text-purple-200 text-sm mb-6">
          Something went wrong while loading your crypto quest. Don't worry, your progress is safe!
        </p>
        <button
          onClick={reset}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 mx-auto hover:from-yellow-500 hover:to-orange-600 transition-all duration-200"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        {error.digest && (
          <p className="text-purple-300 text-xs mt-4">
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </div>
  )
}
