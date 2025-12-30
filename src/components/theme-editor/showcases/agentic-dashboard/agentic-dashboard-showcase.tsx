'use client';

import { Bell, ChevronRight, Search, Zap } from 'lucide-react';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { AgentSettings } from './components/agent-settings';
import { AgentSidebar } from './components/agent-sidebar';
import { BackgroundBeams } from './components/background-beams';
import { PipelineTable } from './components/pipeline-table';
import { QuickActionCard } from './components/quick-action-card';
import { ScheduleWidget } from './components/schedule-widget';
import { StatsCards } from './components/stats-cards';
import { TerminalInterface } from './components/terminal-interface';

export function AgenticDashboardShowcase() {
  return (
    <div className="relative flex h-[800px] w-full overflow-hidden rounded-xl border bg-background text-foreground">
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

      {/* Background Grid Effect */}
      <BackgroundBeams />

      {/* Sidebar Navigation */}
      <AgentSidebar />

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-1 flex-col overflow-hidden">
        {/* Top App Bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background/50 px-8 backdrop-blur-md">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="cursor-pointer transition-colors hover:text-foreground">Dashboard</span>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">Overview</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Status Indicator */}
            <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5">
              <div className="h-1.5 w-1.5 animate-[pulse_2s_infinite] rounded-full bg-primary"></div>
              <span className="text-[10px] font-semibold tracking-wide text-primary uppercase">
                System Optimized
              </span>
            </div>

            <div className="h-4 w-px bg-border"></div>

            <div className="flex gap-4">
              <button
                type="button"
                aria-label="Notifications"
                className="relative text-muted-foreground transition-colors hover:text-foreground"
              >
                <Bell className="h-4 w-4" />
                <div className="absolute top-0 right-0 h-1.5 w-1.5 rounded-full border border-background bg-destructive"></div>
              </button>
              <button
                type="button"
                aria-label="Search"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content Scrollable */}
        <div className="agentic-scrollbar relative flex-1 overflow-y-auto p-8">
          {/* Welcome Header */}
          <div className="animate-entry mb-10 flex items-end justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-medium tracking-tighter text-foreground">
                Market Velocity
              </h1>
              <p className="max-w-md text-sm text-muted-foreground">
                Your agentic fleet is actively scanning 4 global markets. Next optimization cycle
                in
                {' '}
                <span className="font-mono text-primary">04:22:10</span>
                .
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                className="rounded-lg border bg-secondary px-4 py-2 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
              >
                View Logs
              </button>
              <button type="button" className="button-custom origin-right scale-90">
                <div className="points_wrapper">
                  <i className="point"></i>
                  <i className="point"></i>
                  <i className="point"></i>
                </div>
                <span className="inner flex items-center gap-2">
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  Deploy New Agent
                </span>
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <StatsCards />

          {/* Dashboard Main Grid */}
          <div className="animate-entry grid grid-cols-1 gap-8 delay-200 lg:grid-cols-12">
            {/* Left Column: Agent Activity Terminal (8 Cols) */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* Terminal Card */}
              <TerminalInterface />

              {/* Pipeline Table Section */}
              <PipelineTable />
            </div>

            {/* Right Column: Agent Configuration & Status (4 Cols) */}
            <div className="flex flex-col gap-6 lg:col-span-4">
              {/* Agent Settings Card */}
              <AgentSettings />

              {/* Upcoming Schedule */}
              <ScheduleWidget />

              {/* Quick Action Card */}
              <QuickActionCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
