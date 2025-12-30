# Theme Editor

## Overview

A visual theme editor for shadcn/ui components, inspired by [tweakcn](https://tweakcn.com). This tool allows you to customize your theme in real-time and export the configuration.

## Accessing the Theme Editor

Navigate to `/theme-editor` in your application (e.g., `http://localhost:3000/en/theme-editor` or `http://localhost:3000/fr/theme-editor` depending on your locale).

## Features

### 🎨 Real-Time Theme Customization
- **Color Editing**: Adjust HSL values for all theme colors using intuitive sliders
- **Hex Input**: Direct hex color input for precise control
- **Gradient Editor**: Create and customize gradients with multiple color stops
  - Linear, radial, and conic gradient types
  - Adjustable angles and positions
  - Multiple color stops per gradient
- **Light/Dark Mode**: Toggle between light and dark themes
- **Border Radius**: Customize the global border radius

### 📦 Theme Presets
Choose from pre-built themes:
- **Default**: Standard shadcn/ui theme
- **Ocean**: Calming blue color palette
- **Forest**: Natural green tones
- **Sunset**: Warm orange and red hues

### 🎯 Component Preview
Live preview of all shadcn components:
- Buttons (all variants and sizes)
- Inputs and Forms
- Cards
- Badges
- Alerts
- Tabs
- Switches
- Sliders
- Selects

### 💾 Export & Import
- **Export as CSS**: Get ready-to-use CSS variables
- **Export as JSON**: Full theme configuration for programmatic use
- **Import Themes**: Load previously exported theme configurations
- **Copy to Clipboard**: Quick copy functionality
- **Download Files**: Save theme as `.css` or `.json` files

### 🔄 Persistence
Theme configurations are automatically saved to `localStorage` and persist across sessions.

## How It Works

The theme editor reads the actual CSS variables from your `global.css` file at initialization:

1. **Starting Point**: When you first open the theme editor, it reads all color and radius values from your current `global.css`
2. **No Hardcoded Defaults**: The editor doesn't use hardcoded defaults - it always reflects your actual theme
3. **Edit & Preview**: Changes are applied in real-time without modifying the actual `global.css` file
4. **Export**: When satisfied, export the theme and manually update your `global.css`
5. **Reset**: The "Reset" button reloads values from `global.css`, discarding localStorage changes

## Usage

### Basic Workflow

1. **Navigate** to the theme editor route
2. **Select** a preset theme or start from the default
3. **Customize** colors and gradients using the tabbed interface:
   - **Base**: Background, foreground, card colors
   - **Theme**: Primary, secondary, accent colors
   - **Elements**: Muted, border, input, ring colors
   - **Gradients**: Custom gradients with multiple stops
   - **Other**: Popover, destructive colors
4. **Preview** your changes in real-time on the right panel
5. **Export** your theme when satisfied

### Applying Your Theme

#### CSS Export
1. Click "Export" → Select "CSS" tab
2. Copy the generated CSS
3. Paste it into your `src/styles/global.css` file (replace the existing theme variables)

#### JSON Export
1. Click "Export" → Select "JSON" tab
2. Download or copy the JSON configuration
3. Use it programmatically in your application

### Color Editing

Each color has three adjustable values:
- **Hue (H)**: 0-360° - The color itself
- **Saturation (S)**: 0-100% - Color intensity
- **Lightness (L)**: 0-100% - Brightness

You can also input hex colors directly for quick color selection.

### Theme Structure

Themes follow shadcn/ui's CSS variable structure with separate configurations for light and dark modes:

```typescript
type ThemeConfig = {
  name: string;
  colors: {
    light: ThemeColors; // Light mode colors
    dark: ThemeColors; // Dark mode colors
  };
  radius: number; // Border radius in rem
};
```

## Files and Structure

### Components
- `ThemeEditor.tsx`: Main editor interface
- `ColorPicker.tsx`: HSL/Hex color picker component
- `ThemeExport.tsx`: Export/import functionality
- `ComponentShowcase.tsx`: Preview panel with all components
- `ComponentCard.tsx`: Individual component preview wrapper

### Utilities
- `src/libs/theme.ts`: Theme utilities and presets
- `src/types/theme.ts`: TypeScript type definitions
- `src/hooks/useThemeEditor.ts`: Theme state management hook

### Route
- `src/app/[locale]/theme-editor/page.tsx`: Theme editor page

## Tips

1. **Start with a preset**: Choose a preset close to your desired theme, then customize
2. **Light and Dark**: Remember to customize both light and dark modes
3. **Test contrast**: Ensure sufficient contrast between foreground and background colors for accessibility
4. **Border radius**: Even small changes (0.1rem) can significantly impact the design feel
5. **Save frequently**: Export your theme periodically to avoid losing work
6. **Use hex for speed**: If you know the exact color, hex input is faster than sliders

## Keyboard Shortcuts

- Slider controls: Use arrow keys for fine adjustments
- Tab navigation: Navigate through form fields efficiently

## Browser Compatibility

The theme editor works in all modern browsers that support:
- CSS Custom Properties (CSS Variables)
- LocalStorage API
- ES2020+ JavaScript features

## Development Notes

### Adding New Color Variables

To add a new color variable:

1. Update `src/types/theme.ts` - Add to `ThemeColors` type
2. Update `src/libs/theme.ts` - Add to `defaultTheme` and all presets
3. Update `src/components/theme-editor/ThemeEditor.tsx` - Add ColorPicker in appropriate tab
4. Update `src/styles/global.css` - Add CSS variable

### Creating New Presets

Add new presets to the `themePresets` array in `src/libs/theme.ts`
```

## Troubleshooting

### Theme not applying
- Clear browser cache and localStorage
- Check browser console for errors
- Ensure CSS variables are properly defined in global.css

### Export not working
- Check browser permissions for clipboard access
- Try downloading instead of copying
- Verify JSON format before importing

### Colors look wrong
- Verify HSL values are within valid ranges (H: 0-360, S: 0-100, L: 0-100)
- Check both light and dark mode configurations
- Ensure proper contrast ratios

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [tweakcn (Inspiration)](https://tweakcn.com)
- [HSL Color Picker](https://hslpicker.com)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
