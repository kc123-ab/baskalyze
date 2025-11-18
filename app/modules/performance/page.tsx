'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BarChart3, TrendingUp, Award, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function PerformanceModulePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Player Performance Analyzer</h1>
          <p className="text-muted-foreground text-lg mb-8">Advanced analytics and ML-powered insights for player evaluation</p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: BarChart3, label: 'Total Games Analyzed', value: '450', color: 'primary' },
              { icon: TrendingUp, label: 'Avg Performance', value: '8.2/10', color: 'secondary' },
              { icon: Award, label: 'Top Performer', value: 'LeBron', color: 'accent' },
              { icon: AlertCircle, label: 'Outliers Detected', value: '12', color: 'red' }
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <stat.icon className={`w-6 h-6 ${
                    stat.color === 'primary' ? 'text-primary' :
                    stat.color === 'secondary' ? 'text-secondary' :
                    stat.color === 'accent' ? 'text-accent' :
                    'text-red-500'
                  }`} />
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Module Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/modules/performance/analytics" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <h3 className="text-2xl font-bold mb-4">Performance Analytics</h3>
              <p className="text-muted-foreground mb-6">Comprehensive player statistics, trends, and historical data analysis with visual comparisons.</p>
              <ul className="space-y-2 text-sm">
                <li>• Player Statistics Dashboard</li>
                <li>• Performance Trends (5-week+)</li>
                <li>• Player Comparison Tools</li>
                <li>• Historical Performance Logs</li>
              </ul>
            </Link>

            <Link href="/modules/performance/ml-insights" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <h3 className="text-2xl font-bold mb-4">ML Insights</h3>
              <p className="text-muted-foreground mb-6">Machine learning predictions, pattern recognition, and intelligent recommendations for player development.</p>
              <ul className="space-y-2 text-sm">
                <li>• ML Predictions</li>
                <li>• Pattern Recognition</li>
                <li>• Anomaly Detection</li>
                <li>• Recommendations</li>
              </ul>
            </Link>

            <Link href="/modules/performance/comparison" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <h3 className="text-2xl font-bold mb-4">Player Comparison</h3>
              <p className="text-muted-foreground mb-6">Compare multiple players side-by-side with statistical analysis and performance metrics.</p>
              <ul className="space-y-2 text-sm">
                <li>• Head-to-head Comparison</li>
                <li>• Radar Charts</li>
                <li>• Statistical Variance</li>
                <li>• Position Analytics</li>
              </ul>
            </Link>

            <Link href="/modules/performance/role-suggestions" className="bg-card border border-border rounded-lg p-8 hover:border-primary transition cursor-pointer">
              <h3 className="text-2xl font-bold mb-4">Role Suggestions</h3>
              <p className="text-muted-foreground mb-6">AI-powered recommendations for optimal player positions and roles based on performance data.</p>
              <ul className="space-y-2 text-sm">
                <li>• Position Recommendations</li>
                <li>• Role Optimization</li>
                <li>• Skill Assessment</li>
                <li>• Development Paths</li>
              </ul>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
