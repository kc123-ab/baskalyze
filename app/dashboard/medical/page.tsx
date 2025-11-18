'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AlertTriangle, Heart, Users, CheckCircle } from 'lucide-react';

export default function MedicalDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Medical Dashboard</h1>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: Users, label: 'Total Players', value: '15', color: 'primary' },
              { icon: AlertTriangle, label: 'Injured Players', value: '3', color: 'red' },
              { icon: Heart, label: 'In Recovery', value: '5', color: 'accent' },
              { icon: CheckCircle, label: 'Cleared to Play', value: '7', color: 'secondary' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${
                    stat.color === 'primary' ? 'text-primary' :
                    stat.color === 'red' ? 'text-red-500' :
                    stat.color === 'accent' ? 'text-accent' :
                    'text-secondary'
                  }`} />
                </div>
              </div>
            ))}
          </div>

          {/* Critical Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Recent Medical Events</h2>
                <div className="space-y-4">
                  {[
                    { player: 'Kevin Durant', event: 'Ankle Sprain', date: '2025-11-28', status: 'Under Treatment' },
                    { player: 'Jayson Tatum', event: 'Muscle Strain', date: '2025-11-27', status: 'Recovering' },
                    { player: 'Luka Dončić', event: 'Clearance for Play', date: '2025-11-26', status: 'Cleared' }
                  ].map((event, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                      <div>
                        <p className="font-semibold">{event.player}</p>
                        <p className="text-sm text-muted-foreground">{event.event}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-semibold ${
                          event.status === 'Cleared' ? 'text-secondary' :
                          event.status === 'Recovering' ? 'text-accent' :
                          'text-red-500'
                        }`}>
                          {event.status}
                        </p>
                        <p className="text-xs text-muted-foreground">{event.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-red-700 mb-4">Critical Alerts</h3>
                <ul className="space-y-3">
                  <li className="text-sm text-red-600">
                    <span className="font-semibold">• Urgent:</span> Kevin Durant needs evaluation
                  </li>
                  <li className="text-sm text-red-600">
                    <span className="font-semibold">• Warning:</span> 2 players approaching recovery limits
                  </li>
                  <li className="text-sm text-orange-600">
                    <span className="font-semibold">• Info:</span> Monthly medical reports due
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
