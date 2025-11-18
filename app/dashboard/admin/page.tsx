'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Users, Trophy, Zap, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

          {/* System Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: Users, label: 'Total Players', value: '2,450' },
              { icon: Trophy, label: 'Total Teams', value: '156' },
              { icon: Zap, label: 'Active Sessions', value: '1,234' },
              { icon: BarChart3, label: 'Platform Health', value: '99.8%' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
            ))}
          </div>

          {/* Management Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Player Management', items: ['View All Players', 'Add New Player', 'Bulk Import', 'Player Analytics'] },
              { title: 'Team Management', items: ['View All Teams', 'Create Team', 'Manage Roster', 'Team Statistics'] },
              { title: 'Tournament Management', items: ['View Tournaments', 'Create Tournament', 'Schedule Matches', 'Tournament Reports'] },
              { title: 'System Management', items: ['User Roles', 'Settings', 'System Logs', 'Database Backup'] }
            ].map((section, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-muted-foreground hover:text-primary cursor-pointer">
                      <span className="text-primary">→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
