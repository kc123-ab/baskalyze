'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MapPin, Users, Ticket, Calendar } from 'lucide-react'; // Added missing Calendar import
import { useState } from 'react';

const MATCHES = [
  { id: 1, team1: 'Warriors', team2: 'Celtics', date: 'Dec 1, 2025', time: '7:30 PM', location: 'Chase Center', capacity: 18064, available: 2500, price: 125 },
  { id: 2, team1: 'Bucks', team2: 'Nuggets', date: 'Dec 2, 2025', time: '9:00 PM', location: 'Fiserv Forum', capacity: 17500, available: 1200, price: 98 },
  { id: 3, team1: 'Suns', team2: 'Lakers', date: 'Dec 3, 2025', time: '8:00 PM', location: 'Crypto.com Arena', capacity: 19000, available: 0, price: 110 },
] as const;

export default function FanMatchesPage() {
  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);

  const match = selectedMatch ? MATCHES.find(m => m.id === selectedMatch) : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Upcoming Matches</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Matches List */}
            <div className="lg:col-span-2 space-y-4">
              {MATCHES.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMatch(m.id)}
                  className={`p-6 border rounded-lg cursor-pointer transition ${
                    selectedMatch === m.id
                      ? 'bg-muted border-primary'
                      : 'bg-card border-border hover:border-primary'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold">{m.team1} vs {m.team2}</h3>
                    <span className={`px-4 py-2 rounded-full font-semibold ${
                      m.available > 0
                        ? 'bg-secondary/20 text-secondary'
                        : 'bg-red-500/20 text-red-600'
                    }`}>
                      {m.available > 0 ? `${m.available} Available` : 'Sold Out'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{m.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{m.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ticket className="w-4 h-4 text-muted-foreground" />
                      <span>${m.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Match Details & Booking */}
            <div>
              {match ? (
                <div className="bg-card border border-border rounded-lg p-6 space-y-6 sticky top-20">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{match.team1} vs {match.team2}</h3>
                    <p className="text-muted-foreground">{match.date} at {match.time}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="font-semibold">{match.location}</p>
                    </div>

                    <div className="p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="font-semibold">{match.capacity.toLocaleString()}</p>
                    </div>

                    <div className="p-3 bg-background rounded-lg border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Available Seats</p>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-secondary h-full rounded-full transition-all"
                          style={{ width: `${(match.available / match.capacity) * 100}%` }}
                        />
                      </div>
                      <p className="font-semibold mt-1">{match.available} of {match.capacity}</p>
                    </div>

                    <div className="p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground">Price Per Ticket</p>
                      <p className="text-3xl font-bold text-primary">${match.price}</p>
                    </div>
                  </div>

                  <button
                    disabled={match.available === 0}
                    className={`w-full px-4 py-3 rounded-lg font-semibold transition ${
                      match.available === 0
                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-primary/90'
                    }`}
                  >
                    {match.available === 0 ? 'Sold Out' : 'Book Tickets'}
                  </button>
                </div>
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 text-center text-muted-foreground">
                  Select a match to view details and book tickets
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