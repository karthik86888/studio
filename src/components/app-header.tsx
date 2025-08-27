
'use client';

import { useState } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Search, Plus } from 'lucide-react';
import { CreatePostDialog } from './create-post-dialog';

export function AppHeader() {
  const [isCreatePostOpen, setCreatePostOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search Arcadia..." className="w-full rounded-full bg-muted pl-10" />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5 text-accent" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Button
          className="hidden sm:flex items-center gap-2 rounded-full bg-primary hover:bg-primary/90 glow-on-hover"
          onClick={() => setCreatePostOpen(true)}
        >
          <Plus className="h-5 w-5" />
          Create Post
        </Button>
        <Button
          variant="default"
          size="icon"
          className="sm:hidden rounded-full"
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
