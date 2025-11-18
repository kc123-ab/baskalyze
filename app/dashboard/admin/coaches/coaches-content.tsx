'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useState } from 'react';

const DUMMY_COACHES = [
  { id: 1, name: 'Steve Kerr', team: 'Warriors', speciality: 'Offense', experience: '25 years' },
  { id: 2, name: 'Ime Udoka', team: 'Celtics', speciality: 'Defense', experience: '10 years' },
  { id: 3, name: 'Michael Malone', team: 'Nuggets', speciality: 'Strategy', experience: '18 years' },
] as const;

export default function CoachesContent() {
  // Removed unused setCoaches
  const [coaches] = useState(DUMMY_COACHES);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = coaches.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Coach Management</h1>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
              <Plus size={20} />
              Add Coach
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search coaches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Coaches Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((coach) => (
              <div
                key={coach.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{coach.name}</h3>
                    <p className="text-muted-foreground text-sm">{coach.team}</p>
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

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Specialty:</span> {coach.speciality}
                  </p>
                  <p>
                    <span className="font-semibold">Experience:</span> {coach.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}