import type {
  ColorMode,
  Gradient,
  HSLColor,
  ThemeColors,
  ThemeConfig,
  ThemeExport,
  ThemePreset,
} from '@/types/theme';

/**
 * Convert HSL color object to CSS variable string
 */
export function hslToString(color: HSLColor): string {
  return `${color.h} ${color.s}% ${color.l}%`;
}

/**
 * Parse CSS variable string to HSL color object
 */
export function stringToHSL(str: string): HSLColor {
  const parts = str.split(' ');
  return {
    h: Number.parseFloat(parts[0] ?? '0'),
    s: Number.parseFloat(parts[1] ?? '0'),
    l: Number.parseFloat(parts[2] ?? '0'),
  };
}

/**
 * Read current theme from CSS variables in the document
 */
export function readThemeFromDOM(): ThemeConfig {
  const root = document.documentElement;
  const rootStyle = getComputedStyle(root);

  // Helper to read a CSS variable
  const readVar = (name: string): string => {
    return rootStyle.getPropertyValue(name).trim();
  };

  // Read light mode colors from :root
  const lightColors: ThemeColors = {
    background: stringToHSL(readVar('--background')),
    foreground: stringToHSL(readVar('--foreground')),
    card: stringToHSL(readVar('--card')),
    cardForeground: stringToHSL(readVar('--card-foreground')),
    popover: stringToHSL(readVar('--popover')),
    popoverForeground: stringToHSL(readVar('--popover-foreground')),
    primary: stringToHSL(readVar('--primary')),
    primaryForeground: stringToHSL(readVar('--primary-foreground')),
    secondary: stringToHSL(readVar('--secondary')),
    secondaryForeground: stringToHSL(readVar('--secondary-foreground')),
    muted: stringToHSL(readVar('--muted')),
    mutedForeground: stringToHSL(readVar('--muted-foreground')),
    accent: stringToHSL(readVar('--accent')),
    accentForeground: stringToHSL(readVar('--accent-foreground')),
    destructive: stringToHSL(readVar('--destructive')),
    destructiveForeground: stringToHSL(readVar('--destructive-foreground')),
    border: stringToHSL(readVar('--border')),
    input: stringToHSL(readVar('--input')),
    ring: stringToHSL(readVar('--ring')),
    chart1: readVar('--chart1') ? stringToHSL(readVar('--chart1')) : undefined,
    chart2: readVar('--chart2') ? stringToHSL(readVar('--chart2')) : undefined,
    chart3: readVar('--chart3') ? stringToHSL(readVar('--chart3')) : undefined,
    chart4: readVar('--chart4') ? stringToHSL(readVar('--chart4')) : undefined,
    chart5: readVar('--chart5') ? stringToHSL(readVar('--chart5')) : undefined,
    sidebarBackground: readVar('--sidebar-background') ? stringToHSL(readVar('--sidebar-background')) : undefined,
    sidebarForeground: readVar('--sidebar-foreground') ? stringToHSL(readVar('--sidebar-foreground')) : undefined,
    sidebarPrimary: readVar('--sidebar-primary') ? stringToHSL(readVar('--sidebar-primary')) : undefined,
    sidebarPrimaryForeground: readVar('--sidebar-primary-foreground') ? stringToHSL(readVar('--sidebar-primary-foreground')) : undefined,
    sidebarAccent: readVar('--sidebar-accent') ? stringToHSL(readVar('--sidebar-accent')) : undefined,
    sidebarAccentForeground: readVar('--sidebar-accent-foreground') ? stringToHSL(readVar('--sidebar-accent-foreground')) : undefined,
    sidebarBorder: readVar('--sidebar-border') ? stringToHSL(readVar('--sidebar-border')) : undefined,
    sidebarRing: readVar('--sidebar-ring') ? stringToHSL(readVar('--sidebar-ring')) : undefined,
  };

  // Temporarily add dark class to read dark mode values
  const hadDarkClass = root.classList.contains('dark');
  if (!hadDarkClass) {
    root.classList.add('dark');
  }

  const darkStyle = getComputedStyle(root);
  const readDarkVar = (name: string): string => {
    return darkStyle.getPropertyValue(name).trim();
  };

  const darkColors: ThemeColors = {
    background: stringToHSL(readDarkVar('--background')),
    foreground: stringToHSL(readDarkVar('--foreground')),
    card: stringToHSL(readDarkVar('--card')),
    cardForeground: stringToHSL(readDarkVar('--card-foreground')),
    popover: stringToHSL(readDarkVar('--popover')),
    popoverForeground: stringToHSL(readDarkVar('--popover-foreground')),
    primary: stringToHSL(readDarkVar('--primary')),
    primaryForeground: stringToHSL(readDarkVar('--primary-foreground')),
    secondary: stringToHSL(readDarkVar('--secondary')),
    secondaryForeground: stringToHSL(readDarkVar('--secondary-foreground')),
    muted: stringToHSL(readDarkVar('--muted')),
    mutedForeground: stringToHSL(readDarkVar('--muted-foreground')),
    accent: stringToHSL(readDarkVar('--accent')),
    accentForeground: stringToHSL(readDarkVar('--accent-foreground')),
    destructive: stringToHSL(readDarkVar('--destructive')),
    destructiveForeground: stringToHSL(readDarkVar('--destructive-foreground')),
    border: stringToHSL(readDarkVar('--border')),
    input: stringToHSL(readDarkVar('--input')),
    ring: stringToHSL(readDarkVar('--ring')),
    chart1: readDarkVar('--chart1') ? stringToHSL(readDarkVar('--chart1')) : undefined,
    chart2: readDarkVar('--chart2') ? stringToHSL(readDarkVar('--chart2')) : undefined,
    chart3: readDarkVar('--chart3') ? stringToHSL(readDarkVar('--chart3')) : undefined,
    chart4: readDarkVar('--chart4') ? stringToHSL(readDarkVar('--chart4')) : undefined,
    chart5: readDarkVar('--chart5') ? stringToHSL(readDarkVar('--chart5')) : undefined,
    sidebarBackground: readDarkVar('--sidebar-background') ? stringToHSL(readDarkVar('--sidebar-background')) : undefined,
    sidebarForeground: readDarkVar('--sidebar-foreground') ? stringToHSL(readDarkVar('--sidebar-foreground')) : undefined,
    sidebarPrimary: readDarkVar('--sidebar-primary') ? stringToHSL(readDarkVar('--sidebar-primary')) : undefined,
    sidebarPrimaryForeground: readDarkVar('--sidebar-primary-foreground') ? stringToHSL(readDarkVar('--sidebar-primary-foreground')) : undefined,
    sidebarAccent: readDarkVar('--sidebar-accent') ? stringToHSL(readDarkVar('--sidebar-accent')) : undefined,
    sidebarAccentForeground: readDarkVar('--sidebar-accent-foreground') ? stringToHSL(readDarkVar('--sidebar-accent-foreground')) : undefined,
    sidebarBorder: readDarkVar('--sidebar-border') ? stringToHSL(readDarkVar('--sidebar-border')) : undefined,
    sidebarRing: readDarkVar('--sidebar-ring') ? stringToHSL(readDarkVar('--sidebar-ring')) : undefined,
  };

  // Restore original dark class state
  if (!hadDarkClass) {
    root.classList.remove('dark');
  }

  // Read radius
  const radiusStr = readVar('--radius');
  const radius = Number.parseFloat(radiusStr) || 0.5;

  return {
    name: 'Current Theme',
    colors: {
      light: lightColors,
      dark: darkColors,
    },
    gradients: defaultTheme.gradients, // Use default gradients for now
    radius,
  };
}

/**
 * Convert HSL to hex color
 */
export function hslToHex(color: HSLColor): string {
  const h = color.h;
  const s = color.s / 100;
  const l = color.l / 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (h >= 300 && h < 360) {
    r = c;
    g = 0;
    b = x;
  }

  const red = Math.round((r + m) * 255);
  const green = Math.round((g + m) * 255);
  const blue = Math.round((b + m) * 255);

  return `#${red.toString(16).padStart(2, '0')}${green.toString(16).padStart(2, '0')}${blue.toString(16).padStart(2, '0')}`;
}

/**
 * Convert hex color to HSL
 */
export function hexToHSL(hex: string): HSLColor {
  // Remove # if present
  hex = hex.replace('#', '');

  const r = Number.parseInt(hex.substring(0, 2), 16) / 255;
  const g = Number.parseInt(hex.substring(2, 4), 16) / 255;
  const b = Number.parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * Default theme configuration (Slate theme)
 */
export const defaultTheme: ThemeConfig = {
  name: 'Default',
  colors: {
    light: {
      background: { h: 0, s: 0, l: 100 },
      foreground: { h: 222.2, s: 84, l: 4.9 },
      card: { h: 0, s: 0, l: 100 },
      cardForeground: { h: 222.2, s: 84, l: 4.9 },
      popover: { h: 0, s: 0, l: 100 },
      popoverForeground: { h: 222.2, s: 84, l: 4.9 },
      primary: { h: 222.2, s: 47.4, l: 11.2 },
      primaryForeground: { h: 210, s: 40, l: 98 },
      secondary: { h: 210, s: 40, l: 96.1 },
      secondaryForeground: { h: 222.2, s: 47.4, l: 11.2 },
      muted: { h: 210, s: 40, l: 96.1 },
      mutedForeground: { h: 215.4, s: 16.3, l: 46.9 },
      accent: { h: 210, s: 40, l: 96.1 },
      accentForeground: { h: 222.2, s: 47.4, l: 11.2 },
      destructive: { h: 0, s: 84.2, l: 60.2 },
      destructiveForeground: { h: 210, s: 40, l: 98 },
      border: { h: 214.3, s: 31.8, l: 91.4 },
      input: { h: 214.3, s: 31.8, l: 91.4 },
      ring: { h: 222.2, s: 84, l: 4.9 },
      chart1: { h: 210, s: 93, l: 61 },
      chart2: { h: 150, s: 87, l: 42 },
      chart3: { h: 40, s: 92, l: 56 },
      chart4: { h: 120, s: 63, l: 48 },
      chart5: { h: 340, s: 91, l: 61 },
      sidebarBackground: { h: 0, s: 0, l: 100 },
      sidebarForeground: { h: 222.2, s: 84, l: 4.9 },
      sidebarPrimary: { h: 222.2, s: 47.4, l: 11.2 },
      sidebarPrimaryForeground: { h: 210, s: 40, l: 98 },
      sidebarAccent: { h: 210, s: 40, l: 96.1 },
      sidebarAccentForeground: { h: 222.2, s: 47.4, l: 11.2 },
      sidebarBorder: { h: 214.3, s: 31.8, l: 91.4 },
      sidebarRing: { h: 222.2, s: 84, l: 4.9 },
    },
    dark: {
      background: { h: 222.2, s: 84, l: 4.9 },
      foreground: { h: 210, s: 40, l: 98 },
      card: { h: 222.2, s: 84, l: 4.9 },
      cardForeground: { h: 210, s: 40, l: 98 },
      popover: { h: 222.2, s: 84, l: 4.9 },
      popoverForeground: { h: 210, s: 40, l: 98 },
      primary: { h: 210, s: 40, l: 98 },
      primaryForeground: { h: 222.2, s: 47.4, l: 11.2 },
      secondary: { h: 217.2, s: 32.6, l: 17.5 },
      secondaryForeground: { h: 210, s: 40, l: 98 },
      muted: { h: 217.2, s: 32.6, l: 17.5 },
      mutedForeground: { h: 215, s: 20.2, l: 65.1 },
      accent: { h: 217.2, s: 32.6, l: 17.5 },
      accentForeground: { h: 210, s: 40, l: 98 },
      destructive: { h: 0, s: 62.8, l: 30.6 },
      destructiveForeground: { h: 210, s: 40, l: 98 },
      border: { h: 217.2, s: 32.6, l: 17.5 },
      input: { h: 217.2, s: 32.6, l: 17.5 },
      ring: { h: 212.7, s: 26.8, l: 83.9 },
      chart1: { h: 210, s: 93, l: 61 },
      chart2: { h: 150, s: 87, l: 42 },
      chart3: { h: 40, s: 92, l: 56 },
      chart4: { h: 120, s: 63, l: 48 },
      chart5: { h: 340, s: 91, l: 61 },
      sidebarBackground: { h: 222.2, s: 84, l: 4.9 },
      sidebarForeground: { h: 210, s: 40, l: 98 },
      sidebarPrimary: { h: 210, s: 40, l: 98 },
      sidebarPrimaryForeground: { h: 222.2, s: 47.4, l: 11.2 },
      sidebarAccent: { h: 217.2, s: 32.6, l: 17.5 },
      sidebarAccentForeground: { h: 210, s: 40, l: 98 },
      sidebarBorder: { h: 217.2, s: 32.6, l: 17.5 },
      sidebarRing: { h: 212.7, s: 26.8, l: 83.9 },
    },
  },
  gradients: {
    light: {
      primary: {
        type: 'linear',
        angle: 135,
        stops: [
          { color: { h: 222.2, s: 47.4, l: 11.2 }, position: 0 },
          { color: { h: 222.2, s: 47.4, l: 25 }, position: 100 },
        ],
      },
      secondary: {
        type: 'linear',
        angle: 90,
        stops: [
          { color: { h: 210, s: 40, l: 90 }, position: 0 },
          { color: { h: 210, s: 40, l: 96.1 }, position: 100 },
        ],
      },
      accent: {
        type: 'radial',
        stops: [
          { color: { h: 210, s: 60, l: 85 }, position: 0 },
          { color: { h: 210, s: 40, l: 96.1 }, position: 100 },
        ],
      },
    },
    dark: {
      primary: {
        type: 'linear',
        angle: 135,
        stops: [
          { color: { h: 210, s: 40, l: 98 }, position: 0 },
          { color: { h: 210, s: 40, l: 70 }, position: 100 },
        ],
      },
      secondary: {
        type: 'linear',
        angle: 90,
        stops: [
          { color: { h: 217.2, s: 32.6, l: 17.5 }, position: 0 },
          { color: { h: 217.2, s: 32.6, l: 25 }, position: 100 },
        ],
      },
      accent: {
        type: 'radial',
        stops: [
          { color: { h: 217.2, s: 40, l: 25 }, position: 0 },
          { color: { h: 217.2, s: 32.6, l: 17.5 }, position: 100 },
        ],
      },
    },
  },
  radius: 0.5,
};

/**
 * Apply theme to document root
 */
export function applyTheme(config: ThemeConfig, mode: ColorMode): void {
  const root = document.documentElement;

  // Toggle dark class for Tailwind
  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  // Remove or update existing theme editor style tag
  let styleTag = document.getElementById('theme-editor-styles');
  if (!styleTag) {
    styleTag = document.createElement('style');
    styleTag.id = 'theme-editor-styles';
    document.head.appendChild(styleTag);
  }

  // Generate CSS for both light and dark modes
  const lightColors = config.colors.light;
  const darkColors = config.colors.dark;

  const lightVars = Object.entries(lightColors)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      const hslValue = hslToString(value!);
      return `--${cssVarName}: ${hslValue};\n    --color-${cssVarName}: hsl(${hslValue});`;
    })
    .join('\n    ');

  const darkVars = Object.entries(darkColors)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      const hslValue = hslToString(value!);
      return `--${cssVarName}: ${hslValue};\n    --color-${cssVarName}: hsl(${hslValue});`;
    })
    .join('\n    ');

  // Generate gradient CSS variables
  let lightGradientVars = '';
  let darkGradientVars = '';

  if (config.gradients) {
    lightGradientVars = Object.entries(config.gradients.light)
      .map(([key, gradient]) => {
        const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `--gradient-${cssVarName}: ${gradientToCSS(gradient)};`;
      })
      .join('\n      ');

    darkGradientVars = Object.entries(config.gradients.dark)
      .map(([key, gradient]) => {
        const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `--gradient-${cssVarName}: ${gradientToCSS(gradient)};`;
      })
      .join('\n      ');
  }

  // Create CSS rules with proper specificity
  styleTag.textContent = `
    :root {
      ${lightVars}
      --radius: ${config.radius}rem;${lightGradientVars ? `\n      ${lightGradientVars}` : ''}
    }
    
    .dark {
      ${darkVars}${darkGradientVars ? `\n      ${darkGradientVars}` : ''}
    }
  `;
}

/**
 * Export theme configuration as JSON
 */
export function exportTheme(config: ThemeConfig): ThemeExport {
  return {
    version: '1.0.0',
    config,
    exportedAt: new Date().toISOString(),
  };
}

/**
 * Generate gradient CSS from gradient config
 */
export function gradientToCSS(gradient: Gradient): string {
  const sortedStops = [...gradient.stops].sort((a, b) => a.position - b.position);
  const stopsCSS = sortedStops
    .map(stop => `hsl(${hslToString(stop.color)}) ${stop.position}%`)
    .join(', ');

  if (gradient.type === 'linear') {
    return `linear-gradient(${gradient.angle ?? 90}deg, ${stopsCSS})`;
  } else if (gradient.type === 'radial') {
    return `radial-gradient(circle, ${stopsCSS})`;
  } else {
    return `conic-gradient(from ${gradient.angle ?? 0}deg, ${stopsCSS})`;
  }
}

/**
 * Generate CSS code from theme configuration
 */
export function generateCSS(config: ThemeConfig): string {
  const lightColors = Object.entries(config.colors.light)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `    --${cssVarName}: ${hslToString(value!)};`;
    })
    .join('\n');

  const darkColors = Object.entries(config.colors.dark)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `    --${cssVarName}: ${hslToString(value!)};`;
    })
    .join('\n');

  let lightGradientsCSS = '';
  let darkGradientsCSS = '';

  if (config.gradients) {
    lightGradientsCSS = Object.entries(config.gradients.light)
      .map(([key, value]) => {
        const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `    --gradient-${cssVarName}: ${gradientToCSS(value)};`;
      })
      .join('\n');

    darkGradientsCSS = Object.entries(config.gradients.dark)
      .map(([key, value]) => {
        const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `    --gradient-${cssVarName}: ${gradientToCSS(value)};`;
      })
      .join('\n');
  }

  return `@layer base {
  :root {
${lightColors}
    --radius: ${config.radius}rem;${lightGradientsCSS ? `\n\n    /* Gradients */\n${lightGradientsCSS}` : ''}
  }

  .dark {
${darkColors}${darkGradientsCSS ? `\n\n    /* Gradients */\n${darkGradientsCSS}` : ''}
  }
}`;
}

/**
 * Theme presets
 */
export const themePresets: ThemePreset[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'The default shadcn/ui theme',
    config: defaultTheme,
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'A calming blue ocean theme',
    config: {
      name: 'Ocean',
      colors: {
        light: {
          background: { h: 0, s: 0, l: 100 },
          foreground: { h: 222, s: 47, l: 11 },
          card: { h: 0, s: 0, l: 100 },
          cardForeground: { h: 222, s: 47, l: 11 },
          popover: { h: 0, s: 0, l: 100 },
          popoverForeground: { h: 222, s: 47, l: 11 },
          primary: { h: 199, s: 89, l: 48 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 210, s: 40, l: 96 },
          secondaryForeground: { h: 222, s: 47, l: 11 },
          muted: { h: 210, s: 40, l: 96 },
          mutedForeground: { h: 215, s: 16, l: 47 },
          accent: { h: 210, s: 40, l: 96 },
          accentForeground: { h: 222, s: 47, l: 11 },
          destructive: { h: 0, s: 84, l: 60 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 214, s: 32, l: 91 },
          input: { h: 214, s: 32, l: 91 },
          ring: { h: 199, s: 89, l: 48 },
        },
        dark: {
          background: { h: 222, s: 47, l: 11 },
          foreground: { h: 210, s: 40, l: 98 },
          card: { h: 222, s: 47, l: 11 },
          cardForeground: { h: 210, s: 40, l: 98 },
          popover: { h: 222, s: 47, l: 11 },
          popoverForeground: { h: 210, s: 40, l: 98 },
          primary: { h: 199, s: 89, l: 48 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 217, s: 33, l: 17 },
          secondaryForeground: { h: 210, s: 40, l: 98 },
          muted: { h: 217, s: 33, l: 17 },
          mutedForeground: { h: 215, s: 20, l: 65 },
          accent: { h: 217, s: 33, l: 17 },
          accentForeground: { h: 210, s: 40, l: 98 },
          destructive: { h: 0, s: 63, l: 31 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 217, s: 33, l: 17 },
          input: { h: 217, s: 33, l: 17 },
          ring: { h: 199, s: 89, l: 48 },
        },
      },
      radius: 0.5,
    },
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'A natural green forest theme',
    config: {
      name: 'Forest',
      colors: {
        light: {
          background: { h: 0, s: 0, l: 100 },
          foreground: { h: 120, s: 25, l: 15 },
          card: { h: 0, s: 0, l: 100 },
          cardForeground: { h: 120, s: 25, l: 15 },
          popover: { h: 0, s: 0, l: 100 },
          popoverForeground: { h: 120, s: 25, l: 15 },
          primary: { h: 142, s: 71, l: 45 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 120, s: 20, l: 95 },
          secondaryForeground: { h: 120, s: 25, l: 15 },
          muted: { h: 120, s: 20, l: 95 },
          mutedForeground: { h: 120, s: 10, l: 50 },
          accent: { h: 120, s: 20, l: 95 },
          accentForeground: { h: 120, s: 25, l: 15 },
          destructive: { h: 0, s: 84, l: 60 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 120, s: 20, l: 90 },
          input: { h: 120, s: 20, l: 90 },
          ring: { h: 142, s: 71, l: 45 },
        },
        dark: {
          background: { h: 120, s: 25, l: 8 },
          foreground: { h: 120, s: 20, l: 95 },
          card: { h: 120, s: 25, l: 8 },
          cardForeground: { h: 120, s: 20, l: 95 },
          popover: { h: 120, s: 25, l: 8 },
          popoverForeground: { h: 120, s: 20, l: 95 },
          primary: { h: 142, s: 71, l: 45 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 120, s: 20, l: 15 },
          secondaryForeground: { h: 120, s: 20, l: 95 },
          muted: { h: 120, s: 20, l: 15 },
          mutedForeground: { h: 120, s: 10, l: 65 },
          accent: { h: 120, s: 20, l: 15 },
          accentForeground: { h: 120, s: 20, l: 95 },
          destructive: { h: 0, s: 63, l: 31 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 120, s: 20, l: 15 },
          input: { h: 120, s: 20, l: 15 },
          ring: { h: 142, s: 71, l: 45 },
        },
      },
      radius: 0.5,
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    description: 'A warm sunset-inspired theme',
    config: {
      name: 'Sunset',
      colors: {
        light: {
          background: { h: 0, s: 0, l: 100 },
          foreground: { h: 25, s: 47, l: 11 },
          card: { h: 0, s: 0, l: 100 },
          cardForeground: { h: 25, s: 47, l: 11 },
          popover: { h: 0, s: 0, l: 100 },
          popoverForeground: { h: 25, s: 47, l: 11 },
          primary: { h: 24, s: 95, l: 53 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 30, s: 40, l: 96 },
          secondaryForeground: { h: 25, s: 47, l: 11 },
          muted: { h: 30, s: 40, l: 96 },
          mutedForeground: { h: 30, s: 16, l: 47 },
          accent: { h: 30, s: 40, l: 96 },
          accentForeground: { h: 25, s: 47, l: 11 },
          destructive: { h: 0, s: 84, l: 60 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 30, s: 32, l: 91 },
          input: { h: 30, s: 32, l: 91 },
          ring: { h: 24, s: 95, l: 53 },
        },
        dark: {
          background: { h: 25, s: 47, l: 11 },
          foreground: { h: 30, s: 40, l: 98 },
          card: { h: 25, s: 47, l: 11 },
          cardForeground: { h: 30, s: 40, l: 98 },
          popover: { h: 25, s: 47, l: 11 },
          popoverForeground: { h: 30, s: 40, l: 98 },
          primary: { h: 24, s: 95, l: 53 },
          primaryForeground: { h: 0, s: 0, l: 100 },
          secondary: { h: 30, s: 33, l: 17 },
          secondaryForeground: { h: 30, s: 40, l: 98 },
          muted: { h: 30, s: 33, l: 17 },
          mutedForeground: { h: 30, s: 20, l: 65 },
          accent: { h: 30, s: 33, l: 17 },
          accentForeground: { h: 30, s: 40, l: 98 },
          destructive: { h: 0, s: 63, l: 31 },
          destructiveForeground: { h: 210, s: 40, l: 98 },
          border: { h: 30, s: 33, l: 17 },
          input: { h: 30, s: 33, l: 17 },
          ring: { h: 24, s: 95, l: 53 },
        },
      },
      radius: 0.5,
    },
  },
];
