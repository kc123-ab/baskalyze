'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Calendar, Ticket, Heart, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function FanDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Fan Hub</h1>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: Calendar, label: 'Upcoming Matches', value: '12', link: '/dashboard/fan/matches' },
              { icon: Ticket, label: 'My Tickets', value: '3', link: '/dashboard/fan/tickets' },
              { icon: Heart, label: 'Favorite Teams', value: '5', link: '/dashboard/fan/favorites' },
              { icon: TrendingUp, label: 'My Predictions', value: '8', link: '/dashboard/fan/predictions' }
            ].map((stat, i) => (
              <Link
                key={i}
                href={stat.link}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
              </Link>
            ))}
          </div>

          {/* Upcoming Matches */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Upcoming Matches</h2>
                <div className="space-y-4">
                  {[
                    { team1: 'Warriors', team2: 'Celtics', date: 'Dec 1, 2025', time: '7:30 PM', status: 'Available' },
                    { team1: 'Bucks', team2: 'Nuggets', date: 'Dec 2, 2025', time: '9:00 PM', status: 'Available' },
                    { team1: 'Suns', team2: 'Lakers', date: 'Dec 3, 2025', time: '8:00 PM', status: 'Sold Out' }
                  ].map((match, i) => (
                    <div key={i} className="p-4 bg-background rounded-lg border border-border hover:border-primary transition">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-lg">{match.team1} vs {match.team2}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          match.status === 'Available' ? 'bg-secondary/20 text-secondary' : 'bg-red-500/20 text-red-600'
                        }`}>
                          {match.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{match.date} at {match.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Content */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Top Players This Week</h3>
                <ul className="space-y-3">
                  {[
                    { name: 'LeBron James', team: 'Warriors', points: 28 },
                    { name: 'Giannis A.', team: 'Bucks', points: 26 },
                    { name: 'Kevin Durant', team: 'Suns', points: 24 }
                  ].map((player, i) => (
                    <li key={i} className="flex justify-between items-center p-2 bg-background rounded-lg">
                      <span className="font-semibold text-sm">{player.name}</span>
                      <span className="text-primary font-bold">{player.points} pts</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Link href="/dashboard/fan/matches" className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-center font-semibold">
                    Book Tickets
                  </Link>
                  <Link href="/dashboard/fan/predictions" className="block px-4 py-2 border border-border rounded-lg hover:bg-background transition text-center font-semibold">
                    Make Predictions
                  </Link>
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
