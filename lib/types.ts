export interface User {
  walletAddress: string;
  displayName: string;
  profilePictureUrl?: string;
  bio?: string;
  interests: string[];
  skills: string[];
  followers: number;
  following: number;
  createdAt: Date;
  isVerified?: boolean;
  subscriptionTier?: 'free' | 'pro' | 'premium';
}

export interface Post {
  postId: string;
  authorWalletAddress: string;
  content: string;
  language: string;
  translations?: Record<string, string>;
  createdAt: Date;
  likes: number;
  commentsCount: number;
  isSubscriberOnly?: boolean;
  author?: User;
}

export interface Subscription {
  subscriptionId: string;
  subscriberWalletAddress: string;
  creatorWalletAddress: string;
  planType: 'pro' | 'premium';
  startDate: Date;
  endDate: Date;
  status: 'active' | 'cancelled' | 'expired';
}

export interface Connection {
  connectionId: string;
  requesterWalletAddress: string;
  accepterWalletAddress: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
}

export interface NetworkNode {
  id: string;
  user: User;
  x: number;
  y: number;
  connections: string[];
}

export interface MiniKitContextType {
  user?: {
    fid?: number;
    displayName?: string;
    pfpUrl?: string;
    username?: string;
  };
  client?: {
    name: string;
    version: string;
  };
}
