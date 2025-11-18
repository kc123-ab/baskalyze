'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BarChart3, TrendingUp, Users } from 'lucide-react';

export default function AdminStatisticsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Platform Statistics</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Users, title: 'Total Players', value: '2,450', change: '+12% vs last month' },
              { icon: BarChart3, title: 'Avg Rating', value: '7.8', change: '+0.3 vs last month' },
              { icon: TrendingUp, title: 'Active Coaches', value: '156', change: '+8 vs last month' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{stat.title}</h3>
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-secondary">{stat.change}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Player Analytics */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Player Distribution</h2>
              <div className="space-y-4">
                {[
                  { position: 'Guard', count: 652, percentage: 26 },
                  { position: 'Forward', count: 814, percentage: 33 },
                  { position: 'Center', count: 984, percentage: 41 }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <p className="font-semibold">{item.position}</p>
                      <p className="text-muted-foreground">{item.count}</p>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Performance */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Top Teams</h2>
              <ul className="space-y-4">
                {[
                  { rank: 1, name: 'Warriors', wins: 65, losses: 17, winRate: 79 },
                  { rank: 2, name: 'Celtics', wins: 64, losses: 18, winRate: 78 },
                  { rank: 3, name: 'Nuggets', wins: 61, losses: 21, winRate: 74 }
                ].map((team) => (
                  <div key={team.rank} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                    <div className="flex items-center gap-4 flex-1">
                      <span className="font-bold text-primary text-lg">#{team.rank}</span>
                      <span className="font-semibold">{team.name}</span>
                    </div>
                    <div className="flex gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Win Rate</p>
                        <p className="font-bold text-secondary">{team.winRate}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
