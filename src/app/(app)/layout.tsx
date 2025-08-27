
import type { PropsWithChildren } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarHeader,
  SidebarFooter,
  SidebarContent
} from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { AppHeader } from '@/components/app-header';
import { UserProfile } from './user-profile';

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 256 256"
                  className="h-8 w-8 text-primary"
                >
                  <rect width="256" height="256" fill="none" />
                  <path
                    d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm44-88a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,128Z"
                    fill="currentColor"
                  />
                </svg>
                <h1 className="text-2xl font-headline font-bold">Arcadia</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <MainNav />
            </SidebarContent>
            <SidebarFooter>
              <UserProfile />
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <div className="relative flex-1 flex flex-col h-full">
                <AppHeader />
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                  <div className="background-gradient absolute inset-0 z-0 opacity-0" />
                  <div className="relative z-10">
                    {children}
                  </div>
                </main>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
