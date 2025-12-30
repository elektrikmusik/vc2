/**
 * Theme type definitions for shadcn/ui theme editor
 */

export type HSLColor = {
  h: number; // Hue: 0-360
  s: number; // Saturation: 0-100
  l: number; // Lightness: 0-100
};

export type GradientStop = {
  color: HSLColor;
  position: number; // 0-100
};

export type GradientType = 'linear' | 'radial' | 'conic';

export type Gradient = {
  type: GradientType;
  angle?: number; // For linear gradients (0-360)
  stops: GradientStop[];
};

export type ThemeColors = {
  background: HSLColor;
  foreground: HSLColor;
  card: HSLColor;
  cardForeground: HSLColor;
  popover: HSLColor;
  popoverForeground: HSLColor;
  primary: HSLColor;
  primaryForeground: HSLColor;
  secondary: HSLColor;
  secondaryForeground: HSLColor;
  muted: HSLColor;
  mutedForeground: HSLColor;
  accent: HSLColor;
  accentForeground: HSLColor;
  destructive: HSLColor;
  destructiveForeground: HSLColor;
  border: HSLColor;
  input: HSLColor;
  ring: HSLColor;
  chart1?: HSLColor;
  chart2?: HSLColor;
  chart3?: HSLColor;
  chart4?: HSLColor;
  chart5?: HSLColor;
  sidebarBackground?: HSLColor;
  sidebarForeground?: HSLColor;
  sidebarPrimary?: HSLColor;
  sidebarPrimaryForeground?: HSLColor;
  sidebarAccent?: HSLColor;
  sidebarAccentForeground?: HSLColor;
  sidebarBorder?: HSLColor;
  sidebarRing?: HSLColor;
};

export type ThemeGradients = {
  primary: Gradient;
  secondary: Gradient;
  accent: Gradient;
};

export type ThemeConfig = {
  name: string;
  colors: {
    light: ThemeColors;
    dark: ThemeColors;
  };
  gradients?: {
    light: ThemeGradients;
    dark: ThemeGradients;
  };
  radius: number; // Border radius in rem
};

export type ThemePreset = {
  id: string;
  name: string;
  description: string;
  config: ThemeConfig;
};

export type ColorMode = 'light' | 'dark';

export type ThemeExport = {
  version: string;
  config: ThemeConfig;
  exportedAt: string;
};
