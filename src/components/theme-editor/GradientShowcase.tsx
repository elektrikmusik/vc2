'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/shared/ui/card';
import { useThemeEditor } from '@/hooks/useThemeEditor';
import { gradientToCSS } from '@/libs/theme';

export function GradientShowcase() {
  const { theme, mode } = useThemeEditor();

  if (!theme || !theme.gradients) {
    return null;
  }

  const gradients = theme.gradients[mode];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gradient Examples</CardTitle>
        <CardDescription>
          Custom gradients for backgrounds and effects
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Primary Gradient */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Primary Gradient</h4>
          <div
            className="h-32 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.primary) }}
          />
        </div>

        {/* Secondary Gradient */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Secondary Gradient</h4>
          <div
            className="h-32 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.secondary) }}
          />
        </div>

        {/* Accent Gradient */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Accent Gradient</h4>
          <div
            className="h-32 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.accent) }}
          />
        </div>

        {/* Gradient with Text */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Gradient Text Effect</h4>
          <div
            className="rounded-lg border-2 border-border p-8 text-center"
            style={{ background: gradientToCSS(gradients.primary) }}
          >
            <h2 className="text-4xl font-bold text-primary-foreground drop-shadow-lg">
              Gradient Text
            </h2>
            <p className="mt-2 text-sm opacity-90" style={{ color: 'inherit' }}>
              Using gradients for backgrounds and effects
            </p>
          </div>
        </div>

        {/* Multiple Gradient Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <div
            className="h-24 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.primary) }}
          />
          <div
            className="h-24 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.secondary) }}
          />
          <div
            className="h-24 rounded-lg border-2 border-border"
            style={{ background: gradientToCSS(gradients.accent) }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
