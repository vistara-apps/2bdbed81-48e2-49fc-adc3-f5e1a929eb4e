'use client';

import { MOCK_USERS } from '@/lib/constants';
import { UserProfileCard } from './UserProfileCard';

export function UserList() {
  return (
    <div className="h-full bg-dark-surface p-4">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Web3 Insiders</h2>
        <div className="space-y-3">
          {MOCK_USERS.map((user) => (
            <UserProfileCard
              key={user.walletAddress}
              user={user}
              variant="compact"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
