'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import type { View } from '@/app/page';

interface AppHeaderProps {
  activeView: View;
}

export function AppHeader({ activeView }: AppHeaderProps) {
  const title =
    activeView.charAt(0).toUpperCase() +
    activeView.slice(1);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold">{title}</h1>
    </header>
  );
}
