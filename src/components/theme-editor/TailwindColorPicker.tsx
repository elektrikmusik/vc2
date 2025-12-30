'use client';

import type { TailwindColorFamily, TailwindColorShade } from '@/data/tailwind-colors';
import type { HSLColor } from '@/types/theme';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/shared/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/shared/ui/collapsible';
import { Input } from '@/components/shared/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/shared/ui/popover';
import { ScrollArea } from '@/components/shared/ui/scroll-area';
import { TAILWIND_COLORS } from '@/data/tailwind-colors';
import { hslToHex } from '@/libs/theme';
import { TailwindIcon } from './TailwindIcon';

type TailwindColorPickerProps = {
  value: HSLColor;
  onChange: (color: HSLColor) => void;
  colorFamilies?: string[];
};

export function TailwindColorPicker({
  value,
  onChange,
  colorFamilies,
}: TailwindColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFamilies, setExpandedFamilies] = useState<Set<string>>(
    new Set(colorFamilies || TAILWIND_COLORS.map(f => f.name)),
  );

  const currentHex = hslToHex(value);

  // Filter colors based on search and visible families
  const filteredColors = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    let families = TAILWIND_COLORS;

    // Filter by visible families
    if (colorFamilies && colorFamilies.length > 0) {
      families = families.filter(family => colorFamilies.includes(family.name));
    }

    // Filter by search query
    if (query) {
      families = families
        .map((family) => {
          // Check if family name matches
          const familyMatches = family.displayName.toLowerCase().includes(query)
            || family.name.toLowerCase().includes(query);

          // Filter shades that match
          const matchingShades = family.shades.filter((shade) => {
            const shadeName = `${family.name}-${shade.shade}`;
            return familyMatches
              || shadeName.includes(query)
              || shade.shade.toString().includes(query);
          });

          return matchingShades.length > 0
            ? { ...family, shades: matchingShades }
            : null;
        })
        .filter((family): family is TailwindColorFamily => family !== null);
    }

    return families;
  }, [searchQuery, colorFamilies]);

  const toggleFamily = (familyName: string) => {
    const newExpanded = new Set(expandedFamilies);
    if (newExpanded.has(familyName)) {
      newExpanded.delete(familyName);
    } else {
      newExpanded.add(familyName);
    }
    setExpandedFamilies(newExpanded);
  };

  const handleColorSelect = (shade: TailwindColorShade) => {
    onChange(shade.hsl);
    setOpen(false);
  };

  const isColorSelected = (shade: TailwindColorShade): boolean => {
    return (
      shade.hsl.h === value.h
      && shade.hsl.s === value.s
      && shade.hsl.l === value.l
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-10 w-10 p-0"
          title="Select from Tailwind colors"
        >
          <TailwindIcon className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start">
        <div className="flex flex-col gap-2 p-3">
          {/* Current Color Display */}
          <div className="flex items-center gap-2 border-b pb-2">
            <div
              className="h-8 w-8 rounded border-2 border-border"
              style={{ backgroundColor: currentHex }}
            />
            <span className="font-mono text-xs text-muted-foreground">
              {currentHex.toUpperCase()}
            </span>
          </div>

          {/* Search Input */}
          <Input
            type="text"
            placeholder="Search Tailwind colors..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="h-9"
          />
        </div>

        {/* Color Families List */}
        <ScrollArea className="h-[400px]">
          <div className="space-y-2 p-3 pt-0">
            {filteredColors.length === 0
              ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No colors found matching &quot;
                    {searchQuery}
                    &quot;
                  </div>
                )
              : (
                  filteredColors.map(family => (
                    <Collapsible
                      key={family.name}
                      open={expandedFamilies.has(family.name)}
                      onOpenChange={() => toggleFamily(family.name)}
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-full justify-between px-2 font-medium"
                        >
                          <span className="capitalize">{family.displayName}</span>
                          {expandedFamilies.has(family.name)
                            ? (
                                <ChevronDown className="h-4 w-4" />
                              )
                            : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pt-2">
                        <div className="grid grid-cols-5 gap-2">
                          {family.shades.map((shade) => {
                            const isSelected = isColorSelected(shade);
                            return (
                              <button
                                key={shade.shade}
                                onClick={() => handleColorSelect(shade)}
                                className="group flex flex-col items-center gap-1 rounded-md p-2 transition-colors hover:bg-muted/50"
                                title={`${family.name}-${shade.shade}: ${shade.hex}`}
                                type="button"
                              >
                                <div
                                  className={`
                                h-10 w-10 rounded-md border-2 transition-all
                                group-hover:scale-110 group-hover:shadow-lg
                                ${
                              isSelected
                                ? 'scale-105 border-ring ring-2 ring-ring ring-offset-2 ring-offset-background'
                                : 'border-border'
                              }
                              `}
                                  style={{ backgroundColor: shade.hex }}
                                />
                                <span className="text-[10px] font-medium text-muted-foreground">
                                  {shade.shade}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))
                )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
