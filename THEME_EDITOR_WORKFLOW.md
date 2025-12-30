# Theme Editor Workflow

## Making Changes to Your Theme

The theme editor follows a safe, non-destructive workflow:

### 1. Initial Load
```
Open /theme-editor
  ↓
Reads CSS variables from global.css
  ↓
Displays current theme values
```

### 2. Edit & Experiment
```
Make changes in the editor
  ↓
Changes applied via JavaScript CSS variables
  ↓
Live preview on component showcase
  ↓
Saved to localStorage (temporary)
```

### 3. Apply to Production
```
Satisfied with changes?
  ↓
Click "Export as CSS"
  ↓
Copy generated CSS
  ↓
Paste into src/styles/global.css
  ↓
Refresh page to see permanent changes
```

## Important Notes

### The Editor Does NOT:
- ❌ Modify your `global.css` file automatically
- ❌ Commit changes to your codebase
- ❌ Affect other users or environments

### The Editor DOES:
- ✅ Read initial values from `global.css`
- ✅ Store temporary changes in browser localStorage
- ✅ Provide real-time preview
- ✅ Generate production-ready CSS for export

## Best Practices

### 1. Start Fresh
```bash
# Always start with your current theme
1. Open /theme-editor
2. Wait for "Current Theme" to load
3. Begin editing
```

### 2. Experiment Safely
```bash
# Make bold changes without risk
- All changes are temporary
- No files are modified
- Refresh to revert if needed
```

### 3. Version Control
```bash
# Before applying major theme changes
git add src/styles/global.css
git commit -m "Theme before editor changes"

# After applying exported changes
git add src/styles/global.css
git commit -m "Updated theme colors and gradients"
```

### 4. Reset When Needed
```bash
# If you want to start over:
1. Click "Reset Theme" button
   - Clears localStorage
   - Reloads from global.css
2. Or clear browser localStorage manually
3. Or just refresh the page
```

## Workflow Example

### Scenario: Updating Brand Colors

```typescript
// 1. Current state: global.css has blue primary
--color-primary: hsl(222.2 47.4% 11.2%);

// 2. Open theme editor, sees blue
// 3. Adjust primary to green using color picker
// 4. See all components update to green
// 5. Export CSS shows:
--color-primary: hsl(142 76% 36%);

// 6. Copy to global.css
--color-primary: hsl(142 76% 36%); // ✅ Now permanent

// 7. Refresh page - green is now the default
// 8. Open theme editor again - sees green as starting point
```

## Troubleshooting

### "My changes disappeared after refresh"
✅ **Expected behavior** - changes are temporary until exported to `global.css`

### "Theme editor shows old colors"
```bash
1. Check if localStorage has cached theme
2. Click "Reset Theme" to reload from global.css
3. Hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)
```

### "I want to discard all changes"
```bash
# Option 1: Use Reset button
Click "Reset Theme" in the editor

# Option 2: Clear localStorage
localStorage.removeItem('shadcn-theme-editor');

# Option 3: Don't export, just close the tab
Your global.css remains unchanged
```

## Advanced: Gradients Workflow

```typescript
// 1. Define gradient in editor
Type: linear
Angle: 135deg
Stops: [
  { position: 0%, color: hsl(222 47% 11%) },
  { position: 100%, color: hsl(217 91% 60%) }
]

// 2. Export generates:
--gradient-primary: linear-gradient(135deg,
  hsl(222 47% 11%) 0%,
  hsl(217 91% 60%) 100%
);

// 3. Use in components:
<div style={{ background: 'var(--gradient-primary)' }} />
```

## Integration Checklist

Before deploying theme changes:

- [ ] Tested light mode
- [ ] Tested dark mode
- [ ] Verified gradients render correctly
- [ ] Checked border radius on all components
- [ ] Exported CSS to `global.css`
- [ ] Committed changes to version control
- [ ] Tested in production build
- [ ] Verified with team/stakeholders

