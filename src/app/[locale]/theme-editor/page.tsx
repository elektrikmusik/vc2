import { setRequestLocale } from 'next-intl/server';
import { ComponentShowcase } from '@/components/theme-editor/ComponentShowcase';
import { ThemeEditor } from '@/components/theme-editor/ThemeEditor';

type ThemeEditorPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ThemeEditorPage(props: ThemeEditorPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div className="group/body theme-default overscroll-none antialiased [--footer-height:calc(var(--spacing)*14)] [--header-height:calc(var(--spacing)*14)] xl:[--footer-height:calc(var(--spacing)*24)]">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Theme Editor</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Customize your shadcn/ui components visually and export your theme
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr] xl:grid-cols-[500px_1fr]">
        {/* Editor Panel */}
        <div className="order-2 lg:order-1">
          <div className="theme-editor-panel sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto">
            <ThemeEditor />
          </div>
        </div>

        {/* Preview Panel */}
        <div className="order-1 lg:order-2">
          <ComponentShowcase />
        </div>
      </div>
    </div>
  );
}
