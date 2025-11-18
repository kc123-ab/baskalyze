'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Heart } from 'lucide-react';

export default function FanFavoritesPage() {
  const favorites = [
    { type: 'team', name: 'Golden State Warriors', wins: 65, losses: 17, fans: 2.3 },
    { type: 'team', name: 'Boston Celtics', wins: 64, losses: 18, fans: 2.1 },
    { type: 'team', name: 'Denver Nuggets', wins: 61, losses: 21, fans: 1.8 },
    { type: 'player', name: 'LeBron James', number: 23, team: 'Warriors', rating: 9.2 },
    { type: 'player', name: 'Giannis Antetokounmpo', number: 34, team: 'Bucks', rating: 9.1 },
    { type: 'player', name: 'Kevin Durant', number: 7, team: 'Suns', rating: 9.0 }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">My Favorites</h1>

          {/* Favorite Teams */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Favorite Teams</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {favorites.filter(f => f.type === 'team').map((team, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6 hover:border-primary transition">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold">{team.name}</h3>
                    <button className="p-2 hover:bg-background rounded-lg transition">
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </button>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Record</span>
                      <span className="font-semibold">{team.wins}W - {team.losses}L</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Followers</span>
                      <span className="font-semibold">{team.fans}M</span>
                    </p>
                  </div>

                  <button className="w-full mt-4 px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold text-sm">
                    View Team
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Favorite Players */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Favorite Players</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {favorites.filter(f => f.type === 'player').map((player, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6 hover:border-primary transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{player.name}</h3>
                      <p className="text-muted-foreground text-sm">#{player.number}</p>
                    </div>
                    <button className="p-2 hover:bg-background rounded-lg transition">
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </button>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Team</span>
                      <span className="font-semibold">{player.team}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">Rating</span>
                      <span className="font-bold text-primary">{player.rating}</span>
                    </p>
                  </div>

                  <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold text-sm">
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
