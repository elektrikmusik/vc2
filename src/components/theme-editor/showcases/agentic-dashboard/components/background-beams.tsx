'use client';

export function BackgroundBeams() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 flex h-full w-full opacity-30">
      <div className="relative h-full flex-1 overflow-hidden border-r border-border">
        <div className="animate-beam-1 absolute left-1/2 top-0 h-64 w-[1px] bg-gradient-to-b from-transparent via-primary/40 to-transparent"></div>
      </div>
      <div className="relative h-full flex-1 overflow-hidden border-r border-border"></div>
      <div className="relative h-full flex-1 overflow-hidden border-r border-border">
        <div className="animate-beam-2 absolute left-1/2 top-0 h-96 w-[1px] bg-gradient-to-b from-transparent via-primary/30 to-transparent"></div>
      </div>
      <div className="relative h-full flex-1 overflow-hidden border-r border-border"></div>
      <div className="relative h-full flex-1 overflow-hidden border-r border-border">
        <div className="animate-beam-3 absolute left-1/2 top-0 h-48 w-[1px] bg-gradient-to-b from-transparent via-primary/20 to-transparent"></div>
      </div>
    </div>
  );
}

