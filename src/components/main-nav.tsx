'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  LayoutGrid,
  ListVideo,
  User,
  BotMessageSquare,
  PenSquare,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home Feed', icon: Home },
  { href: '/arcs', label: 'Arc Channels', icon: LayoutGrid },
  { href: '/tracker', label: 'Tracker', icon: ListVideo },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/recommendations', label: 'AI Recs', icon: BotMessageSquare },
  { href: '/meme-creator', label: 'Meme Creator', icon: PenSquare },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/' ? item.href === '/' : item.href !== '/' && pathname.startsWith(item.href)}
            className="w-full justify-start"
          >
            <Link href={item.href}>
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
