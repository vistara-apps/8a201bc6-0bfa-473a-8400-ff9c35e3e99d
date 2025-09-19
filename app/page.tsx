import { AppShell } from '../components/AppShell'
import { ChallengeCard } from '../components/ChallengeCard'
import { RewardDisplay } from '../components/RewardDisplay'
import { SocialShareButton } from '../components/SocialShareButton'
import { Trophy, Coins, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  // Mock data for demonstration
  const dailyChallenge = {
    id: '1',
    type: 'social',
    title: 'Find a DeFi post on X',
    description: 'Find a post mentioning "DeFi" on X that has over 100 likes',
    criteria: 'Post must mention DeFi and have >100 likes',
    rewardTokenAmount: 50,
    expiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
    status: 'active' as const,
    difficulty: 'Easy'
  }

  const userStats = {
    tokensEarned: 1250,
    challengesCompleted: 15,
    currentStreak: 7,
    rank: 42
  }

  const leaderboard = [
    { fid: '1', displayName: 'CryptoHunter', tokensEarned: 2500, profilePictureUrl: '/avatar1.png' },
    { fid: '2', displayName: 'DeFiExplorer', tokensEarned: 2100, profilePictureUrl: '/avatar2.png' },
    { fid: '3', displayName: 'TokenSeeker', tokensEarned: 1800, profilePictureUrl: '/avatar3.png' },
  ]

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
        {/* Header */}
        <div className="px-4 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-800" />
              </div>
              <div>
                <h1 className="text-white text-xl font-bold">CryptoQuest Daily</h1>
                <p className="text-purple-200 text-sm">Daily crypto discovery</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-yellow-400">
                <Coins className="w-4 h-4" />
                <span className="font-semibold">{userStats.tokensEarned.toLocaleString()}</span>
              </div>
              <p className="text-purple-200 text-xs">Tokens earned</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
              <div className="text-yellow-400 text-lg font-bold">{userStats.challengesCompleted}</div>
              <div className="text-purple-200 text-xs">Completed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
              <div className="text-blue-400 text-lg font-bold">{userStats.currentStreak}</div>
              <div className="text-purple-200 text-xs">Day Streak</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
              <div className="text-green-400 text-lg font-bold">#{userStats.rank}</div>
              <div className="text-purple-200 text-xs">Rank</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 pb-6">
          {/* Daily Challenge */}
          <div className="mb-6">
            <h2 className="text-white text-lg font-semibold mb-3">Today's Challenge</h2>
            <ChallengeCard challenge={dailyChallenge} variant="active" />
          </div>

          {/* Rewards Section */}
          <div className="mb-6">
            <h2 className="text-white text-lg font-semibold mb-3">Your Rewards</h2>
            <RewardDisplay 
              variant="tokenAmount" 
              amount={userStats.tokensEarned}
              subtitle="Total tokens earned"
            />
          </div>

          {/* Leaderboard Preview */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-white text-lg font-semibold">Top Hunters</h2>
              <RewardDisplay variant="leaderboardLink" />
            </div>
            <div className="space-y-2">
              {leaderboard.map((user, index) => (
                <div key={user.fid} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{user.displayName}</div>
                    <div className="text-purple-200 text-sm flex items-center">
                      <Coins className="w-3 h-3 mr-1" />
                      {user.tokensEarned.toLocaleString()} tokens
                    </div>
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Social Actions */}
          <div className="space-y-3">
            <SocialShareButton variant="default" />
            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-purple-700 hover:to-pink-700 transition-all duration-200">
              <Users className="w-5 h-5" />
              <span>Invite Friends</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
