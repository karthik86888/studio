
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';


export default function LandingPage() {
  const [activeGradient, setActiveGradient] = useState('shonen');

  const gradients: { [key: string]: string } = {
    shonen: 'shonen-bg',
    kawaii: 'kawaii-bg',
    cyberpunk: 'cyberpunk-bg',
  };

  return (
    <div className={cn("relative min-h-screen w-full bg-background text-foreground overflow-hidden transition-all duration-500", gradients[activeGradient])}>
      <div className="background-gradient absolute inset-0 z-0" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          
          <div className="flex flex-col gap-6 md:gap-8 pt-24 md:pt-0">
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
              Arcadia
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 max-w-lg">
              Your world of arcs, AMVs, fan art, and watchlists—united.
            </p>
            <p className="text-foreground/60 max-w-lg">
              Built for otaku. Infinite feeds, Arc Channels, spoiler-safe threads, swipeable carousels, and themeable profiles—optimized for every screen.
            </p>
            <div className="flex flex-wrap items-center gap-4">
               <Link href="/login">
                <Button size="lg" className="rounded-full glow-on-hover btn-gradient text-lg font-bold text-white">
                  Get Started
                </Button>
               </Link>
              <div className="flex items-center gap-3">
                  <Button variant="outline" className={cn("text-md py-1 px-3 rounded-full", {'bg-white/10 border-white/50': activeGradient === 'shonen'})} onClick={() => setActiveGradient('shonen')}>Shōnen</Button>
                  <Button variant="outline" className={cn("text-md py-1 px-3 rounded-full", {'bg-white/10 border-white/50': activeGradient === 'kawaii'})} onClick={() => setActiveGradient('kawaii')}>Kawaii</Button>
                  <Button variant="outline" className={cn("text-md py-1 px-3 rounded-full", {'bg-white/10 border-white/50': activeGradient === 'cyberpunk'})} onClick={() => setActiveGradient('cyberpunk')}>Cyberpunk</Button>
              </div>
            </div>
             <div className="flex flex-wrap gap-4 pt-8">
                <div className="card-glass p-4 rounded-xl max-w-xs border">
                    <p className="font-semibold text-foreground">Gestures</p>
                    <p className="text-sm text-foreground/70">Swipe carousels • Double-tap reactions</p>
                </div>
                 <div className="card-glass p-4 rounded-xl max-w-xs border">
                    <p className="font-semibold text-foreground">Accessibility</p>
                    <p className="text-sm text-foreground/70">Keyboard nav • ARIA labels • Contrast</p>
                </div>
            </div>
          </div>
          
          <div className="relative h-[50vh] md:h-auto md:self-stretch">
            <div className="w-full h-full card-glass rounded-2xl p-4 flex flex-col shadow-2xl shadow-primary/10 border">
                <p className="text-sm text-foreground/80">Prototype Preview</p>
                <div className="flex-1 w-full h-full opacity-50 flex flex-col gap-4 mt-4">
                   <div className="w-full h-2/3 rounded-lg bg-foreground/10 animate-pulse"></div>
                   <div className="w-3/4 h-6 rounded-md bg-foreground/10 animate-pulse"></div>
                   <div className="w-1/2 h-6 rounded-md bg-foreground/10 animate-pulse"></div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
