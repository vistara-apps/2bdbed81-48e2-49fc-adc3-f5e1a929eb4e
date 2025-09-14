export const SUBSCRIPTION_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    features: ['Basic profile', 'Limited posts', 'Basic networking']
  },
  pro: {
    name: 'Pro',
    price: 5,
    features: ['Enhanced analytics', 'Creation tools', 'Priority support', 'Advanced translations']
  },
  premium: {
    name: 'Premium',
    price: 15,
    features: ['Advanced networking', 'Verification badge', 'Revenue sharing', 'Exclusive communities']
  }
};

export const MOCK_USERS = [
  {
    walletAddress: '0x1234567890123456789012345678901234567890',
    displayName: 'Ethereum Sage',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'DeFi researcher and protocol architect',
    interests: ['DeFi', 'Smart Contracts', 'Governance'],
    skills: ['Solidity', 'Economics', 'Research'],
    followers: 1250,
    following: 340,
    createdAt: new Date('2024-01-15'),
    isVerified: true,
    subscriptionTier: 'premium' as const
  },
  {
    walletAddress: '0x2345678901234567890123456789012345678901',
    displayName: 'Crypto Nomad',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'Building the future of Web3',
    interests: ['NFTs', 'Gaming', 'Metaverse'],
    skills: ['JavaScript', 'React', 'Web3'],
    followers: 890,
    following: 210,
    createdAt: new Date('2024-02-01'),
    isVerified: false,
    subscriptionTier: 'pro' as const
  },
  {
    walletAddress: '0x3456789012345678901234567890123456789012',
    displayName: 'DeFi Degen',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'Yield farming enthusiast',
    interests: ['Yield Farming', 'Liquidity Mining', 'DAOs'],
    skills: ['Trading', 'Analysis', 'Strategy'],
    followers: 2100,
    following: 450,
    createdAt: new Date('2024-01-20'),
    isVerified: true,
    subscriptionTier: 'premium' as const
  },
  {
    walletAddress: '0x4567890123456789012345678901234567890123',
    displayName: 'NFT Creator',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'Digital artist and NFT creator',
    interests: ['Art', 'NFTs', 'Creative'],
    skills: ['Design', 'Photoshop', 'Blender'],
    followers: 650,
    following: 180,
    createdAt: new Date('2024-02-10'),
    isVerified: false,
    subscriptionTier: 'free' as const
  },
  {
    walletAddress: '0x5678901234567890123456789012345678901234',
    displayName: 'Protocol Hunter',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'Security researcher',
    interests: ['Security', 'Auditing', 'Bug Bounties'],
    skills: ['Security', 'Solidity', 'Auditing'],
    followers: 1800,
    following: 320,
    createdAt: new Date('2024-01-25'),
    isVerified: true,
    subscriptionTier: 'pro' as const
  },
  {
    walletAddress: '0x6789012345678901234567890123456789012345',
    displayName: 'Web3 Builder',
    profilePictureUrl: '/api/placeholder/40/40',
    bio: 'Full-stack developer',
    interests: ['Development', 'Infrastructure', 'Scaling'],
    skills: ['TypeScript', 'Node.js', 'Blockchain'],
    followers: 920,
    following: 280,
    createdAt: new Date('2024-02-05'),
    isVerified: false,
    subscriptionTier: 'pro' as const
  }
];

export const NAVIGATION_ITEMS = [
  { icon: 'Home', label: 'Feed', path: '/' },
  { icon: 'Search', label: 'Discover', path: '/discover' },
  { icon: 'Users', label: 'Network', path: '/network' },
  { icon: 'MessageCircle', label: 'Messages', path: '/messages' },
  { icon: 'Bell', label: 'Notifications', path: '/notifications' },
  { icon: 'Settings', label: 'Settings', path: '/settings' }
];
