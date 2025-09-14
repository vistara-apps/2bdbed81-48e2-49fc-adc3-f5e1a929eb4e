'use client';

import { User } from '@/lib/types';
import { formatAddress } from '@/lib/utils';
import { Shield, Star } from 'lucide-react';

interface UserProfileCardProps {
  user: User;
  variant?: 'compact' | 'detailed';
}

export function UserProfileCard({ user, variant = 'compact' }: UserProfileCardProps) {
  if (variant === 'compact') {
    return (
      <div className="user-card">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-network-blue to-accent flex items-center justify-center text-white font-medium">
            {user.displayName.charAt(0)}
          </div>
          {user.isVerified && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
              <Shield className="w-2.5 h-2.5 text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-white truncate">
              {user.displayName}
            </p>
            {user.subscriptionTier === 'premium' && (
              <Star className="w-3 h-3 text-yellow-400" />
            )}
          </div>
          <p className="text-xs text-gray-400 truncate">
            {user.bio || formatAddress(user.walletAddress)}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-gray-500">
              {user.followers} followers
            </span>
            <span className="text-xs text-gray-500">
              {user.skills.slice(0, 2).join(', ')}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
      <div className="flex items-start gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-network-blue to-accent flex items-center justify-center text-white text-xl font-bold">
            {user.displayName.charAt(0)}
          </div>
          {user.isVerified && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <Shield className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-white">
              {user.displayName}
            </h3>
            {user.subscriptionTier === 'premium' && (
              <Star className="w-4 h-4 text-yellow-400" />
            )}
          </div>
          
          <p className="text-gray-400 text-sm mb-3">
            {user.bio}
          </p>
          
          <div className="flex items-center gap-4 mb-3">
            <span className="text-sm text-gray-300">
              <strong>{user.followers}</strong> followers
            </span>
            <span className="text-sm text-gray-300">
              <strong>{user.following}</strong> following
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {user.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-network-blue/20 text-network-blue text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
          
          <div className="flex gap-2">
            <button className="glow-button text-sm">
              Connect
            </button>
            <button className="outline-button text-sm">
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
