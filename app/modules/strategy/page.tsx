'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Shield, Target, Eye, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function StrategyModulePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Strategy Planning Hub</h1>
          <p className="text-muted-foreground text-lg mb-8">Develop winning strategies with data-driven insights and opponent analysis</p>

          {/* Module Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Link href="/modules/strategy/opponent-analysis" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <Eye className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Opponent Analysis</h3>
              <p className="text-muted-foreground mb-6">Analyze opponent strengths, weaknesses, and playing patterns to develop counter-strategies.</p>
              <ul className="space-y-2 text-sm">
                <li>• Opponent Data Review</li>
                <li>• Weakness Identification</li>
                <li>• Playing Pattern Analysis</li>
                <li>• Team Statistics</li>
              </ul>
            </Link>

            <Link href="/modules/strategy/recommendations" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <Target className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Strategy Recommendations</h3>
              <p className="text-muted-foreground mb-6">Receive AI-powered strategy recommendations based on team composition and opponent analysis.</p>
              <ul className="space-y-2 text-sm">
                <li>• Formation Suggestions</li>
                <li>• Play Calling Recommendations</li>
                <li>• Positioning Strategies</li>
                <li>• Risk Analysis</li>
              </ul>
            </Link>

            <Link href="/modules/strategy/editor" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <Shield className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Strategy Editor</h3>
              <p className="text-muted-foreground mb-6">Create, modify, and test custom strategies with visual diagram builder.</p>
              <ul className="space-y-2 text-sm">
                <li>• Visual Strategy Builder</li>
                <li>• Formation Customization</li>
                <li>• Play Simulation</li>
                <li>• Tactical Diagrams</li>
              </ul>
            </Link>

            <Link href="/modules/strategy/library" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <BookOpen className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Strategy Library</h3>
              <p className="text-muted-foreground mb-6">Browse and manage a library of saved strategies and historical game plans.</p>
              <ul className="space-y-2 text-sm">
                <li>• Strategy Repository</li>
                <li>• Version History</li>
                <li>• Performance Tracking</li>
                <li>• Analytics Review</li>
              </ul>
            </Link>
          </div>

          {/* Recent Strategies */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Recent Strategies</h2>
            <div className="space-y-3">
              {[
                { name: 'Zone Defense vs Warriors', opponent: 'Warriors', date: 'Nov 28', winRate: 78 },
                { name: 'Fast Break Offense', opponent: 'Celtics', date: 'Nov 25', winRate: 82 },
                { name: 'Pick and Roll Heavy', opponent: 'Bucks', date: 'Nov 22', winRate: 75 }
              ].map((strategy, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary transition">
                  <div>
                    <p className="font-semibold">{strategy.name}</p>
                    <p className="text-sm text-muted-foreground">vs {strategy.opponent} • {strategy.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Win Rate</p>
                    <p className="text-2xl font-bold text-secondary">{strategy.winRate}%</p>
                  </div>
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
