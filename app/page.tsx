'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  BarChart3, 
  Brain, 
  Lightbulb, 
  Zap, 
  Shield, 
  Trophy, 
  Sparkles,
  TrendingUp,
  Quote

} from 'lucide-react';

const features = [
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Live player stats and performance tracking' },
  { icon: Brain, title: 'AI Team Selection', desc: 'Optimal lineup recommendations based on form and fitness' },
  { icon: Lightbulb, title: 'Smart Strategy Planning', desc: 'Data-driven tactics tailored to your next opponent' },
  { icon: Zap, title: 'Auto Highlights', desc: 'AI-powered video analysis and instant clip generation' },
  { icon: Shield, title: 'Player Readiness', desc: 'Injury risk alerts and recovery monitoring' },
  { icon: Trophy, title: 'League Insights', desc: 'Compare your team with any club in the league' },
];

const trustedBy = ['NBA Academy', 'EuroLeague Teams', 'FIBA Clubs', 'University Programs', 'Youth Academies'];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* HERO – Clean, bold, white text, no trial mention */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero.webp"
            alt="Basketball action"
            fill
            priority
            className="object-cover brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-6 text-center"
        >
          <div className="inline-block mb-8 px-6 py-3 bg-primary/10 backdrop-blur-sm rounded-full border border-primary/30">
            <span className="text-sm font-bold text-primary flex items-center gap-2 justify-center">
              <Sparkles className="w-5 h-5" />
              The Future of Basketball Intelligence
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight text-white drop-shadow-2xl">
            Win With <span className="text-white">Data</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 max-w-5xl mx-auto font-medium drop-shadow-lg">
            The all-in-one platform combining AI analytics, player tracking, strategy planning, 
            and fan engagement — built for coaches, owners, and champions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/auth/signup"
              className="group px-12 py-5 bg-primary text-white rounded-xl font-bold text-xl hover:bg-primary/90 transition-all hover:shadow-2xl hover:shadow-primary/30 flex items-center justify-center gap-4"
            >
              Get Started Free
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
            </Link>
            <Link
              href="/features"
              className="px-12 py-5 border-2 border-white/50 rounded-xl font-bold text-xl text-white hover:bg-white/10 backdrop-blur-sm transition"
            >
              Explore Features
            </Link>
          </div>
        </motion.div>
      </section>

      {/* TRUSTED BY */}
      <section className="py-16 px-6 bg-muted/50 border-y border-border">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground mb-8">Trusted by leading basketball organizations worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {trustedBy.map((name) => (
              <div key={name} className="text-lg font-semibold">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything Your Club Needs</h2>
            <p className="text-xl text-muted-foreground">From training ground to championship — one intelligent platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-9 h-9 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How Baskalyze Works</h2>
            <p className="text-xl text-muted-foreground">Three simple steps to dominate</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Connect Your Data', desc: 'Upload training logs, match videos, player health data, and connect wearables', icon: <TrendingUp className="w-10 h-10" /> },
              { step: '02', title: 'Let AI Do The Magic', desc: 'Our models analyze everything in real-time and generate insights instantly', icon: <Brain className="w-10 h-10" /> },
              { step: '03', title: 'Win More Games', desc: 'Use smart lineups, perfect strategies, and healthy players to outperform everyone', icon: <Trophy className="w-10 h-10" /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-black text-primary mb-6">{item.step}</div>
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL / QUOTE */}
      <section className="py-28 px-6 bg-primary text-white">
        <div className="max-w-5xl mx-auto text-center">
          <quote className="text-3xl md:text-5xl font-bold italic mb-8 block">
            “Baskalyze gave us an unfair advantage. We went from mid-table to champions in one season.”
          </quote>
          <p className="text-xl opacity-90">— Coach Mike Anderson, Champions 2025</p>
        </div>
      </section>

      {/* FINAL CTA – BIG AND BOLD */}
      <section className="py-32 px-6 bg-background">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-8">
              Start Winning Today
            </h2>
            <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Join the smartest teams in basketball. No contracts. No risk.
            </p>

            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-4 px-16 py-7 bg-primary text-white rounded-2xl font-bold text-2xl hover:bg-primary/90 transition-all hover:shadow-2xl hover:shadow-primary/25 transform hover:scale-105"
            >
              Get Started Free
              <Trophy className="w-8 h-8" />
            </Link>

            <p className="mt-8 text-lg text-muted-foreground">
              No credit card required • Instant access • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}