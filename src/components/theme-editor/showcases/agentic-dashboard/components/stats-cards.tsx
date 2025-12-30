'use client';

import { Send, Calendar, Eye, Activity } from 'lucide-react';

export function StatsCards() {
  return (
    <div className="animate-entry delay-100 mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
      {/* Stat 1 - Applications Sent */}
      <div
        className="glass-panel group relative overflow-hidden rounded-xl p-5"
        style={
          {
            '--border-gradient':
              'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
            '--border-radius-before': '12px',
          } as React.CSSProperties
        }
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">
            <Send className="h-4 w-4" />
          </div>
          <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-600 dark:text-green-400">
            +12%
          </span>
        </div>
        <div className="flex flex-col">
          <span className="mb-0.5 text-2xl font-semibold tracking-tight text-foreground">
            843
          </span>
          <span className="text-xs font-medium text-muted-foreground">Applications Sent</span>
        </div>
        <div className="absolute -bottom-4 -right-4 h-20 w-20 bg-primary/10 blur-[40px] transition-colors duration-500 group-hover:bg-primary/20"></div>
      </div>

      {/* Stat 2 - Interviews Secured */}
      <div
        className="glass-panel group relative overflow-hidden rounded-xl p-5"
        style={
          {
            '--border-gradient':
              'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
            '--border-radius-before': '12px',
          } as React.CSSProperties
        }
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="rounded-lg bg-secondary p-2 text-secondary-foreground">
            <Calendar className="h-4 w-4" />
          </div>
          <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-600 dark:text-green-400">
            +2 New
          </span>
        </div>
        <div className="flex flex-col">
          <span className="mb-0.5 text-2xl font-semibold tracking-tight text-foreground">14</span>
          <span className="text-xs font-medium text-muted-foreground">Interviews Secured</span>
        </div>
      </div>

      {/* Stat 3 - Profile Impressions */}
      <div
        className="glass-panel group relative overflow-hidden rounded-xl p-5"
        style={
          {
            '--border-gradient':
              'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
            '--border-radius-before': '12px',
          } as React.CSSProperties
        }
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="rounded-lg bg-secondary p-2 text-secondary-foreground">
            <Eye className="h-4 w-4" />
          </div>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
            Steady
          </span>
        </div>
        <div className="flex flex-col">
          <span className="mb-0.5 text-2xl font-semibold tracking-tight text-foreground">2.4k</span>
          <span className="text-xs font-medium text-muted-foreground">Profile Impressions</span>
        </div>
      </div>

      {/* Stat 4 - ATS Pass Rate (Special Primary Card) */}
      <div className="group relative cursor-pointer overflow-hidden rounded-xl bg-primary p-5 shadow-lg transition-transform duration-300 hover:-translate-y-1">
        {/* Particle effect overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

        <div className="relative z-10 mb-4 flex items-start justify-between">
          <div className="rounded-lg bg-primary-foreground/20 p-2 text-primary-foreground">
            <Activity className="h-4 w-4" />
          </div>
          <span className="rounded-full border border-primary-foreground/10 bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-bold text-primary-foreground/90">
            Elite Tier
          </span>
        </div>
        <div className="relative z-10 flex flex-col">
          <span className="mb-0.5 text-2xl font-semibold tracking-tight text-primary-foreground">98%</span>
          <span className="text-xs font-medium text-primary-foreground/70">ATS Pass Rate</span>
        </div>
      </div>
    </div>
  );
}

