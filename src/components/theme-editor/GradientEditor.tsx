'use client';

import type { Gradient, GradientStop, GradientType } from '@/types/theme';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/shared/ui/button';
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
import { hslToString } from '@/libs/theme';
import { ColorPicker } from './ColorPicker';

type GradientEditorProps = {
  label: string;
  gradient: Gradient;
  onChange: (gradient: Gradient) => void;
};

export function GradientEditor({ label, gradient, onChange }: GradientEditorProps) {
  const handleTypeChange = (type: GradientType) => {
    onChange({ ...gradient, type });
  };

  const handleAngleChange = (value: number[]) => {
    onChange({ ...gradient, angle: value[0] ?? 0 });
  };

  const handleStopColorChange = (index: number, color: GradientStop['color']) => {
    const newStops = [...gradient.stops];
    const currentStop = newStops[index];
    if (currentStop) {
      newStops[index] = { ...currentStop, color };
      onChange({ ...gradient, stops: newStops });
    }
  };

  const handleStopPositionChange = (index: number, value: number[]) => {
    const newStops = [...gradient.stops];
    const currentStop = newStops[index];
    if (currentStop) {
      newStops[index] = { ...currentStop, position: value[0] ?? 0 };
      onChange({ ...gradient, stops: newStops });
    }
  };

  const addStop = () => {
    const lastStop = gradient.stops[gradient.stops.length - 1];
    const newPosition = gradient.stops.length > 0 && lastStop
      ? Math.min(100, lastStop.position + 20)
      : 50;

    const newStop: GradientStop = {
      color: { h: 200, s: 80, l: 50 },
      position: newPosition,
    };

    onChange({ ...gradient, stops: [...gradient.stops, newStop] });
  };

  const removeStop = (index: number) => {
    if (gradient.stops.length <= 2) {
      return; // Keep at least 2 stops
    }
    const newStops = gradient.stops.filter((_, i) => i !== index);
    onChange({ ...gradient, stops: newStops });
  };

  const generateGradientCSS = () => {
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
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">{label}</Label>
        <div
          className="h-8 w-32 rounded border-2 border-border"
          style={{ background: generateGradientCSS() }}
        />
      </div>

      <div className="space-y-3">
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Gradient Type</Label>
          <Select
            value={gradient.type}
            onValueChange={v => handleTypeChange(v as GradientType)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="linear">Linear</SelectItem>
              <SelectItem value="radial">Radial</SelectItem>
              <SelectItem value="conic">Conic</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(gradient.type === 'linear' || gradient.type === 'conic') && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">
                {gradient.type === 'linear' ? 'Angle' : 'Start Angle'}
              </Label>
              <span className="font-mono text-xs text-muted-foreground">
                {gradient.angle ?? 90}
                °
              </span>
            </div>
            <Slider
              value={[gradient.angle ?? 90]}
              onValueChange={handleAngleChange}
              max={360}
              step={1}
              className="w-full"
            />
          </div>
        )}

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Color Stops</Label>
            <Button
              onClick={addStop}
              size="sm"
              variant="outline"
              className="h-7 gap-1 text-xs"
            >
              <Plus className="h-3 w-3" />
              Add Stop
            </Button>
          </div>

          {gradient.stops.map((stop, index) => (
            <div key={index} className="space-y-3 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium">
                  Stop
                  {' '}
                  {index + 1}
                </Label>
                {gradient.stops.length > 2 && (
                  <Button
                    onClick={() => removeStop(index)}
                    size="sm"
                    variant="ghost"
                    className="h-6 w-6 p-0 text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                )}
              </div>

              <ColorPicker
                label="Color"
                color={stop.color}
                onChange={color => handleStopColorChange(index, color)}
              />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-muted-foreground">Position</Label>
                  <span className="font-mono text-xs text-muted-foreground">
                    {stop.position}
                    %
                  </span>
                </div>
                <Slider
                  value={[stop.position]}
                  onValueChange={v => handleStopPositionChange(index, v)}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
