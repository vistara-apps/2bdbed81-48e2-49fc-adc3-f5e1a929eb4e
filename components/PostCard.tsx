'use client';

import { Post } from '@/lib/types';
import { timeAgo } from '@/lib/utils';
import { Heart, MessageCircle, Share, Globe } from 'lucide-react';
import { useState } from 'react';

interface PostCardProps {
  post: Post;
  variant?: 'withImage' | 'withLink' | 'default';
}

export function PostCard({ post, variant = 'default' }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleTranslate = () => {
    setShowTranslation(!showTranslation);
  };

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border p-6 hover:border-network-blue/30 transition-colors">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-network-blue to-accent flex items-center justify-center text-white font-medium">
          {post.author?.displayName?.charAt(0) || 'A'}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-white">
              {post.author?.displayName || 'Anonymous User'}
            </h4>
            <span className="text-gray-400 text-sm">•</span>
            <span className="text-gray-400 text-sm">
              {timeAgo(post.createdAt)}
            </span>
            {post.language !== 'en' && (
              <div className="flex items-center gap-1 text-xs text-accent">
                <Globe className="w-3 h-3" />
                <span>{post.language.toUpperCase()}</span>
              </div>
            )}
          </div>
          
          {post.isSubscriberOnly && (
            <span className="inline-block mt-1 px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
              Subscribers Only
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-gray-200 leading-relaxed">
          {showTranslation && post.translations?.en ? post.translations.en : post.content}
        </p>
        
        {post.language !== 'en' && (
          <button
            onClick={handleTranslate}
            className="mt-2 text-accent text-sm hover:text-accent/80 transition-colors"
          >
            {showTranslation ? 'Show Original' : 'Translate to English'}
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 pt-3 border-t border-dark-border">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 text-sm transition-colors ${
            isLiked ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          <span>{post.likes + (isLiked ? 1 : 0)}</span>
        </button>
        
        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors">
          <MessageCircle className="w-4 h-4" />
          <span>{post.commentsCount}</span>
        </button>
        
        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition-colors">
          <Share className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
