'use client';

import { MoreHorizontal } from 'lucide-react';
import { Instagram } from 'lucide-react';

export function PipelineTable() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-medium text-foreground">Active Opportunities</h3>
        <button className="text-xs font-medium text-primary hover:text-primary/80">
          View Full Pipeline
        </button>
      </div>

      <div
        className="glass-panel overflow-hidden rounded-xl"
        style={
          {
            '--border-gradient':
              'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
            '--border-radius-before': '12px',
          } as React.CSSProperties
        }
      >
        {/* Table Header */}
        <div className="grid grid-cols-12 border-b bg-secondary px-6 py-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          <div className="col-span-5">Role</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-3">Match</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        {/* Row 1 - Stripe */}
        <div className="group grid cursor-pointer grid-cols-12 items-center border-b px-6 py-4 transition-colors hover:bg-accent">
          <div className="col-span-5 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">
              S
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">Staff Engineer</div>
              <div className="text-xs text-muted-foreground">Stripe • Remote</div>
            </div>
          </div>
          <div className="col-span-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-2 py-1 text-[10px] font-medium text-yellow-500">
              <span className="h-1 w-1 rounded-full bg-yellow-500"></span>
              Screening
            </span>
          </div>
          <div className="col-span-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[94%] bg-primary"></div>
              </div>
              <span className="font-mono text-xs text-foreground">94%</span>
            </div>
          </div>
          <div className="col-span-1 flex justify-end">
            <MoreHorizontal className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
          </div>
        </div>

        {/* Row 2 - Vercel */}
        <div className="group grid cursor-pointer grid-cols-12 items-center border-b px-6 py-4 transition-colors hover:bg-accent">
          <div className="col-span-5 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded border bg-background text-xs font-bold text-foreground">
              V
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">Frontend Lead</div>
              <div className="text-xs text-muted-foreground">Vercel • San Francisco</div>
            </div>
          </div>
          <div className="col-span-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-[10px] font-medium text-blue-500">
              <span className="h-1 w-1 rounded-full bg-blue-500"></span>
              Applied
            </span>
          </div>
          <div className="col-span-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[88%] bg-primary/70"></div>
              </div>
              <span className="font-mono text-xs text-foreground">88%</span>
            </div>
          </div>
          <div className="col-span-1 flex justify-end">
            <MoreHorizontal className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
          </div>
        </div>

         {/* Row 3 - Meta */}
         <div className="group grid cursor-pointer grid-cols-12 items-center px-6 py-4 transition-colors hover:bg-accent">
          <div className="col-span-5 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-[#E1306C] text-xs font-bold text-white">
              <Instagram className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">Product Design Mgr</div>
              <div className="text-xs text-muted-foreground">Meta • New York</div>
            </div>
          </div>
          <div className="col-span-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-2 py-1 text-[10px] font-medium text-green-500">
              <span className="h-1 w-1 rounded-full bg-green-500"></span>
              Offer Received
            </span>
          </div>
          <div className="col-span-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[98%] bg-green-600 dark:bg-green-400"></div>
              </div>
              <span className="font-mono text-xs text-foreground">98%</span>
            </div>
          </div>
          <div className="col-span-1 flex justify-end">
            <MoreHorizontal className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}

