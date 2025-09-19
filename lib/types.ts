// User types
export interface User {
  fid: string
  displayName: string
  profilePictureUrl?: string
  joinedAt: Date
  tokensEarned: number
}

// Challenge types
export interface Challenge {
  challengeId: string
  type: 'social' | 'defi' | 'nft' | 'trading' | 'education'
  title: string
  description: string
  criteria: string
  rewardTokenAmount: number
  expiry: Date
  difficulty?: 'Easy' | 'Medium' | 'Hard'
  status: 'active' | 'completed' | 'expired'
}

// Attempt types
export interface Attempt {
  attemptId: string
  fid: string
  challengeId: string
  submission: string
  timestamp: Date
  status: 'pending' | 'approved' | 'rejected'
}

// Completed Challenge types
export interface CompletedChallenge {
  fid: string
  challengeId: string
  completionTimestamp: Date
  tokensAwarded: number
}

// API Response types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  error?: string
}

// Leaderboard types
export interface LeaderboardEntry {
  fid: string
  displayName: string
  profilePictureUrl?: string
  tokensEarned: number
  challengesCompleted: number
  rank: number
}

// User Stats types
export interface UserStats {
  tokensEarned: number
  challengesCompleted: number
  currentStreak: number
  longestStreak: number
  rank: number
  weeklyGrowth: number
}

// Social Share types
export interface ShareData {
  title: string
  text: string
  url: string
  challengeId?: string
  tokensEarned?: number
}

// Frame Context types (from MiniKit)
export interface FrameContext {
  user?: {
    fid: string
    displayName: string
    profilePictureUrl?: string
  }
  client?: {
    name: string
    version: string
  }
}
