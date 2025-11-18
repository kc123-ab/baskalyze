'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { DUMMY_PLAYERS } from '@/lib/constants';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useState } from 'react';

function PlayersContent() {
  // Removed unused setPlayers
  const [players] = useState(DUMMY_PLAYERS);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = players.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Player Management</h1>
        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
          <Plus size={20} /> Add Player
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search players..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Players Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Number</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Position</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Team</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Rating</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((player) => (
              <tr key={player.id} className="border-b border-border hover:bg-muted transition">
                <td className="px-6 py-4 font-medium">{player.name}</td>
                <td className="px-6 py-4">#{player.number}</td>
                <td className="px-6 py-4">{player.position}</td>
                <td className="px-6 py-4">{player.team}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                    {player.rating}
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
    </>
  );
}

export default function AdminPlayersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <PlayersContent />
        </div>
      </div>
      <Footer />
    </div>
  );
}