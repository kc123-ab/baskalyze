'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useState } from 'react';

const DUMMY_MATCHES = [
  { id: 1, team1: 'Warriors', team2: 'Celtics', date: '2025-12-01', time: '7:30 PM', status: 'Scheduled' },
  { id: 2, team1: 'Bucks', team2: 'Nuggets', date: '2025-11-30', time: '9:00 PM', status: 'Scheduled' },
  { id: 3, team1: 'Suns', team2: 'Lakers', date: '2025-11-28', time: '8:00 PM', status: 'Completed' },
] as const;

export function MatchesContent() {
  // Removed unused setMatches
  const [matches] = useState(DUMMY_MATCHES);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = matches.filter(
    (m) =>
      m.team1.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.team2.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Match Management</h1>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
              <Plus size={20} />
              Add Match
            </button>
  </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search matches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Matches Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Match</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Time</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((match) => (
                  <tr key={match.id} className="border-b border-border hover:bg-muted transition">
                    <td className="px-6 py-4 font-semibold">
                      {match.team1} vs {match.team2}
                    </td>
                    <td className="px-6 py-4">{match.date}</td>
                    <td className="px-6 py-4">{match.time}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          match.status === 'Scheduled'
                            ? 'bg-accent/20 text-accent'
                            : 'bg-secondary/20 text-secondary'
                        }`}
                      >
                        {match.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button className="p-2 hover:bg-background rounded-lg transition">
                        <Edit2 size={18} className="text-primary" />
                      </button>
                      <button className="p-2 hover:bg-background rounded-lg transition">
                        <Trash2 size={18} className="text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}