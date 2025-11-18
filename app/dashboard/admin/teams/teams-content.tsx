'use client';

import { DUMMY_TEAMS } from '@/lib/constants';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useState } from 'react';

export function TeamsContent() {
  // Removed unused setTeams
  const [teams] = useState(DUMMY_TEAMS);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = teams.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Team Management</h1>
        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
          <Plus size={20} /> Add Team
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((team) => (
          <div
            key={team.id}
            className="bg-card border border-border rounded-lg p-6 hover:border-primary transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold">{team.name}</h3>
                <p className="text-muted-foreground text-sm">{team.city}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-background rounded-lg transition">
                  <Edit2 size={18} className="text-primary" />
                </button>
                <button className="p-2 hover:bg-background rounded-lg transition">
                  <Trash2 size={18} className="text-red-500" />
                </button>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-border">
              <div className="text-center flex-1">
                <p className="text-2xl font-bold text-green-600">{team.wins}</p>
                <p className="text-xs text-muted-foreground">Wins</p>
              </div>
              <div className="border-l border-border" />
              <div className="text-center flex-1">
                <p className="text-2xl font-bold text-red-500">{team.losses}</p>
                <p className="text-xs text-muted-foreground">Losses</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}