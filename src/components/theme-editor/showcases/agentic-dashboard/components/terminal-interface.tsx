'use client';

import { Lock, Check } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function TerminalInterface() {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  return (
    <div
      className="glass-panel flex min-h-[400px] flex-col overflow-hidden rounded-xl"
      style={
        {
          '--border-gradient':
            'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
          '--border-radius-before': '12px',
        } as React.CSSProperties
      }
    >
      {/* Terminal Header */}
      <div className="flex h-10 items-center justify-between border-b bg-secondary px-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-red-500/50 bg-red-500/20"></span>
          <span className="h-2.5 w-2.5 rounded-full border border-yellow-500/50 bg-yellow-500/20"></span>
          <span className="h-2.5 w-2.5 rounded-full border border-green-500/50 bg-green-500/20"></span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
          <Lock className="h-3 w-3" />
          <span>PRIME_AGENT_CORE_V2.1</span>
        </div>
        <div className="w-8"></div>
      </div>

      {/* Terminal Content */}
      <div
        ref={terminalRef}
        className="group relative flex-1 overflow-hidden bg-background p-6 font-mono text-xs"
      >
        {/* Matrix/Code Background */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-[0.03]"></div>

        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex gap-3 text-muted-foreground">
            <span className="opacity-30">10:42:01</span>
            <span>Initializing scan for "Senior Product Designer" roles...</span>
          </div>
          <div className="flex gap-3 text-muted-foreground">
            <span className="opacity-30">10:42:05</span>
            <span>Target detected: Stripe (San Francisco/Remote)</span>
          </div>
          <div className="flex gap-3 text-foreground">
            <span className="opacity-30">10:42:12</span>
            <span className="flex items-center gap-2">
              <span className="text-primary">&gt;&gt;</span>
              Analyzing job description requirements...
            </span>
          </div>
          <div className="flex gap-3 text-foreground">
            <span className="opacity-30">10:42:15</span>
            <span className="flex items-center gap-2">
              <span className="text-primary">&gt;&gt;</span>
              Optimization: Highlighting "Design Systems" & "Figma Variables".
            </span>
          </div>
          <div className="my-1 rounded-r border-l-2 border-primary bg-accent p-3 pl-24 text-accent-foreground">
            "Lead the evolution of our design system..." match found.
            <br />
            Injecting keyword cluster: [Tokens, Accessibility, React].
          </div>
          <div className="flex gap-3 text-green-600 dark:text-green-400">
            <span className="opacity-30">10:42:18</span>
            <span className="flex items-center gap-2">
              <Check className="h-3 w-3" />
              Cover Letter Generated (0.4s)
            </span>
          </div>
          <div className="flex gap-3 text-foreground">
            <span className="opacity-30">10:42:22</span>
            <span className="animate-pulse">Awaiting submission approval...</span>
          </div>
        </div>
      </div>

      {/* Terminal Footer Input */}
      <div className="flex items-center gap-3 border-t bg-secondary p-3">
        <span className="font-mono text-sm text-primary">&gt;</span>
        <input
          type="text"
          placeholder="Command Prime Agent..."
          className="w-full border-none bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>
    </div>
  );
}

