'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useAuth } from '@/lib/auth-context';
import { Users, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

export default function CoachDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Coach Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}!</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: Users, label: 'Players', value: '12', color: 'primary' },
              { icon: Calendar, label: 'Trainings This Week', value: '5', color: 'secondary' },
              { icon: TrendingUp, label: 'Avg Performance', value: '8.5/10', color: 'accent' },
              { icon: AlertCircle, label: 'Alerts', value: '2', color: 'red' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color === 'primary' ? 'text-primary' : stat.color === 'secondary' ? 'text-secondary' : stat.color === 'accent' ? 'text-accent' : 'text-red-500'}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Players Performance</h2>
                <div className="space-y-4">
                  {[
                    { name: 'LeBron James', status: 'Fit', performance: '9.2' },
                    { name: 'Giannis Antetokounmpo', status: 'Fit', performance: '9.1' },
                    { name: 'Kevin Durant', status: 'Recovering', performance: '8.5' }
                  ].map((player, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                      <div>
                        <p className="font-semibold">{player.name}</p>
                        <p className="text-sm text-muted-foreground">{player.status}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{player.performance}</p>
                        <p className="text-xs text-muted-foreground">Performance</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Upcoming Trainings</h3>
                <ul className="space-y-3">
                  <li className="p-3 bg-background rounded-lg border-l-4 border-primary">
                    <p className="font-semibold text-sm">Morning Drill</p>
                    <p className="text-xs text-muted-foreground">Today at 9:00 AM</p>
                  </li>
                  <li className="p-3 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-sm">Strength Training</p>
                    <p className="text-xs text-muted-foreground">Tomorrow at 10:00 AM</p>
                  </li>
                  <li className="p-3 bg-background rounded-lg border-l-4 border-accent">
                    <p className="font-semibold text-sm">Team Scrimmage</p>
                    <p className="text-xs text-muted-foreground">Friday at 3:00 PM</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
