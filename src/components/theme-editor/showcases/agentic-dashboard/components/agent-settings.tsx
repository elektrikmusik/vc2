'use client';

import { Settings } from 'lucide-react';
import { Button } from '@/components/shared/ui/button';
import { Label } from '@/components/shared/ui/label';
import { Switch } from '@/components/shared/ui/switch';

export function AgentSettings() {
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
      <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">
        Agent Protocols
      </h3>

      <div className="space-y-6">
        {/* Toggle 1 - Auto-Apply */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <Label htmlFor="auto-apply" className="text-sm font-medium text-foreground">
              Auto-Apply
            </Label>
            <span className="max-w-[140px] text-[10px] text-muted-foreground">
              Submit when match &gt; 90%
            </span>
          </div>
          <Switch id="auto-apply" defaultChecked />
        </div>

        {/* Toggle 2 - Network Outreach */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <Label htmlFor="network-outreach" className="text-sm font-medium text-foreground">
              Network Outreach
            </Label>
            <span className="max-w-[140px] text-[10px] text-muted-foreground">
              Connect with Hiring Mgrs
            </span>
          </div>
          <Switch id="network-outreach" />
        </div>

        {/* Toggle 3 - Resume Morph */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <Label htmlFor="resume-morph" className="text-sm font-medium text-foreground">
              Resume Morph
            </Label>
            <span className="max-w-[140px] text-[10px] text-muted-foreground">
              Tailor keywords dynamically
            </span>
          </div>
          <Switch id="resume-morph" defaultChecked />
        </div>
      </div>

      <div className="mt-8 border-t border-white/5 pt-6">
        <Button
          variant="outline"
          className="flex w-full items-center justify-center gap-2 text-xs font-semibold"
        >
          <Settings className="h-3.5 w-3.5" />
          Advanced Configuration
        </Button>
      </div>
    </div>
  );
}

