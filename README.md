# AnonySphere - Decentralized Social Hub for Web3 Insiders

A decentralized social platform built on Base that enables Web3 insiders to connect, monetize, and collaborate anonymously with real-time cross-lingual communication.

## Features

- **Anonymized User Profiles**: Verified wallet-based profiles without revealing personal identity
- **Creator Monetization Tools**: Subscription-based content monetization for creators
- **Cross-Lingual Communication**: Automatic translation for global Web3 community interaction
- **Transparent Revenue Sharing**: Automatic distribution of platform revenue to active contributors
- **Web3 Insider Network Discovery**: Find and connect with verified Web3 professionals

## Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Blockchain**: Base (Ethereum L2) with MiniKit integration
- **Wallet Integration**: OnchainKit for seamless wallet connections
- **UI Components**: Custom components with Lucide React icons
- **Styling**: Tailwind CSS with custom design system

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Base wallet (for testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/anonysphere.git
cd anonysphere
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your OnchainKit API key to `.env.local`:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page with network visualization
│   ├── loading.tsx        # Loading UI
│   ├── error.tsx          # Error boundary
│   ├── globals.css        # Global styles and Tailwind
│   └── providers.tsx      # MiniKit and OnchainKit providers
├── components/            # Reusable UI components
│   ├── AppShell.tsx       # Main app layout
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── UserList.tsx       # User list component
│   ├── UserProfileCard.tsx # User profile cards
│   ├── NetworkVisualization.tsx # Interactive network graph
│   ├── PostCard.tsx       # Social post component
│   └── ConnectButton.tsx  # Connection request button
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── constants.ts       # App constants and mock data
└── public/               # Static assets
```

## Key Components

### AppShell
Main application layout with responsive sidebar and user list.

### NetworkVisualization
Interactive canvas-based network graph showing Web3 insider connections.

### UserProfileCard
Displays user information with verification badges and subscription tiers.

### PostCard
Social media post component with translation and interaction features.

## Design System

The app uses a custom design system with:

- **Colors**: Dark theme with blue accent colors
- **Typography**: Inter font with responsive text scales
- **Spacing**: Consistent spacing scale (xs: 4px to xxl: 32px)
- **Components**: Reusable UI components with variants
- **Animations**: Subtle glow effects and transitions

## Base Mini App Integration

This app is built as a Base Mini App with:

- MiniKitProvider for Base blockchain integration
- OnchainKit for wallet and identity components
- Proper manifest configuration for Base App discovery
- Mobile-first responsive design

## Subscription Model

- **Free Tier**: Basic profile and limited features
- **Pro ($5/mo)**: Enhanced analytics and creation tools
- **Premium ($15/mo)**: Advanced networking and verification features

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@anonysphere.app or join our community Discord.
