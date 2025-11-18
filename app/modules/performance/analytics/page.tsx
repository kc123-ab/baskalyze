'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
// import { Search } from 'lucide-react';
import { useState } from 'react';

export default function PerformanceAnalyticsPage() {
  const [selectedPlayer, setSelectedPlayer] = useState(1);

  const players = [
    { id: 1, name: 'LeBron James', points: 24.5, assists: 8.2, rebounds: 7.8, fg: 51.2, rating: 9.2 },
    { id: 2, name: 'Giannis Antetokounmpo', points: 28.3, assists: 6.1, rebounds: 11.4, fg: 54.8, rating: 9.1 },
    { id: 3, name: 'Kevin Durant', points: 26.8, assists: 5.3, rebounds: 6.2, fg: 52.1, rating: 9.0 }
  ];

  const selectedData = players.find(p => p.id === selectedPlayer);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Performance Analytics</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Players List */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Select Player</h3>
                <div className="space-y-2">
                  {players.map(player => (
                    <button
                      key={player.id}
                      onClick={() => setSelectedPlayer(player.id)}
                      className={`w-full text-left p-3 rounded-lg transition ${
                        selectedPlayer === player.id
                          ? 'bg-primary text-white'
                          : 'bg-background hover:bg-muted border border-border'
                      }`}
                    >
                      <p className="font-semibold text-sm">{player.name}</p>
                      <p className={`text-xs ${selectedPlayer === player.id ? 'text-white/80' : 'text-muted-foreground'}`}>
                        Rating: {player.rating}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytics Details */}
            <div className="lg:col-span-3 space-y-6">
              {selectedData && (
                <>
                  {/* Player Overview */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h2 className="text-2xl font-bold mb-6">{selectedData.name}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {[
                        { label: 'PPG', value: selectedData.points },
                        { label: 'APG', value: selectedData.assists },
                        { label: 'RPG', value: selectedData.rebounds },
                        { label: 'FG%', value: `${selectedData.fg}%` },
                        { label: 'Rating', value: selectedData.rating }
                      ].map((stat, i) => (
                        <div key={i} className="p-4 bg-background rounded-lg border border-border text-center">
                          <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                          <p className="text-2xl font-bold text-primary">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Season Performance */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-6">Season Performance Breakdown</h3>
                    <div className="space-y-4">
                      {[
                        { category: 'Offensive Efficiency', percentage: 82 },
                        { category: 'Defensive Impact', percentage: 78 },
                        { category: 'Consistency', percentage: 85 },
                        { category: 'Game IQ', percentage: 88 }
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-2">
                            <p className="font-semibold">{item.category}</p>
                            <p className="text-primary font-bold">{item.percentage}%</p>
                          </div>
                          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Historical Data */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-6">Last 10 Games</h3>
                    <div className="flex items-end gap-2 h-32">
                      {[28, 25, 31, 24, 27, 29, 26, 23, 30, 28].map((score, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full bg-gradient-to-t from-primary to-primary/70 rounded-t-lg transition hover:opacity-80"
                            style={{ height: `${(score / 35) * 100}%` }}
                          />
                          <p className="text-xs text-muted-foreground mt-2">G{i + 1}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
