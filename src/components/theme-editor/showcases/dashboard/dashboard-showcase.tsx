'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/shared/ui/breadcrumb';
import { Separator } from '@/components/shared/ui/separator';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/shared/ui/sidebar';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { AppSidebar } from './components/app-sidebar';
import { ChartAreaInteractive } from './components/chart-area-interactive';
import { DataTable } from './components/data-table';
import { SectionCards } from './components/section-cards';
import data from './data.json';

export function DashboardShowcase() {
  return (
    <div className="relative flex h-[800px] w-full overflow-hidden rounded-xl border bg-background">
      <GlowingEffect
        blur={0}
        borderWidth={3}
        spread={100}
        glow={true}
        disabled={false}
        proximity={120}
        inactiveZone={0.15}
        className="rounded-xl"
      />
      {/* The 'style' here ensures the CSS variables for the sidebar width
        are scoped only to this container.
      */}
      <SidebarProvider>
        {/* IMPORTANT: We override 'fixed' with 'relative' or 'absolute'
          and 'h-svh' (screen height) with 'h-full' (container height).
        */}
        <AppSidebar
          className="relative h-[800px] border-r"
          side="left"
          variant="sidebar" // Ensure this isn't set to "floating"
        />

        <SidebarInset className="flex flex-col overflow-hidden">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Documents</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>All Files</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col overflow-auto">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards />
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive />
                </div>
                <DataTable data={data} />
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
