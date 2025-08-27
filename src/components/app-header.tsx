
'use client';

import { useState } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Search, Plus } from 'lucide-react';
import { CreatePostDialog } from './create-post-dialog';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const [isCreatePostOpen, setCreatePostOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-white/10 bg-background/30 px-4 backdrop-blur-md md:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search Arcadia..." className="w-full rounded-full bg-black/20 pl-10 border-white/10" />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button
          className={cn(
            "hidden sm:flex items-center gap-2 rounded-full text-white font-semibold glow-on-hover",
            "btn-gradient"
          )}
          onClick={() => setCreatePostOpen(true)}
        >
          <Plus className="h-5 w-5" />
          Create
        </Button>
        <Button
          variant="default"
          size="icon"
          className={cn(
            "sm:hidden rounded-full text-white font-semibold glow-on-hover",
            "btn-gradient"
            )}
          onClick={() => setCreatePostOpen(true)}
        >
          <Plus className="h-5 w-5" />
          <span className="sr-only">Create Post</span>
        </Button>
      </header>
      <CreatePostDialog open={isCreatePostOpen} onOpenChange={setCreatePostOpen} />
    </>
  );
}
