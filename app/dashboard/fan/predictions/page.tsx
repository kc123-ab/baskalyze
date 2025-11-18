'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const PREDICTIONS = [
  { id: 1, match: 'Warriors vs Celtics', prediction: 'Warriors Win', confidence: 75, status: 'Pending', date: 'Dec 1' },
  { id: 2, match: 'Bucks vs Nuggets', prediction: 'High Scoring', confidence: 68, status: 'Pending', date: 'Dec 2' },
  { id: 3, match: 'Lakers vs Suns', prediction: 'Suns Win', confidence: 82, status: 'Correct', date: 'Nov 28' },
  { id: 4, match: 'Celtics vs Heat', prediction: 'Celtics Win', confidence: 70, status: 'Wrong', date: 'Nov 25' }
];

export default function FanPredictionsPage() {
  const [predictions] = useState(PREDICTIONS);

  const correctPredictions = predictions.filter(p => p.status === 'Correct').length;
  const totalPredictions = predictions.length;
  const accuracy = Math.round((correctPredictions / totalPredictions) * 100);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">My Predictions</h1>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2">
              <Plus size={20} /> New Prediction
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm">Accuracy</p>
              <p className="text-4xl font-bold text-primary">{accuracy}%</p>
              <p className="text-sm text-secondary">{correctPredictions}/{totalPredictions} correct</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm">Pending</p>
              <p className="text-4xl font-bold text-accent">{predictions.filter(p => p.status === 'Pending').length}</p>
              <p className="text-sm text-muted-foreground">Waiting for results</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm">Streak</p>
              <p className="text-4xl font-bold text-secondary">3</p>
              <p className="text-sm text-secondary">Consecutive correct</p>
            </div>
          </div>

          {/* Predictions List */}
          <div className="space-y-4">
            {predictions.map((pred) => (
              <div key={pred.id} className="bg-card border border-border rounded-lg p-6 hover:border-primary transition">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{pred.match}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{pred.prediction}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted-foreground">Confidence: {pred.confidence}%</span>
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-full rounded-full"
                          style={{ width: `${pred.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-4 py-2 rounded-full font-semibold text-sm inline-block ${
                      pred.status === 'Correct' ? 'bg-secondary/20 text-secondary' :
                      pred.status === 'Wrong' ? 'bg-red-500/20 text-red-600' :
                      'bg-accent/20 text-accent'
                    }`}>
                      {pred.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">{pred.date}</p>
                  </div>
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
