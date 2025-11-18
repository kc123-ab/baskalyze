'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';

export default function MLInsightsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">ML Insights & Predictions</h1>

          <div className="space-y-8">
            {/* Key Predictions */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">ML Predictions</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { player: 'LeBron James', prediction: 'All-Star Selection', confidence: 94, timeframe: 'End of Season' },
                  { player: 'Giannis Antetokounmpo', prediction: 'MVP Contender', confidence: 87, timeframe: 'Next Season' },
                  { player: 'Kevin Durant', prediction: 'Elite Scorer', confidence: 92, timeframe: 'Current Season' },
                  { player: 'Jayson Tatum', prediction: 'Career Best Performance', confidence: 85, timeframe: 'Next 5 Games' }
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-background rounded-lg border border-border">
                    <p className="font-bold mb-2">{item.player}</p>
                    <p className="text-sm text-muted-foreground mb-3">{item.prediction}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-muted-foreground">{item.timeframe}</p>
                        <p className="font-bold text-primary">{item.confidence}%</p>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <span className="font-bold text-white">{item.confidence}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pattern Recognition */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-secondary" />
                <h2 className="text-2xl font-bold">Pattern Recognition</h2>
              </div>
              <div className="space-y-4">
                {[
                  { pattern: 'Back-to-Back Performance Drop', players: 3, severity: 'High' },
                  { pattern: 'Home Court Dominance', players: 8, severity: 'Medium' },
                  { pattern: 'Clutch Performance Trend', players: 5, severity: 'Medium' },
                  { pattern: 'Injury Risk Indicators', players: 2, severity: 'High' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
                    <div className="flex-1">
                      <p className="font-semibold">{item.pattern}</p>
                      <p className="text-sm text-muted-foreground">{item.players} players detected</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full font-semibold text-sm ${
                      item.severity === 'High' ? 'bg-red-500/20 text-red-600' : 'bg-accent/20 text-accent'
                    }`}>
                      {item.severity} Severity
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Anomalies & Alerts */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6 text-red-500" />
                <h2 className="text-2xl font-bold">Anomalies Detected</h2>
              </div>
              <div className="space-y-3">
                {[
                  { alert: 'Kevin Durant 40% performance drop in 3rd quarter', type: 'Warning' },
                  { alert: 'Unusual assist pattern in last 3 games', type: 'Info' },
                  { alert: 'Recovery time slower than predicted', type: 'Critical' }
                ].map((item, i) => (
                  <div key={i} className={`p-4 rounded-lg border ${
                    item.type === 'Critical' ? 'bg-red-50 border-red-200' :
                    item.type === 'Warning' ? 'bg-orange-50 border-orange-200' :
                    'bg-blue-50 border-blue-200'
                  }`}>
                    <p className={`text-sm ${
                      item.type === 'Critical' ? 'text-red-600' :
                      item.type === 'Warning' ? 'text-orange-600' :
                      'text-blue-600'
                    }`}>
                      {item.alert}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
