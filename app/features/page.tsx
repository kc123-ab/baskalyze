'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { 
  Brain, 
  Users, 
  HeartPulse, 
  Trophy, 
  Ticket, 
  Video, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe,
  Lightbulb,
  Target
} from 'lucide-react';

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: 'AI-Powered Team Selection',
      description: 'Automatically recommends the optimal lineup using player fitness, recent form, training data, and opponent analysis.'
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-primary" />,
      title: 'Real-Time Player Readiness',
      description: 'Track fitness, injuries, heart rate, rest days and recovery status with intelligent overtraining and injury-risk alerts.'
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      title: 'Smart Strategy Planning',
      description: 'Get data-driven tactical recommendations (zone defense, press, pick-and-roll counters) tailored to the upcoming opponent.'
    },
    {
      icon: <Video className="w-8 h-8 text-primary" />,
      title: 'Automatic Highlight & Stats Extraction',
      description: 'Upload match footage → OpenCV + audio analysis instantly generates box scores, highlights, and key moments.'
    },
    {
      icon: <Ticket className="w-8 h-8 text-primary" />,
      title: '2D Smart Ticketing & Seating',
      description: 'Interactive stadium map with real-time seat availability, family/VIP zones, and crowd-flow optimization.'
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: 'Match Predictor & Fan Polls',
      description: 'ML-powered win probability forecasts plus community voting and shareable prediction cards.'
    }
  ];

  const leagueFeatures = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Club vs Competitor Analyzer',
      description: 'Side-by-side radar charts and insights comparing your team against any league rival.'
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: 'League Star Explorer',
      description: 'Live leaderboards, rising stars, and head-to-head player comparisons across the entire league.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Role-Based Dashboards',
      description: 'Tailored experience for Admin, Coach, Medical Staff, Club Owner, and Fans.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Real NBA Data Integration',
      description: 'Powered by live stats from official sources – always up to date.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Everything a Modern Basketball Club Needs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            One intelligent platform that combines operations, analytics, AI automation, and fan engagement – built for coaches, owners, and supporters.
          </p>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Core Modules</h2>
            <p className="text-xl text-muted-foreground">From training ground to match day – all in one place</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* League & Fan Features */}
      <section className="py-20 bg-muted/50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">League-Wide Intelligence & Fan Experience</h2>
            <p className="text-xl text-muted-foreground">Go beyond your club – understand the entire ecosystem</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leagueFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-primary rounded-2xl p-12 text-white">
            <Zap className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Club?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join the future of basketball operations and analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/auth/signup"
                className="px-8 py-4 bg-white text-primary rounded-lg font-bold hover:bg-gray-100 transition"
              >
                Start Free Trial
              </a>
              <a
                href="/contact"
                className="px-8 py-4 border-2 border-white rounded-lg font-bold hover:bg-white/10 transition"
              >
                Request Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}