'use client';

import { useState } from 'react';
import { 
  Home, 
  Search, 
  Users, 
  MessageCircle, 
  Bell, 
  Settings,
  X,
  User,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  onClose?: () => void;
}

const navigationItems = [
  { icon: Home, label: 'Feed', path: '/', active: true },
  { icon: Search, label: 'Discover', path: '/discover' },
  { icon: Users, label: 'Network', path: '/network' },
  { icon: MessageCircle, label: 'Messages', path: '/messages' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Settings, label: 'Settings', path: '/settings' }
];

export function Sidebar({ onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('/');

  return (
    <div className="h-full bg-dark-surface border-r border-dark-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-network-blue flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">AnonySphere</span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.path;
            
            return (
              <li key={item.path}>
                <button
                  onClick={() => setActiveItem(item.path)}
                  className={cn(
                    "sidebar-item w-full",
                    isActive && "active"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-dark-border">
        <div className="bg-gradient-to-r from-network-blue/20 to-accent/20 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Upgrade to Pro</span>
          </div>
          <p className="text-xs text-gray-400 mb-3">
            Get enhanced analytics and creation tools
          </p>
          <button className="w-full bg-network-blue text-white text-sm py-2 rounded-lg hover:bg-network-blue/80 transition-colors">
            Upgrade Now
          </button>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-network-blue to-accent"></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Anonymous User</p>
            <p className="text-xs text-gray-400 truncate">0x1234...5678</p>
          </div>
        </div>
      </div>
    </div>
  );
}
