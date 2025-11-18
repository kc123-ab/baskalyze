'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Lightbulb, ArrowRight } from 'lucide-react';

export default function StrategyRecommendationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Strategy Recommendations</h1>

          <div className="space-y-6">
            {/* Primary Recommendation */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary rounded-lg p-8">
              <div className="flex items-start gap-4">
                <Lightbulb className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">Recommended Strategy: Zone Defense</h2>
                  <p className="text-muted-foreground mb-4">
                    Based on opponent&apos;s 3-point shooting efficiency (42%) and your team&apos;s interior strength, a 2-3 zone defense is recommended.
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <p className="text-xs text-muted-foreground">Expected Win Rate</p>
                      <p className="text-2xl font-bold text-secondary">78%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Confidence Level</p>
                      <p className="text-2xl font-bold text-primary">92%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Risk Level</p>
                      <p className="text-2xl font-bold text-accent">Low</p>
                    </div>
                  </div>
                  <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold flex items-center gap-2">
                    Implement Strategy <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Alternative Strategies */}
            <div>
              <h3 className="text-xl font-bold mb-4">Alternative Strategies</h3>
              <div className="space-y-3">
                {[
                  { name: 'Man-to-Man Defense', winRate: 72, confidence: 85 },
                  { name: '1-3-1 Zone Defense', winRate: 68, confidence: 78 },
                  { name: 'Full Court Press', winRate: 65, confidence: 71 }
                ].map((strategy, i) => (
                  <div key={i} className="bg-card border border-border rounded-lg p-4 hover:border-primary transition">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{strategy.name}</p>
                        <p className="text-sm text-muted-foreground">Expected Win Rate: {strategy.winRate}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Confidence</p>
                        <p className="text-lg font-bold text-primary">{strategy.confidence}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Points */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Key Implementation Points</h3>
              <ul className="space-y-3">
                {[
                  'Focus on controlling the perimeter and limiting 3-point attempts',
                  'Position taller players in the paint to defend the interior',
                  'Use ball pressure to force turnovers in transition',
                  'Practice zone rotations to prevent gaps in coverage',
                  'Prepare for high pick-and-roll plays from opposing guards'
                ].map((point, i) => (
                  <li key={i} className="flex gap-3 p-3 bg-background rounded-lg border border-border">
                    <span className="text-primary font-bold flex-shrink-0">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}