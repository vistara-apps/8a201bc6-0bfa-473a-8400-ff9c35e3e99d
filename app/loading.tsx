export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-4 mx-auto animate-bounce-slow">
          <div className="w-8 h-8 bg-yellow-600 rounded-lg"></div>
        </div>
        <div className="text-white text-lg font-semibold mb-2">Loading CryptoQuest</div>
        <div className="text-purple-200 text-sm">Preparing your daily challenge...</div>
        <div className="mt-4 flex space-x-1 justify-center">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  )
}
