'use client';

import { AppShell } from '@/components/AppShell';
import { NetworkVisualization } from '@/components/NetworkVisualization';

export default function HomePage() {
  return (
    <AppShell>
      <div className="h-full flex flex-col">
        {/* Main network visualization */}
        <div className="flex-1 p-6">
          <div className="h-full bg-dark-surface rounded-lg border border-dark-border overflow-hidden">
            <NetworkVisualization />
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="p-6 border-t border-dark-border bg-dark-surface">
          <div className="flex items-center justify-center gap-4">
            <p className="text-gray-400 text-sm">
              Hover over nodes to see Web3 insiders in your network
            </p>
            <div className="flex gap-3">
              <button className="glow-button">
                Explore Network
              </button>
              <button className="outline-button">
                Create Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
