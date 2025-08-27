
'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Post } from '@/services/posts';
import Image from 'next/image';
import { Button } from './ui/button';
import { X, Heart, MessageCircle, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent } from './ui/card';

interface PostViewerProps {
  posts: Post[];
  initialPostIndex: number;
  onClose: () => void;
}

export function PostViewer({ posts, initialPostIndex, onClose }: PostViewerProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis: 'y',
    startIndex: initialPostIndex,
    loop: false,
  });

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-white hover:text-primary hover:bg-white/20 rounded-full"
      >
        <X className="h-8 w-8" />
      </Button>
      <div className="h-full w-full max-w-md" ref={emblaRef}>
        <div className="h-full flex flex-col">
          {posts.map((post) => (
            <div key={post.id} className="flex-[0_0_100%] min-h-0 relative flex items-center justify-center p-4">
              <Card className="w-full h-full max-h-[90vh] bg-transparent border-0 text-white flex flex-col">
                <CardContent className="relative p-0 h-full flex flex-col justify-end">
                    <Image
                        src={post.src}
                        alt={post.caption}
                        fill
                        className="object-contain rounded-lg"
                        data-ai-hint="anime art"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-lg" />
                     <div className="absolute bottom-0 left-0 p-4 w-full z-10 flex justify-between items-end">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Avatar className="h-10 w-10 border-2 border-primary">
                                    <AvatarImage src={post.avatar} alt={post.user} />
                                    <AvatarFallback>{post.user.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <p className="font-bold">{post.user}</p>
                            </div>
                            <p className="text-sm">{post.caption}</p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <Button variant="ghost" className="h-auto p-2 flex flex-col gap-1 items-center text-white hover:text-pink-400 hover:bg-transparent">
                                <Heart className="h-7 w-7" />
                                <span className="text-xs">1.2k</span>
                            </Button>
                             <Button variant="ghost" className="h-auto p-2 flex flex-col gap-1 items-center text-white hover:text-cyan-400 hover:bg-transparent">
                                <MessageCircle className="h-7 w-7" />
                                <span className="text-xs">345</span>
                            </Button>
                             <Button variant="ghost" className="h-auto p-2 flex flex-col gap-1 items-center text-white hover:text-yellow-400 hover:bg-transparent">
                                <Send className="h-7 w-7" />
                            </Button>
                        </div>
                     </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
