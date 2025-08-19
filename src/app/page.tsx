'use client'

import React, { useState } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { AppHeader } from '@/components/app-header';
import { DashboardView } from '@/components/views/dashboard';
import { SchemasView } from '@/components/views/schemas';
import { DataView } from '@/components/views/data';
import { PermissionsView } from '@/components/views/permissions';

export type View = 'dashboard' | 'schemas' | 'data' | 'permissions';

export default function Home() {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'schemas':
        return <SchemasView />;
      case 'data':
        return <DataView />;
      case 'permissions':
        return <PermissionsView />;
      case 'dashboard':
      default:
        return <DashboardView />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full">
        <AppSidebar activeView={activeView} setActiveView={setActiveView} />
        <SidebarInset>
          <AppHeader activeView={activeView} />
          <main className="p-4 sm:p-6 lg:p-8">
            {renderView()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
