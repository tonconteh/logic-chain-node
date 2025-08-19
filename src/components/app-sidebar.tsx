'use client';

import type React from 'react';
import type { View } from '@/app/page';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  FileText,
  Database,
  ShieldCheck,
  Power,
  Gem,
} from 'lucide-react';
import { Badge } from './ui/badge';

interface AppSidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

export function AppSidebar({ activeView, setActiveView }: AppSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schemas', label: 'Schemas', icon: FileText },
    { id: 'data', label: 'Data Store', icon: Database },
    { id: 'permissions', label: 'Permissions', icon: ShieldCheck },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary text-primary-foreground">
            <Gem className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-semibold text-sidebar-foreground">LogicChain</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.id}>
              <SidebarMenuButton
                onClick={() => setActiveView(item.id as View)}
                isActive={activeView === item.id}
                className="w-full"
                tooltip={item.label}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/10">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://placehold.co/40x40.png" alt="@user" />
            <AvatarFallback>LC</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate text-sidebar-foreground">
              0x1A2b...9g0
            </p>
            <Badge variant="secondary" className="bg-accent/20 text-accent">Connected</Badge>
          </div>
          <button className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
            <Power className="h-5 w-5" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
