import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function generateNetworkNodes(users: any[], centerX: number, centerY: number, radius: number) {
  const nodes = [];
  const angleStep = (2 * Math.PI) / users.length;
  
  for (let i = 0; i < users.length; i++) {
    const angle = i * angleStep;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    
    nodes.push({
      id: users[i].walletAddress,
      user: users[i],
      x,
      y,
      connections: []
    });
  }
  
  return nodes;
}

export function detectLanguage(text: string): string {
  // Simple language detection - in production, use a proper library
  const patterns = {
    en: /^[a-zA-Z\s.,!?'"()-]+$/,
    es: /[ñáéíóúü]/i,
    fr: /[àâäéèêëïîôöùûüÿç]/i,
    de: /[äöüß]/i,
    zh: /[\u4e00-\u9fff]/,
    ja: /[\u3040-\u309f\u30a0-\u30ff]/,
    ko: /[\uac00-\ud7af]/,
  };
  
  for (const [lang, pattern] of Object.entries(patterns)) {
    if (pattern.test(text)) {
      return lang;
    }
  }
  
  return 'en'; // default to English
}

export function timeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return date.toLocaleDateString();
}
