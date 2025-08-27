'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { LogOut } from 'lucide-react';

export function UserProfile() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }
  
  const displayName = user.user_metadata?.full_name || user.email;
  const avatarUrl = user.user_metadata?.avatar_url;

  return (
    <div className="flex items-center gap-3 p-2">
      <Avatar>
        <AvatarImage src={avatarUrl || "https://picsum.photos/100"} data-ai-hint="anime avatar" alt="User avatar" />
        <AvatarFallback>{displayName?.[0].toUpperCase() || 'U'}</AvatarFallback>
      </Avatar>
      <div className="flex-1 overflow-hidden">
        <p className="truncate font-semibold">{displayName}</p>
        <p className="truncate text-xs text-muted-foreground">Pro Member</p>
      </div>
      <Button variant="ghost" size="icon" onClick={logout}>
        <LogOut />
      </Button>
    </div>
  );
}
