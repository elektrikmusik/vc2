'use client';

import type { HSLColor } from '@/types/theme';
import { useEffect, useRef, useState } from 'react';
import { HslColorPicker } from 'react-colorful';
import { Button } from '@/components/shared/ui/button';
import { Input } from '@/components/shared/ui/input';
import { Label } from '@/components/shared/ui/label';
import { hslToHex } from '@/libs/theme';
import { TailwindColorPicker } from './TailwindColorPicker';

type ColorPickerProps = {
  label: string;
  color: HSLColor;
  onChange: (color: HSLColor) => void;
  colorFamilies?: string[];
};

export function ColorPicker({ label, color, onChange, colorFamilies }: ColorPickerProps) {
  const [inputValue, setInputValue] = useState(`${color.h} ${color.s}% ${color.l}%`);
  const [showAdvancedPicker, setShowAdvancedPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(`${color.h} ${color.s}% ${color.l}%`);
  }, [color]);

  // Click outside to close
  useEffect(() => {
    if (!showAdvancedPicker) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setShowAdvancedPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAdvancedPicker]);

  const handleInputChange = (value: string) => {
    setInputValue(value);

    // Parse HSL format: "210 40% 98%" or "210 40 98"
    const match = value.match(/^(\d+)\s+(\d+)%?\s+(\d+)%?$/);
    if (match) {
      const h = Number.parseInt(match[1] ?? '0', 10);
      const s = Number.parseInt(match[2] ?? '0', 10);
      const l = Number.parseInt(match[3] ?? '0', 10);

      if (h >= 0 && h <= 360 && s >= 0 && s <= 100 && l >= 0 && l <= 100) {
        onChange({ h, s, l });
      }
    }
  };

  const handleAdvancedPickerChange = (hslColor: { h: number; s: number; l: number }) => {
    onChange({
      h: Math.round(hslColor.h),
      s: Math.round(hslColor.s),
      l: Math.round(hslColor.l),
    });
  };

  // Convert HSL to format react-colorful expects
  const reactColorfulHSL = { h: color.h, s: color.s, l: color.l };

  // Get hex color for the preview button
  const hexColor = hslToHex(color);

  return (
    <div className="space-y-2">
      {/* Label */}
      <Label className="text-sm font-medium">{label}</Label>

      {/* Color Picker Controls */}
      <div className="flex items-center gap-2">
        {/* Color Preview Button */}
        <div ref={pickerRef} className="relative flex-shrink-0">
          <Button
            type="button"
            onClick={() => setShowAdvancedPicker(!showAdvancedPicker)}
            className="h-10 w-12 rounded-md border p-0"
            style={{ backgroundColor: hexColor }}
            title="Click to open color picker"
          />

          {/* Advanced Color Picker */}
          {showAdvancedPicker && (
            <div className="absolute top-full left-0 z-50 mt-2 w-[280px] rounded-lg border bg-card p-4 shadow-lg">
              <HslColorPicker
                color={reactColorfulHSL}
                onChange={handleAdvancedPickerChange}
              />
              <style jsx global>
                {`
                .react-colorful {
                  width: 248px !important;
                  height: 200px;
                }
                .react-colorful__saturation {
                  border-radius: var(--radius-sm);
                  border-bottom: none;
                }
                .react-colorful__hue,
                .react-colorful__alpha {
                  border-radius: var(--radius-sm);
                  height: 12px;
                  margin-top: 12px;
                }
                .react-colorful__pointer {
                  width: 20px;
                  height: 20px;
                  border-width: 3px;
                  border-color: hsl(var(--color-background));
                  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                }
                .react-colorful__hue-pointer,
                .react-colorful__alpha-pointer {
                  width: 16px;
                  height: 16px;
                }
              `}
              </style>
            </div>
          )}
        </div>

        {/* HSL Input */}
        <Input
          type="text"
          value={inputValue}
          onChange={e => handleInputChange(e.target.value)}
          className="h-10 flex-1 font-mono text-sm"
          placeholder="210 40% 98%"
        />

        {/* Tailwind Color Picker */}
        <TailwindColorPicker
          value={color}
          onChange={onChange}
          colorFamilies={colorFamilies}
        />
      </div>
    </div>
  );
}
