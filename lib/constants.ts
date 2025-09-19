// Challenge types and their configurations
export const CHALLENGE_TYPES = {
  SOCIAL: 'social',
  DEFI: 'defi',
  NFT: 'nft',
  TRADING: 'trading',
  EDUCATION: 'education',
} as const

export const CHALLENGE_DIFFICULTIES = {
  EASY: 'Easy',
  MEDIUM: 'Medium',
  HARD: 'Hard',
} as const

// Token reward amounts by difficulty
export const REWARD_AMOUNTS = {
  [CHALLENGE_DIFFICULTIES.EASY]: 25,
  [CHALLENGE_DIFFICULTIES.MEDIUM]: 50,
  [CHALLENGE_DIFFICULTIES.HARD]: 100,
} as const

// Challenge duration in milliseconds
export const CHALLENGE_DURATION = 24 * 60 * 60 * 1000 // 24 hours

// API endpoints (for future implementation)
export const API_ENDPOINTS = {
  CHALLENGES: '/api/challenges',
  ATTEMPTS: '/api/attempts',
  LEADERBOARD: '/api/leaderboard',
  USER_STATS: '/api/user/stats',
  REWARDS: '/api/rewards',
} as const

// Social sharing configuration
export const SHARE_CONFIG = {
  TWITTER_INTENT_URL: 'https://twitter.com/intent/tweet',
  FARCASTER_SHARE_URL: 'https://warpcast.com/~/compose',
  DEFAULT_HASHTAGS: ['CryptoQuest', 'BaseChain', 'DeFi', 'Web3'],
} as const

// App configuration
export const APP_CONFIG = {
  NAME: 'CryptoQuest Daily',
  TAGLINE: 'Your daily dose of crypto discovery and token rewards',
  DESCRIPTION: 'A Base Wallet MiniApp that provides users with daily, crypto-themed scavenger hunt challenges to earn token prizes.',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@cryptoquest.app',
} as const

// Frame metadata
export const FRAME_METADATA = {
  VERSION: 'vNext',
  NAME: APP_CONFIG.NAME,
  ICON: '/icon-192x192.png',
  SPLASH_IMAGE: '/splash.png',
  SPLASH_BACKGROUND_COLOR: '#1e1b4b',
} as const

// Validation patterns
export const VALIDATION_PATTERNS = {
  TWITTER_URL: /^https?:\/\/(twitter\.com|x\.com)\/\w+\/status\/\d+/,
  ETHEREUM_ADDRESS: /^0x[a-fA-F0-9]{40}$/,
  TRANSACTION_HASH: /^0x[a-fA-F0-9]{64}$/,
  FID: /^\d+$/,
} as const

// Error messages
export const ERROR_MESSAGES = {
  INVALID_SUBMISSION: 'Invalid submission format. Please check your input.',
  CHALLENGE_EXPIRED: 'This challenge has expired. Check back tomorrow for a new one!',
  ALREADY_COMPLETED: 'You have already completed this challenge.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  AUTHENTICATION_REQUIRED: 'Please authenticate to participate in challenges.',
  INSUFFICIENT_PERMISSIONS: 'Insufficient permissions to perform this action.',
} as const

// Success messages
export const SUCCESS_MESSAGES = {
  CHALLENGE_COMPLETED: 'Congratulations! Challenge completed successfully!',
  TOKENS_AWARDED: 'Tokens have been awarded to your wallet!',
  PROGRESS_SHARED: 'Your progress has been shared successfully!',
  FRIEND_INVITED: 'Invitation sent! Your friend will receive bonus tokens when they join.',
} as const

// Local storage keys
export const STORAGE_KEYS = {
  USER_STATS: 'cryptoquest_user_stats',
  COMPLETED_CHALLENGES: 'cryptoquest_completed_challenges',
  SETTINGS: 'cryptoquest_settings',
  ONBOARDING_COMPLETED: 'cryptoquest_onboarding_completed',
} as const

// Animation durations (in milliseconds)
export const ANIMATION_DURATIONS = {
  FAST: 100,
  BASE: 200,
  SLOW: 300,
  EXTRA_SLOW: 500,
} as const

// Breakpoints for responsive design
export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
} as const

// Color palette
export const COLORS = {
  PRIMARY: 'hsl(240 80% 60%)',
  ACCENT: 'hsl(30 90% 60%)',
  BACKGROUND: 'hsl(240 10% 95%)',
  SURFACE: 'hsl(0 0% 100%)',
  TEXT_PRIMARY: 'hsl(240 10% 20%)',
  TEXT_SECONDARY: 'hsl(240 10% 40%)',
  SUCCESS: 'hsl(120 60% 50%)',
  WARNING: 'hsl(45 90% 60%)',
  ERROR: 'hsl(0 70% 60%)',
  INFO: 'hsl(200 80% 60%)',
} as const
