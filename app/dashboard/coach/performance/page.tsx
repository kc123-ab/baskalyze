'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TrendingUp, Award, BarChart3 } from 'lucide-react';

export default function CoachPerformancePage() {
  const performanceData = [
    { name: 'LeBron James', weeks: [7.8, 8.1, 8.4, 8.6, 9.2], overall: 8.4 },
    { name: 'Giannis Antetokounmpo', weeks: [7.5, 7.9, 8.3, 8.7, 9.1], overall: 8.3 },
    { name: 'Kevin Durant', weeks: [8.0, 8.2, 8.4, 8.5, 8.5], overall: 8.3 }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Performance Analytics</h1>

          {/* Performance Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { icon: TrendingUp, label: 'Avg Team Rating', value: '8.5', change: '+0.3 vs last week' },
              { icon: Award, label: 'Best Performer', value: 'LeBron', change: '9.2 rating' },
              { icon: BarChart3, label: 'Consistency', value: '92%', change: 'Very High' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{stat.label}</h3>
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-secondary">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Player Performance Trends */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Player Performance Trends (Last 5 Weeks)</h2>
            <div className="space-y-8">
              {performanceData.map((player, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-bold text-lg">{player.name}</p>
                    <p className="text-2xl font-bold text-primary">{player.overall}</p>
                  </div>
                  <div className="flex items-end gap-2 h-24">
                    {player.weeks.map((week, j) => (
                      <div key={j} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-primary to-primary/70 rounded-t-lg transition hover:opacity-80"
                          style={{ height: `${(week / 10) * 100}%` }}
                        />
                        <p className="text-xs text-muted-foreground mt-2">W{j + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Season Statistics</h3>
              <ul className="space-y-3">
                {[
                  { label: 'Total Games', value: '45' },
                  { label: 'Wins', value: '32' },
                  { label: 'Win Rate', value: '71%' },
                  { label: 'Avg Points/Game', value: '102.3' }
                ].map((stat, i) => (
                  <li key={i} className="flex justify-between p-3 bg-background rounded-lg border border-border">
                    <span className="font-medium">{stat.label}</span>
                    <span className="font-bold text-primary">{stat.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Team Metrics</h3>
              <ul className="space-y-3">
                {[
                  { label: 'Avg Height', value: '6\'10"' },
                  { label: 'Avg Age', value: '28.5 years' },
                  { label: 'Total Players', value: '15' },
                  { label: 'Average Rating', value: '8.4' }
                ].map((stat, i) => (
                  <li key={i} className="flex justify-between p-3 bg-background rounded-lg border border-border">
                    <span className="font-medium">{stat.label}</span>
                    <span className="font-bold text-primary">{stat.value}</span>
                  </li>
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
