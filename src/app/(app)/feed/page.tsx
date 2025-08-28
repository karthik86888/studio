

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { KawaiiIcon, SenpaiIcon, LolIcon } from "@/components/icons";
import { getPosts, Post } from "@/services/posts";
import { PostViewer } from '@/components/post-viewer';
import { Skeleton } from '@/components/ui/skeleton';

function PostCardSkeleton() {
    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <Skeleton className="w-full aspect-[3/4]" />
                <div className="p-4">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-8 w-24 rounded-full" />
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [initialPostIndex, setInitialPostIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        setError(null);
        // This function is now called client-side, but it's a Server Action,
        // which Next.js handles correctly.
        const fetchedPosts = await getPosts();
        setPosts(fetchedPosts);
      } catch (err: any) {
        console.error(err);
        setError(`Failed to fetch posts. ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const openViewer = (index: number) => {
    setInitialPostIndex(index);
    setViewerOpen(true);
  };

  const closeViewer = () => {
    setViewerOpen(false);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto">
        <h1 className="text-4xl font-headline font-bold mb-8 text-center md:text-left">Home Feed</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-headline font-bold mb-8">Home Feed</h1>
        <p className="text-destructive">{error}</p>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-headline font-bold mb-8">Home Feed</h1>
        <p>No posts yet. Be the first to create one!</p>
        <p className="text-sm text-muted-foreground mt-2">(You might need to refresh the page to see your first post)</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto">
       {viewerOpen && (
        <PostViewer
          posts={posts}
          initialPostIndex={initialPostIndex}
          onClose={closeViewer}
        />
      )}
      <h1 className="text-4xl font-headline font-bold mb-8 text-center md:text-left">Home Feed</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {posts.map((post, index) => (
          <Card key={post.id} className="overflow-hidden group relative border-2 border-transparent hover:border-primary transition-all duration-300 cursor-pointer" onClick={() => openViewer(index)}>
            <CardContent className="p-0">
              <Image
                src={post.src}
                alt={post.caption}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="anime art"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 w-full">
                <p className="text-white font-semibold truncate">{post.caption}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center -space-x-2">
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><KawaiiIcon /></Button>
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><SenpaiIcon /></Button>
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><LolIcon /></Button>
                  </div>
                  <span className="text-xs text-white/80">1.2k reactions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
