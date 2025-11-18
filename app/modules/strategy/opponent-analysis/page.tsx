'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function OpponentAnalysisPage() {
  const [selectedOpponent, setSelectedOpponent] = useState('Warriors');

  const opponents = {
    Warriors: {
      strengths: ['3-Point Shooting', 'Fast Break Offense', 'Ball Movement'],
      weaknesses: ['Interior Defense', 'Rebounding', 'Perimeter Defense'],
      avgPoints: 115,
      avgAllowed: 102,
      keyPlayers: ['Stephen Curry', 'Klay Thompson'],
      recentForm: [98, 112, 105, 118, 111]
    },
    Celtics: {
      strengths: ['Defensive Pressure', 'Rebounding', 'Perimeter Defense'],
      weaknesses: ['3-Point Shooting', 'Bench Depth', 'Turnover Control'],
      avgPoints: 108,
      avgAllowed: 98,
      keyPlayers: ['Jayson Tatum', 'Jrue Holiday'],
      recentForm: [105, 112, 98, 110, 108]
    }
  };

  const currentData = opponents[selectedOpponent as keyof typeof opponents];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Opponent Analysis</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Opponent Selection */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Select Opponent</h3>
                <div className="space-y-2">
                  {['Warriors', 'Celtics'].map((team) => (
                    <button
                      key={team}
                      onClick={() => setSelectedOpponent(team)}
                      className={`w-full text-left p-3 rounded-lg transition ${
                        selectedOpponent === team
                          ? 'bg-primary text-white'
                          : 'bg-background hover:bg-muted border border-border'
                      }`}
                    >
                      <p className="font-semibold text-sm">{team}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analysis Details */}
            <div className="lg:col-span-3 space-y-6">
              {/* Overview */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">{selectedOpponent} Team Analysis</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Points Per Game</p>
                    <p className="text-3xl font-bold text-primary">{currentData.avgPoints}</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Points Allowed</p>
                    <p className="text-3xl font-bold text-secondary">{currentData.avgAllowed}</p>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-secondary" />
                    <h3 className="font-bold text-lg">Strengths</h3>
                  </div>
                  <ul className="space-y-2">
                    {currentData.strengths.map((strength, i) => (
                      <li key={i} className="p-3 bg-secondary/10 rounded-lg text-sm">
                        <span className="text-secondary font-semibold">✓</span> {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingDown className="w-5 h-5 text-red-500" />
                    <h3 className="font-bold text-lg">Weaknesses</h3>
                  </div>
                  <ul className="space-y-2">
                    {currentData.weaknesses.map((weakness, i) => (
                      <li key={i} className="p-3 bg-red-50 rounded-lg text-sm">
                        <span className="text-red-600 font-semibold">✗</span> {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Players */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Key Players</h3>
                <div className="space-y-2">
                  {currentData.keyPlayers.map((player, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <p className="font-semibold">{player}</p>
                      <AlertCircle className="w-5 h-5 text-primary" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Performance */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-6">Recent Form (Last 5 Games)</h3>
                <div className="flex items-end gap-2 h-32">
                  {currentData.recentForm.map((score, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-t from-primary to-primary/70 rounded-t-lg transition hover:opacity-80"
                        style={{ height: `${(score / 120) * 100}%` }}
                      />
                      <p className="text-xs text-muted-foreground mt-2">G{i + 1}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
