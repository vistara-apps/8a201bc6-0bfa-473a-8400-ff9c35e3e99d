import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format token amounts with proper commas and decimals
export function formatTokenAmount(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M`
  }
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`
  }
  return amount.toLocaleString()
}

// Format time remaining for challenges
export function formatTimeRemaining(expiry: Date): string {
  const now = new Date()
  const timeRemaining = expiry.getTime() - now.getTime()
  
  if (timeRemaining <= 0) {
    return 'Expired'
  }
  
  const hours = Math.floor(timeRemaining / (1000 * 60 * 60))
  const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60))
  
  if (hours > 24) {
    const days = Math.floor(hours / 24)
    return `${days}d ${hours % 24}h`
  }
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  
  return `${minutes}m`
}

// Generate challenge difficulty color
export function getDifficultyColor(difficulty: string): string {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'text-green-400'
    case 'medium':
      return 'text-yellow-400'
    case 'hard':
      return 'text-red-400'
    default:
      return 'text-blue-400'
  }
}

// Generate challenge type icon
export function getChallengeTypeIcon(type: string): string {
  switch (type.toLowerCase()) {
    case 'social':
      return '🐦'
    case 'defi':
      return '🏦'
    case 'nft':
      return '🎨'
    case 'trading':
      return '📈'
    case 'education':
      return '📚'
    default:
      return '🎯'
  }
}

// Validate submission format
export function validateSubmission(submission: string, challengeType: string): boolean {
  switch (challengeType) {
    case 'social':
      // Check if it's a valid URL (Twitter/X post)
      try {
        const url = new URL(submission)
        return url.hostname.includes('twitter.com') || url.hostname.includes('x.com')
      } catch {
        return false
      }
    case 'defi':
      // Check if it's a valid transaction hash or address
      return /^0x[a-fA-F0-9]{40,64}$/.test(submission)
    default:
      return submission.length > 0
  }
}

// Calculate user rank based on tokens earned
export function calculateRank(userTokens: number, allUserTokens: number[]): number {
  const sortedTokens = allUserTokens.sort((a, b) => b - a)
  return sortedTokens.indexOf(userTokens) + 1
}

// Generate share text for social media
export function generateShareText(tokensEarned: number, challengesCompleted: number): string {
  const messages = [
    `🎯 Just earned ${formatTokenAmount(tokensEarned)} tokens in CryptoQuest Daily! Join the hunt! 🪙`,
    `🏆 Completed ${challengesCompleted} crypto challenges and earned ${formatTokenAmount(tokensEarned)} tokens! 🚀`,
    `🔍 Daily crypto scavenger hunt complete! ${formatTokenAmount(tokensEarned)} tokens earned! Join me! 💎`,
  ]
  
  return messages[Math.floor(Math.random() * messages.length)]
}

// Debounce function for search and input handling
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Local storage helpers with error handling
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  },
  
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Failed to remove from localStorage:', error)
    }
  }
}
