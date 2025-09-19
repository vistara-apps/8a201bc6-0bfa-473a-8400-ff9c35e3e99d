'use client'

import { Clock, Trophy, Target, Zap } from 'lucide-react'
import { useState } from 'react'

interface Challenge {
  id: string
  type: string
  title: string
  description: string
  criteria: string
  rewardTokenAmount: number
  expiry: Date
  status: 'active' | 'completed'
  difficulty?: string
}

interface ChallengeCardProps {
  challenge: Challenge
  variant: 'active' | 'completed'
}

export function ChallengeCard({ challenge, variant }: ChallengeCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    // Handle submission logic here
  }

  const timeRemaining = Math.max(0, challenge.expiry.getTime() - Date.now())
  const hoursRemaining = Math.floor(timeRemaining / (1000 * 60 * 60))
  const minutesRemaining = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60))

  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-green-400'
      case 'medium': return 'text-yellow-400'
      case 'hard': return 'text-red-400'
      default: return 'text-blue-400'
    }
  }

  return (
    <div className={`challenge-card bg-white/10 backdrop-blur-sm rounded-xl p-4 ${
      variant === 'completed' ? 'opacity-75' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <Target className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">{challenge.title}</h3>
            {challenge.difficulty && (
              <span className={`text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                {challenge.difficulty}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-1 text-yellow-400">
          <Trophy className="w-4 h-4" />
          <span className="font-semibold text-sm">{challenge.rewardTokenAmount}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-purple-200 text-sm mb-4">{challenge.description}</p>

      {/* Time Remaining */}
      <div className="flex items-center space-x-2 mb-4">
        <Clock className="w-4 h-4 text-purple-300" />
        <span className="text-purple-200 text-xs">
          {hoursRemaining}h {minutesRemaining}m remaining
        </span>
      </div>

      {/* Details Toggle */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-blue-400 text-xs mb-3 hover:text-blue-300 transition-colors duration-200"
      >
        {showDetails ? 'Hide details' : 'Show details'}
      </button>

      {/* Expandable Details */}
      {showDetails && (
        <div className="bg-white/5 rounded-lg p-3 mb-4">
          <h4 className="text-white text-xs font-medium mb-1">Criteria:</h4>
          <p className="text-purple-200 text-xs">{challenge.criteria}</p>
        </div>
      )}

      {/* Action Button */}
      {variant === 'active' ? (
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-yellow-500 hover:to-orange-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Start Quest</span>
            </>
          )}
        </button>
      ) : (
        <div className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2">
          <Trophy className="w-4 h-4" />
          <span>Completed!</span>
        </div>
      )}
    </div>
  )
}
