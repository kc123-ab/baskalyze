'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { DUMMY_PLAYERS } from '@/lib/constants';
import { Heart, Activity, AlertCircle } from 'lucide-react'; // Removed unused TrendingUp
import { useState } from 'react';

const PLAYER_FITNESS = [
  { playerId: 1, status: 'Fit', heartRate: 72, restDays: 0, injuries: [] },
  { playerId: 2, status: 'Fit', heartRate: 68, restDays: 0, injuries: [] },
  { playerId: 3, status: 'Recovering', heartRate: 85, restDays: 2, injuries: ['Ankle Strain'] },
] as const;

export default function CoachPlayersPage() {
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);

  const getPlayerFitness = (playerId: number) => {
    return PLAYER_FITNESS.find((pf) => pf.playerId === playerId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Fit':
        return 'bg-secondary/20 text-secondary';
      case 'Recovering':
        return 'bg-accent/20 text-accent';
      case 'Injured':
        return 'bg-red-500/20 text-red-600';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Players Management</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Players List */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="bg-muted p-4 border-b border-border">
                  <h2 className="font-bold text-lg">Team Players</h2>
                </div>
                <div className="divide-y divide-border">
                  {DUMMY_PLAYERS.map((player) => {
                    const fitness = getPlayerFitness(player.id);
                    return (
                      <div
                        key={player.id}
                        onClick={() => setSelectedPlayer(player.id)}
                        className={`p-4 cursor-pointer transition hover:bg-muted ${
                          selectedPlayer === player.id ? 'bg-muted' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-bold text-lg">{player.name}</p>
                            <p className="text-sm text-muted-foreground">
                              #{player.number} • {player.position}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                                fitness?.status ?? ''
                              )}`}
                            >
                              {fitness?.status ?? 'Unknown'}
                            </span>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">Rating</p>
                              <p className="font-bold text-primary">{player.rating}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Player Details */}
            <div>
              {selectedPlayer ? (
                (() => {
                  const player = DUMMY_PLAYERS.find((p) => p.id === selectedPlayer);
                  const fitness = getPlayerFitness(selectedPlayer);

                  if (!player || !fitness) {
                    return <div className="text-center text-muted-foreground">Player not found</div>;
                  }

                  return (
                    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{player.name}</h3>
                        <p className="text-muted-foreground">{player.position}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 bg-background rounded-lg border border-border">
                          <div className="flex items-center gap-2 mb-2">
                            <Heart className="w-5 h-5 text-red-500" />
                            <p className="font-semibold">Heart Rate</p>
                          </div>
                          <p className="text-3xl font-bold">
                            {fitness.heartRate}{' '}
                            <span className="text-lg text-muted-foreground">bpm</span>
                          </p>
                        </div>

                        <div className="p-4 bg-background rounded-lg border border-border">
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-5 h-5 text-secondary" />
                            <p className="font-semibold">Status</p>
                          </div>
                          <p className="text-2xl font-bold text-secondary">{fitness.status}</p>
                        </div>

                        {fitness.restDays > 0 && (
                          <div className="p-4 bg-accent/20 rounded-lg border border-accent">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle className="w-5 h-5 text-accent" />
                              <p className="font-semibold">Rest Days</p>
                            </div>
                            <p className="text-2xl font-bold text-accent">{fitness.restDays}</p>
                          </div>
                        )}

                        {fitness.injuries.length > 0 && (
                          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                            <p className="font-semibold text-red-700 mb-2">Injuries</p>
                            <ul className="space-y-1">
                              {fitness.injuries.map((injury, i) => (
                                <li key={i} className="text-sm text-red-600">• {injury}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                        Update Fitness
                      </button>
                    </div>
                  );
                })()
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                  Select a player to view details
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