'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { DollarSign, TrendingUp, Users, Trophy } from 'lucide-react';

export default function OwnerDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Owner Dashboard</h1>

          {/* Financial Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: DollarSign, label: 'Total Revenue', value: '$2.5M', change: '+12% vs last quarter' },
              { icon: TrendingUp, label: 'Ticket Sales', value: '$1.8M', change: '+8% vs last quarter' },
              { icon: Users, label: 'Fan Engagement', value: '125K', change: '+15% vs last quarter' },
              { icon: Trophy, label: 'Team Performance', value: '79%', change: 'Win Rate' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-secondary">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Revenue & Expenses */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Revenue Breakdown</h2>
                <div className="space-y-4">
                  {[
                    { source: 'Ticket Sales', amount: '$1,800,000', percentage: 72 },
                    { source: 'Sponsorships', amount: '$500,000', percentage: 20 },
                    { source: 'Merchandise', amount: '$200,000', percentage: 8 }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <p className="font-semibold">{item.source}</p>
                        <p className="text-primary font-bold">{item.amount}</p>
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
            </div>

            <div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition text-left font-semibold">
                    View Contracts
                  </button>
                  <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition text-left font-semibold">
                    Manage Staff
                  </button>
                  <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition text-left font-semibold">
                    Financial Reports
                  </button>
                  <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition text-left font-semibold">
                    Stadium Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
