'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/shared/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shared/ui/tabs';
import { AgenticDashboardShowcase } from './showcases/agentic-dashboard/agentic-dashboard-showcase';
import { CardsActivityGoal } from './showcases/cards/activity-goal';
import { CardsCalendar } from './showcases/cards/calendar';
import { CardsCookieSettings } from './showcases/cards/cookie-settings';
import { CardsCreateAccount } from './showcases/cards/create-account';
import { CardsExerciseMinutes } from './showcases/cards/exercise-minutes';
import { GithubCard } from './showcases/cards/github-card';
import { CardsStats } from './showcases/cards/stats';
import { DashboardShowcase } from './showcases/dashboard/dashboard-showcase';
import Pricing2 from './showcases/pricing/pricing';
import { BlogPost } from './showcases/typography/blog-post';

export function ComponentShowcase() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Component Showcase</CardTitle>
          <CardDescription>
            Explore how your theme looks across different component styles
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="agentic">Agentic</TabsTrigger>
              <TabsTrigger value="cards">Cards</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="typography">Typography</TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-4">
              <DashboardShowcase />
            </TabsContent>

            {/* Agentic Dashboard Tab */}
            <TabsContent value="agentic" className="space-y-4">
              <AgenticDashboardShowcase />
            </TabsContent>

            {/* Cards Tab */}
            <TabsContent value="cards" className="space-y-4">
              <div className="@container grid gap-4">
                <div className="grid gap-4 @xl:grid-cols-2">
                  <CardsStats />
                  <CardsExerciseMinutes />
                </div>
                <div className="grid gap-4 @xl:grid-cols-2 @3xl:grid-cols-3">
                  <CardsActivityGoal />
                  <CardsCalendar />
                  <CardsCreateAccount />
                </div>
                <div className="grid gap-4 @xl:grid-cols-2">
                  <CardsCookieSettings />
                  <GithubCard />
                </div>
              </div>
            </TabsContent>

            {/* Pricing Tab */}
            <TabsContent value="pricing" className="space-y-4">
              <Pricing2 />
            </TabsContent>

            {/* Typography Tab */}
            <TabsContent value="typography" className="space-y-4">
              <BlogPost />
            </TabsContent>

          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
