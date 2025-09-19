'use client'

import { Coins, TrendingUp, Gift, ExternalLink } from 'lucide-react'

interface RewardDisplayProps {
  variant: 'tokenAmount' | 'leaderboardLink'
  amount?: number
  subtitle?: string
}

export function RewardDisplay({ variant, amount, subtitle }: RewardDisplayProps) {
  if (variant === 'tokenAmount') {
    return (
      <div className="bg-gradient-to-r from-yellow-400/20 to-orange-500/20 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center token-glow">
            <Coins className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-yellow-400 text-2xl font-bold">
              {amount?.toLocaleString() || '0'}
            </div>
            <div className="text-purple-200 text-sm">{subtitle || 'Tokens'}</div>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-green-400 text-sm font-semibold">+15%</div>
              <div className="text-purple-300 text-xs">This week</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 text-sm font-semibold">Rank #42</div>
              <div className="text-purple-300 text-xs">Global</div>
            </div>
          </div>
          <TrendingUp className="w-5 h-5 text-green-400" />
        </div>
      </div>
    )
  }

  if (variant === 'leaderboardLink') {
    return (
      <button className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 transition-colors duration-200">
        <span className="text-sm">View All</span>
        <ExternalLink className="w-3 h-3" />
      </button>
    )
  }

  return null
}
