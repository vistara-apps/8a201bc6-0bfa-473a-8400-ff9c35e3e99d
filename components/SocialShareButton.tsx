'use client'

import { Share2, Users, Trophy, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface SocialShareButtonProps {
  variant: 'default'
}

export function SocialShareButton({ variant }: SocialShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false)

  const handleShare = async () => {
    setIsSharing(true)
    
    try {
      // Simulate sharing to Farcaster
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In a real implementation, this would integrate with Farcaster's sharing API
      const shareText = "🎯 Just completed today's CryptoQuest challenge! Join me in the daily crypto scavenger hunt and earn tokens! 🪙"
      const shareUrl = window.location.href
      
      if (navigator.share) {
        await navigator.share({
          title: 'CryptoQuest Daily',
          text: shareText,
          url: shareUrl,
        })
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
        alert('Share link copied to clipboard!')
      }
    } catch (error) {
      console.error('Error sharing:', error)
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <button
      onClick={handleShare}
      disabled={isSharing}
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isSharing ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Sharing...</span>
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" />
          <span>Share Progress</span>
          <Sparkles className="w-4 h-4" />
        </>
      )}
    </button>
  )
}
