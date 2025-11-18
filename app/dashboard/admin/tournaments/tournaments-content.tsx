'use client';

import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

const DUMMY_TOURNAMENTS = [
  { id: 1, name: 'NBA Championship 2025', status: 'Ongoing', teams: 30, matches: 82 },
  { id: 2, name: 'Summer League', status: 'Upcoming', teams: 24, matches: 48 },
  { id: 3, name: 'All-Star Weekend', status: 'Completed', teams: 24, matches: 5 },
] as const;

export function TournamentsContent() {
  // Removed all unused state setters + unused Search import
  const [tournaments] = useState(DUMMY_TOURNAMENTS);
  // searchTerm state removed entirely since the input is missing anyway

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ongoing':
        return 'bg-secondary/20 text-secondary';
      case 'Upcoming':
        return 'bg-accent/20 text-accent';
      case 'Completed':
        return 'bg-muted-foreground/20 text-muted-foreground';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  return (
    <div className="flex-1 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Tournament Management</h1>
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
            <Plus size={20} /> Add Tournament
          </button>
        </div>

        {/* Tournaments Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Teams</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Matches</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tournaments.map((tournament) => (
                <tr
                  key={tournament.id}
                  className="border-b border-border hover:bg-muted transition"
                >
                  <td className="px-6 py-4 font-semibold">{tournament.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                        tournament.status
                      )}`}
                    >
                      {tournament.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{tournament.teams}</td>
                  <td className="px-6 py-4">{tournament.matches}</td>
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
  );
}