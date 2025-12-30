'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/shared/ui/card';

type ComponentCardProps = {
  title: string;
  children: React.ReactNode;
};

export function ComponentCard({ title, children }: ComponentCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
      </CardContent>
    </Card>
  );
}

