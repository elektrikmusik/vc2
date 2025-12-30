'use client';

import type { ThemeConfig } from '@/types/theme';
import { Code, Download, Upload } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/shared/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shared/ui/tabs';
import { Textarea } from '@/components/shared/ui/textarea';
import { exportTheme, generateCSS } from '@/libs/theme';

type ThemeExportProps = {
  theme: ThemeConfig;
  onImport: (theme: ThemeConfig) => void;
};

export function ThemeExport({ theme, onImport }: ThemeExportProps) {
  const [importValue, setImportValue] = useState('');
  const [exportType, setExportType] = useState<'css' | 'json'>('css');

  const handleExport = () => {
    const data = exportType === 'css' ? generateCSS(theme) : JSON.stringify(exportTheme(theme), null, 2);
    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `theme-${theme.name.toLowerCase().replace(/\s+/g, '-')}.${exportType === 'css' ? 'css' : 'json'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    const data = exportType === 'css' ? generateCSS(theme) : JSON.stringify(exportTheme(theme), null, 2);
    await navigator.clipboard.writeText(data);
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importValue);
      const config = 'config' in parsed ? parsed.config : parsed;
      onImport(config);
      setImportValue('');
    } catch (error) {
      alert('Invalid JSON format. Please check your input.');
    }
  };

  const exportData = exportType === 'css' ? generateCSS(theme) : JSON.stringify(exportTheme(theme), null, 2);

  return (
    <div className="flex gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            <Code className="mr-2 h-4 w-4" />
            Export
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Export Theme</DialogTitle>
            <DialogDescription>
              Copy or download your theme configuration
            </DialogDescription>
          </DialogHeader>

          <Tabs value={exportType} onValueChange={v => setExportType(v as 'css' | 'json')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="css">CSS</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
            </TabsList>

            <TabsContent value="css" className="space-y-4">
              <Textarea
                value={exportData}
                readOnly
                className="min-h-[400px] font-mono text-xs"
              />
              <div className="flex gap-2">
                <Button onClick={handleCopy} variant="outline" className="flex-1">
                  Copy to Clipboard
                </Button>
                <Button onClick={handleExport} className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Download CSS
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="json" className="space-y-4">
              <Textarea
                value={exportData}
                readOnly
                className="min-h-[400px] font-mono text-xs"
              />
              <div className="flex gap-2">
                <Button onClick={handleCopy} variant="outline" className="flex-1">
                  Copy to Clipboard
                </Button>
                <Button onClick={handleExport} className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Download JSON
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Import Theme</DialogTitle>
            <DialogDescription>
              Paste your theme JSON configuration to import it
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Textarea
              value={importValue}
              onChange={e => setImportValue(e.target.value)}
              placeholder="Paste your theme JSON here..."
              className="min-h-[400px] font-mono text-xs"
            />
            <Button onClick={handleImport} className="w-full" disabled={!importValue}>
              Import Theme
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

