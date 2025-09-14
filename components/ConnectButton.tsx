'use client';

import { useState } from 'react';
import { UserPlus, UserCheck, Clock } from 'lucide-react';

interface ConnectButtonProps {
  variant?: 'request' | 'pending' | 'connected';
  onConnect?: () => void;
  disabled?: boolean;
}

export function ConnectButton({ 
  variant = 'request', 
  onConnect,
  disabled = false 
}: ConnectButtonProps) {
  const [currentVariant, setCurrentVariant] = useState(variant);

  const handleClick = () => {
    if (disabled) return;
    
    if (currentVariant === 'request') {
      setCurrentVariant('pending');
      onConnect?.();
    }
  };

  const getButtonContent = () => {
    switch (currentVariant) {
      case 'pending':
        return (
          <>
            <Clock className="w-4 h-4" />
            <span>Pending</span>
          </>
        );
      case 'connected':
        return (
          <>
            <UserCheck className="w-4 h-4" />
            <span>Connected</span>
          </>
        );
      default:
        return (
          <>
            <UserPlus className="w-4 h-4" />
            <span>Connect</span>
          </>
        );
    }
  };

  const getButtonStyles = () => {
    switch (currentVariant) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30 cursor-not-allowed';
      case 'connected':
        return 'bg-green-500/20 text-green-400 border-green-400/30 cursor-default';
      default:
        return 'glow-button';
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || currentVariant !== 'request'}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${getButtonStyles()}`}
    >
      {getButtonContent()}
    </button>
  );
}
