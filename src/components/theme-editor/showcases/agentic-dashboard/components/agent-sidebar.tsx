'use client';

import {
  Bot,
  Briefcase,
  LayoutGrid,
  BarChart2,
  FileText,
  Settings2,
} from 'lucide-react';

export function AgentSidebar() {
  return (
    <aside className="relative z-50 flex h-full w-64 flex-col border-r bg-background/80 backdrop-blur-xl">
      {/* Logo Section */}
      <div className="border-b p-6">
        <div className="group flex cursor-pointer items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary shadow-lg">
            <div className="h-2.5 w-2.5 rounded-full bg-primary-foreground"></div>
          </div>
          <span className="text-lg font-semibold uppercase tracking-tight text-foreground">
            Prime
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4 py-6">
        {/* Active - Dashboard */}
        <a
          href="#"
          className="group relative flex items-center gap-3 overflow-hidden rounded-lg border bg-accent px-3 py-2.5 text-accent-foreground shadow-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
          <LayoutGrid className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Command Center</span>
        </a>

        {/* Agents */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
        >
          <Bot className="h-4 w-4 transition-colors group-hover:text-primary" />
          <span className="text-sm font-medium">Active Agents</span>
          <span className="ml-auto flex h-1.5 w-1.5 animate-pulse rounded-full bg-primary shadow-lg"></span>
        </a>

        {/* Pipeline */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
        >
          <Briefcase className="h-4 w-4 transition-colors group-hover:text-primary" />
          <span className="text-sm font-medium">Job Pipeline</span>
          <span className="ml-auto rounded border bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-secondary-foreground">
            12
          </span>
        </a>

        {/* Analytics */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
        >
          <BarChart2 className="h-4 w-4 transition-colors group-hover:text-primary" />
          <span className="text-sm font-medium">Performance</span>
        </a>

        {/* Protocol Section */}
        <div className="mt-6 border-t pt-6">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Protocol
          </p>
          <a
            href="#"
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            <FileText className="h-4 w-4 transition-colors group-hover:text-primary" />
            <span className="text-sm font-medium">Resume Base</span>
          </a>
          <a
            href="#"
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            <Settings2 className="h-4 w-4 transition-colors group-hover:text-primary" />
            <span className="text-sm font-medium">Calibration</span>
          </a>
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t p-4">
        <div className="cursor-pointer rounded-lg border border-transparent p-2 transition-colors hover:border hover:bg-accent">
          <div className="flex items-center gap-3">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full border bg-secondary text-secondary-foreground">
              <span className="text-xs font-semibold">AK</span>
              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-green-500"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-foreground">Alex K.</span>
              <span className="text-[10px] text-muted-foreground">Pro Plan • Active</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

