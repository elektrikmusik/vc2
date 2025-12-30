'use client';

export function ScheduleWidget() {
  return (
    <div
      className="glass-panel rounded-xl p-6"
      style={
        {
          '--border-gradient':
            'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
          '--border-radius-before': '12px',
        } as React.CSSProperties
      }
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Schedule</h3>
        <button className="text-xs text-muted-foreground hover:text-foreground">View Cal</button>
      </div>

      <div className="space-y-4">
        {/* Event 1 - Today */}
        <div className="group flex items-start gap-4">
          <div className="flex min-w-[32px] flex-col items-center gap-1">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">Today</span>
            <span className="text-lg font-bold text-foreground">14</span>
          </div>
          <div className="flex-1 rounded-lg border bg-accent p-3 transition-colors group-hover:border-primary/30">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-foreground">Screening: Linear</span>
              <span className="font-mono text-[10px] text-muted-foreground">2:00 PM</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">Prep agent ready</span>
              <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
            </div>
          </div>
        </div>

        {/* Event 2 - Tuesday */}
        <div className="group flex items-start gap-4">
          <div className="flex min-w-[32px] flex-col items-center gap-1">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">TUE</span>
            <span className="text-lg font-bold text-muted-foreground">15</span>
          </div>
          <div className="flex-1 rounded-lg border bg-transparent p-3 transition-colors group-hover:bg-accent">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-foreground">Technical: Airbnb</span>
              <span className="font-mono text-[10px] text-muted-foreground">10:00 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

