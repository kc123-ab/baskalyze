'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Award, TrendingUp, Users } from 'lucide-react';

export default function OwnerInsightsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Business Insights</h1>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Award, label: 'Team Win Rate', value: '79%', trend: 'up' },
              { icon: Users, label: 'Average Attendance', value: '18.5K', trend: 'up' },
              { icon: TrendingUp, label: 'Season Revenue', value: '$8.2M', trend: 'up' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-secondary">Trending {stat.trend}</p>
              </div>
            ))}
          </div>

          {/* Analysis Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Team Performance Analysis</h2>
              <ul className="space-y-4">
                {[
                  'Strong home court advantage (85% win rate)',
                  'Defensive performance improved 12%',
                  'Player acquisition strategy successful',
                  'Fan engagement up 15% year-over-year'
                ].map((point, i) => (
                  <li key={i} className="flex gap-3 p-3 bg-background rounded-lg border border-border">
                    <span className="text-primary font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Market Opportunities</h2>
              <ul className="space-y-4">
                {[
                  'Expand merchandise product line',
                  'Increase stadium capacity events',
                  'International sponsorship partnerships',
                  'Premium seating packages'
                ].map((point, i) => (
                  <li key={i} className="flex gap-3 p-3 bg-background rounded-lg border border-border">
                    <span className="text-secondary font-bold">→</span>
                    <span>{point}</span>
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
