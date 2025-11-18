'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus, Edit2, Trash2, Shield, Eye } from 'lucide-react';
import { useState } from 'react';

const DUMMY_STRATEGIES = [
  { id: 1, name: 'Defensive Zone', opponent: 'Warriors', date: '2025-11-28', type: '3-2 Zone', notes: 'Effective against three-point shooters' },
  { id: 2, name: 'Fast Break Offense', opponent: 'Celtics', date: '2025-12-01', type: 'Transition', notes: 'High-paced offensive scheme' },
  { id: 3, name: 'Pick and Roll', opponent: 'Bucks', date: '2025-12-03', type: 'Set Play', notes: 'Focus on post players' }
];

export default function CoachStrategyPage() {
  const [strategies] = useState(DUMMY_STRATEGIES);
  const [showForm, setShowForm] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Match Strategies</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
            >
              <Plus size={20} /> New Strategy
            </button>
          </div>

          {showForm && (
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">Create New Strategy</h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Strategy Name" className="px-4 py-2 border border-border rounded-lg" required />
                <input type="text" placeholder="Opponent Team" className="px-4 py-2 border border-border rounded-lg" required />
                <input type="date" className="px-4 py-2 border border-border rounded-lg" required />
                <select className="px-4 py-2 border border-border rounded-lg" required>
                  <option>Defensive</option>
                  <option>Offensive</option>
                  <option>Mixed</option>
                </select>
                <textarea placeholder="Strategy Notes" rows={3} className="md:col-span-2 px-4 py-2 border border-border rounded-lg" />
                <div className="flex gap-4 md:col-span-2">
                  <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
                    Save Strategy
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Strategies List */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {strategies.map((strategy) => (
                  <div
                    key={strategy.id}
                    onClick={() => setSelectedStrategy(strategy.id)}
                    className={`p-6 border border-border rounded-lg cursor-pointer transition ${
                      selectedStrategy === strategy.id ? 'bg-muted border-primary' : 'bg-card hover:border-primary'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{strategy.name}</h3>
                        <p className="text-sm text-muted-foreground">vs {strategy.opponent} • {strategy.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-background rounded-lg">
                          <Edit2 size={18} className="text-primary" />
                        </button>
                        <button className="p-2 hover:bg-background rounded-lg">
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-4 h-4 text-primary" />
                      <span>{strategy.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategy Details */}
            <div>
              {selectedStrategy ? (
                (() => {
                  const strategy = strategies.find(s => s.id === selectedStrategy);
                  return (
                    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{strategy?.name}</h3>
                        <p className="text-muted-foreground">Opponent: {strategy?.opponent}</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Strategy Type</p>
                          <p className="font-bold text-lg">{strategy?.type}</p>
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Match Date</p>
                          <p className="font-bold text-lg">{strategy?.date}</p>
                        </div>

                        <div className="p-4 bg-background rounded-lg border border-border">
                          <p className="text-sm text-muted-foreground mb-2">Notes</p>
                          <p>{strategy?.notes}</p>
                        </div>
                      </div>

                      <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold flex items-center justify-center gap-2">
                        <Eye size={20} /> View Video Analysis
                      </button>
                    </div>
                  );
                })()
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                  Select a strategy to view details
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
