import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Target, Eye, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8">About Baskalyze</h1>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Baskalyze is dedicated to revolutionizing basketball analytics by providing teams, coaches, medical staff, and fans with actionable insights powered by advanced data science and machine learning. We believe that data-driven decisions elevate performance at every level of the game.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Eye, title: 'Visibility', desc: 'Make performance data accessible to everyone' },
                { icon: Lightbulb, title: 'Innovation', desc: 'Drive innovation through cutting-edge analytics' },
                { icon: Target, title: 'Excellence', desc: 'Enable excellence through data-informed decisions' }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-card rounded-lg border border-border">
                  <item.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">The Problem We Solve</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Basketball teams lack integrated platforms for managing player fitness, analyzing performance, predicting outcomes, and making strategic decisions. Information is scattered across different systems, making it difficult for coaches, medical staff, and administrators to collaborate effectively.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Solution</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Baskalyze provides a comprehensive platform with 10 integrated modules covering player fitness, performance analysis, team selection, strategy planning, video analysis, ticketing, fan engagement, and more. All data flows through a unified system, enabling smarter decisions at every level.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Key Features</h2>
            <ul className="space-y-3 text-lg text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Player Fitness & Training Management</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Performance Analysis with ML Insights</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Intelligent Team Selection</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Strategy Planning & Video Analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Smart Ticket Booking System</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Fan Engagement & Predictions</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
