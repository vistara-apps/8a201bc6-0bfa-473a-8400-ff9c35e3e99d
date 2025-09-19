# CryptoQuest Daily

A Base MiniApp that provides users with daily, crypto-themed scavenger hunt challenges to earn token prizes.

## Features

- **Daily Crypto Scavenger Hunt**: New crypto-themed challenges every day
- **Token Prize Distribution**: Automated token rewards for completed challenges
- **Social Sharing & Invites**: Farcaster integration for sharing progress
- **In-Frame Actions**: Seamless interaction within Farcaster feeds
- **Leaderboard**: Compete with other crypto hunters
- **Mobile-First Design**: Optimized for mobile Base Wallet experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet Integration**: MiniKit + OnchainKit
- **Social**: Farcaster Frame integration
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cryptoquest-daily.git
   cd cryptoquest-daily
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `NEXT_PUBLIC_URL`: Your app's URL

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   ├── loading.tsx        # Loading UI
│   └── error.tsx          # Error boundary
├── components/            # React components
│   ├── AppShell.tsx       # Main app wrapper
│   ├── ChallengeCard.tsx  # Challenge display component
│   ├── RewardDisplay.tsx  # Rewards and stats display
│   └── SocialShareButton.tsx # Social sharing functionality
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── constants.ts       # App constants
└── public/               # Static assets
    └── manifest.json     # Frame manifest
```

## Core Components

### AppShell
Main application wrapper that provides:
- MiniKit context integration
- Authentication state management
- Mobile-optimized layout

### ChallengeCard
Displays daily challenges with:
- Challenge details and criteria
- Time remaining countdown
- Submission interface
- Reward information

### RewardDisplay
Shows user rewards and stats:
- Token balance display
- Leaderboard integration
- Progress tracking

### SocialShareButton
Enables social sharing:
- Farcaster integration
- Progress sharing
- Friend invitations

## Data Model

### User
- `fid`: Farcaster ID
- `displayName`: User's display name
- `profilePictureUrl`: Profile picture
- `joinedAt`: Registration date
- `tokensEarned`: Total tokens earned

### Challenge
- `challengeId`: Unique identifier
- `type`: Challenge category (social, defi, nft, etc.)
- `description`: Challenge description
- `criteria`: Completion criteria
- `rewardTokenAmount`: Token reward
- `expiry`: Challenge expiration

### Attempt
- `attemptId`: Unique identifier
- `fid`: User's Farcaster ID
- `challengeId`: Associated challenge
- `submission`: User's submission
- `status`: Attempt status (pending, approved, rejected)

## Challenge Types

1. **Social**: Find specific posts on X/Twitter
2. **DeFi**: Interact with DeFi protocols
3. **NFT**: Discover NFT collections
4. **Trading**: Analyze trading data
5. **Education**: Learn about crypto concepts

## Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy automatically on push to main branch**

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_ONCHAINKIT_API_KEY` | OnchainKit API key for Base integration | Yes |
| `NEXT_PUBLIC_URL` | Your app's public URL | Yes |
| `DATABASE_URL` | Database connection string | No* |
| `JWT_SECRET` | Secret for JWT token signing | No* |
| `WEBHOOK_SECRET` | Secret for webhook verification | No* |

*Required for full functionality in production

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@cryptoquest.app or join our [Discord community](https://discord.gg/cryptoquest).

## Roadmap

- [ ] Backend API implementation
- [ ] Smart contract for token distribution
- [ ] Advanced challenge types
- [ ] NFT rewards
- [ ] DAO governance
- [ ] Mobile app (React Native)

---

Built with ❤️ for the Base ecosystem
