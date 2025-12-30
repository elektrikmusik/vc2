'use client';

import type { Gradient, HSLColor } from '@/types/theme';
import { Moon, RefreshCw, Settings, Sun } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/shared/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/shared/ui/card';
import { Checkbox } from '@/components/shared/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/shared/ui/collapsible';
import { Label } from '@/components/shared/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shared/ui/select';
import { Separator } from '@/components/shared/ui/separator';
import { Slider } from '@/components/shared/ui/slider';
import { ALL_COLOR_FAMILIES, TAILWIND_COLORS } from '@/data/tailwind-colors';
import { useThemeEditor } from '@/hooks/useThemeEditor';
import { defaultTheme, themePresets } from '@/libs/theme';
import { ColorPicker } from './ColorPicker';
import { GradientEditor } from './GradientEditor';
import { ThemeExport } from './ThemeExport';

export function ThemeEditor() {
  const { theme, mode, setTheme, toggleMode, resetTheme, colorFamilies, updateColorFamilies } = useThemeEditor();
  const [showColorSettings, setShowColorSettings] = useState(false);

  if (!theme) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <p className="text-muted-foreground">Loading theme...</p>
        </CardContent>
      </Card>
    );
  }

  const handleColorChange = (colorKey: keyof typeof theme.colors.light, newColor: HSLColor) => {
    setTheme({
      ...theme,
      colors: {
        ...theme.colors,
        [mode]: {
          ...theme.colors[mode],
          [colorKey]: newColor,
        },
      },
    });
  };

  const handleRadiusChange = (value: number[]) => {
    setTheme({
      ...theme,
      radius: value[0] ?? 0.5,
    });
  };

  const handlePresetChange = (presetId: string) => {
    const preset = themePresets.find(p => p.id === presetId);
    if (preset) {
      setTheme(preset.config);
    }
  };

  const handleGradientChange = (gradientKey: 'primary' | 'secondary' | 'accent', newGradient: Gradient) => {
    const currentGradients = theme.gradients || {
      light: defaultTheme.gradients!.light,
      dark: defaultTheme.gradients!.dark,
    };
    setTheme({
      ...theme,
      gradients: {
        ...currentGradients,
        [mode]: {
          ...currentGradients[mode],
          [gradientKey]: newGradient,
        },
      },
    });
  };

  const colors = theme.colors[mode];

  // Initialize gradients if they don't exist
  const gradients = theme.gradients?.[mode] || defaultTheme.gradients![mode] || {
    primary: {
      type: 'conic' as const,
      angle: 236.84,
      stops: [
        { color: { h: 320, s: 70, l: 60 }, position: 0 },
        { color: { h: 40, s: 80, l: 60 }, position: 25 },
        { color: { h: 120, s: 60, l: 50 }, position: 50 },
        { color: { h: 200, s: 50, l: 50 }, position: 75 },
        { color: { h: 320, s: 70, l: 60 }, position: 100 },
      ],
    },
    secondary: {
      type: 'radial' as const,
      stops: [
        { color: { h: 210, s: 40, l: 90 }, position: 0 },
        { color: { h: 210, s: 40, l: 96.1 }, position: 100 },
      ],
    },
    accent: {
      type: 'radial' as const,
      stops: [
        { color: { h: 210, s: 60, l: 85 }, position: 0 },
        { color: { h: 210, s: 40, l: 96.1 }, position: 100 },
      ],
    },
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Theme Editor</CardTitle>
              <CardDescription>
                Customize your shadcn/ui theme in real-time
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleMode}
              >
                {mode === 'light'
                  ? (
                      <Moon className="h-4 w-4" />
                    )
                  : (
                      <Sun className="h-4 w-4" />
                    )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={resetTheme}
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
              <ThemeExport theme={theme} onImport={setTheme} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Theme Preset</Label>
            <Select onValueChange={handlePresetChange} value={theme.name}>
              <SelectTrigger>
                <SelectValue placeholder="Select a preset" />
              </SelectTrigger>
              <SelectContent>
                {themePresets.map(preset => (
                  <SelectItem key={preset.id} value={preset.id}>
                    {preset.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Border Radius</Label>
              <span className="font-mono text-sm text-muted-foreground">
                {theme.radius}
                rem
              </span>
            </div>
            <Slider
              value={[theme.radius]}
              onValueChange={handleRadiusChange}
              max={2}
              min={0}
              step={0.1}
              className="w-full"
            />
          </div>

          <Separator />

          {/* Color Families Configuration */}
          <Collapsible open={showColorSettings} onOpenChange={setShowColorSettings}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-full justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  <span>Tailwind Color Families</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {colorFamilies.length}
                  {' '}
                  selected
                </span>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-4">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateColorFamilies(ALL_COLOR_FAMILIES)}
                  className="flex-1"
                >
                  Select All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateColorFamilies([])}
                  className="flex-1"
                >
                  Clear All
                </Button>
              </div>
              <div className="grid max-h-[300px] grid-cols-2 gap-3 overflow-y-auto p-1">
                {TAILWIND_COLORS.map(family => (
                  <div key={family.name} className="flex items-center space-x-2">
                    <Checkbox
                      id={`color-${family.name}`}
                      checked={colorFamilies.includes(family.name)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateColorFamilies([...colorFamilies, family.name]);
                        } else {
                          updateColorFamilies(
                            colorFamilies.filter(f => f !== family.name),
                          );
                        }
                      }}
                    />
                    <Label
                      htmlFor={`color-${family.name}`}
                      className="cursor-pointer text-sm font-medium capitalize"
                    >
                      {family.displayName}
                    </Label>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>

      {/* Color Controls */}
      <div className="space-y-2">
        {/* Primary Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Primary Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Primary"
              color={colors.primary}
              onChange={color => handleColorChange('primary', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Primary Foreground"
              color={colors.primaryForeground}
              onChange={color => handleColorChange('primaryForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Secondary Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Secondary Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Secondary"
              color={colors.secondary}
              onChange={color => handleColorChange('secondary', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Secondary Foreground"
              color={colors.secondaryForeground}
              onChange={color => handleColorChange('secondaryForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Accent Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Accent Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Accent"
              color={colors.accent}
              onChange={color => handleColorChange('accent', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Accent Foreground"
              color={colors.accentForeground}
              onChange={color => handleColorChange('accentForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Base Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Base Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Background"
              color={colors.background}
              onChange={color => handleColorChange('background', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Foreground"
              color={colors.foreground}
              onChange={color => handleColorChange('foreground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Card Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Card Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Card Background"
              color={colors.card}
              onChange={color => handleColorChange('card', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Card Foreground"
              color={colors.cardForeground}
              onChange={color => handleColorChange('cardForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Popover Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Popover Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Popover Background"
              color={colors.popover}
              onChange={color => handleColorChange('popover', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Popover Foreground"
              color={colors.popoverForeground}
              onChange={color => handleColorChange('popoverForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Muted Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Muted Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Muted"
              color={colors.muted}
              onChange={color => handleColorChange('muted', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Muted Foreground"
              color={colors.mutedForeground}
              onChange={color => handleColorChange('mutedForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Destructive Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Destructive Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Destructive"
              color={colors.destructive}
              onChange={color => handleColorChange('destructive', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Destructive Foreground"
              color={colors.destructiveForeground}
              onChange={color => handleColorChange('destructiveForeground', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Border & Input Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Border & Input Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Border"
              color={colors.border}
              onChange={color => handleColorChange('border', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Input"
              color={colors.input}
              onChange={color => handleColorChange('input', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Ring"
              color={colors.ring}
              onChange={color => handleColorChange('ring', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Chart Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Chart Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Chart 1"
              color={colors.chart1 || { h: 210, s: 93, l: 61 }}
              onChange={color => handleColorChange('chart1', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Chart 2"
              color={colors.chart2 || { h: 150, s: 87, l: 42 }}
              onChange={color => handleColorChange('chart2', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Chart 3"
              color={colors.chart3 || { h: 40, s: 92, l: 56 }}
              onChange={color => handleColorChange('chart3', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Chart 4"
              color={colors.chart4 || { h: 120, s: 63, l: 48 }}
              onChange={color => handleColorChange('chart4', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Chart 5"
              color={colors.chart5 || { h: 340, s: 91, l: 61 }}
              onChange={color => handleColorChange('chart5', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Sidebar Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Sidebar Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <ColorPicker
              label="Sidebar Background"
              color={colors.sidebarBackground || colors.background}
              onChange={color => handleColorChange('sidebarBackground', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Foreground"
              color={colors.sidebarForeground || colors.foreground}
              onChange={color => handleColorChange('sidebarForeground', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Primary"
              color={colors.sidebarPrimary || colors.primary}
              onChange={color => handleColorChange('sidebarPrimary', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Primary Foreground"
              color={colors.sidebarPrimaryForeground || colors.primaryForeground}
              onChange={color => handleColorChange('sidebarPrimaryForeground', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Accent"
              color={colors.sidebarAccent || colors.accent}
              onChange={color => handleColorChange('sidebarAccent', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Accent Foreground"
              color={colors.sidebarAccentForeground || colors.accentForeground}
              onChange={color => handleColorChange('sidebarAccentForeground', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Border"
              color={colors.sidebarBorder || colors.border}
              onChange={color => handleColorChange('sidebarBorder', color)}
              colorFamilies={colorFamilies}
            />
            <ColorPicker
              label="Sidebar Ring"
              color={colors.sidebarRing || colors.ring}
              onChange={color => handleColorChange('sidebarRing', color)}
              colorFamilies={colorFamilies}
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Gradient Colors */}
        <Collapsible className="rounded-lg border">
          <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
            <span className="text-lg font-semibold">Gradient Colors</span>
            <span className="text-sm">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-4 p-4">
            <GradientEditor
              label="Primary Gradient"
              gradient={gradients.primary}
              onChange={gradient => handleGradientChange('primary', gradient)}
            />
            <Separator />
            <GradientEditor
              label="Secondary Gradient"
              gradient={gradients.secondary}
              onChange={gradient => handleGradientChange('secondary', gradient)}
            />
            <Separator />
            <GradientEditor
              label="Accent Gradient"
              gradient={gradients.accent}
              onChange={gradient => handleGradientChange('accent', gradient)}
            />
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
