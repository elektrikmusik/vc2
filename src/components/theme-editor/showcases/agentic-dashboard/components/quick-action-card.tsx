'use client';

import { Mic } from 'lucide-react';
import { Button } from '@/components/shared/ui/button';

export function QuickActionCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-gradient-to-br from-secondary to-background p-6">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-[50px]"></div>
      <h4 className="relative z-10 mb-1 font-medium text-foreground">Interview Coach</h4>
      <p className="relative z-10 mb-4 text-xs text-muted-foreground">
        Practice with the AI voice agent for your Stripe interview.
      </p>
      <Button className="relative z-10 flex w-full items-center justify-center gap-2 rounded bg-primary py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90">
        <Mic className="h-3.5 w-3.5" />
        Start Session
      </Button>
    </div>
  );
}

