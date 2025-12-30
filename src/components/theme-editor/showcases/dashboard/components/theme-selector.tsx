'use client';

import { Button } from '@/components/shared/ui/button';

export function ThemeSelector() {
  // Simplified theme selector for showcase
  // The actual theme is controlled by the parent theme editor
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" className="text-muted-foreground">
        Theme: Current
      </Button>
    </div>
  );
}
