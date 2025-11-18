'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { 
  BookOpen, 
  Download, 
  Shield, 
  Users, 
  Zap, 
  FileText,
  HelpCircle,
  ChevronRight
} from 'lucide-react';

export default function DocumentationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Documentation & User Guides
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to get started and master Baskalyze — from first login to advanced analytics.
          </p>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Quick Start Guide</h2>
            <p className="text-xl text-muted-foreground">Get up and running in under 5 minutes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Create Your Account',
                desc: 'Sign up and select your role (Coach, Admin, Medical Staff, Owner, or Fan).',
                icon: <Users className="w-8 h-8" />
              },
              {
                step: '2',
                title: 'Complete Club Setup',
                desc: 'Add your team, players, and connect any existing data sources.',
                icon: <Zap className="w-8 h-8" />
              },
              {
                step: '3',
                title: 'Start Using Core Features',
                desc: 'Begin tracking training, analyzing performance, and planning matches.',
                icon: <Shield className="w-8 h-8" />
              }
            ].map((item) => (
              <div key={item.step} className="bg-card border border-border rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <div className="text-5xl font-bold text-primary mb-4">{item.step}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Guides */}
      <section className="py-20 bg-muted/50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Role-Based Documentation</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { role: 'Club Admin', color: 'text-blue-600', guides: ['User Management', 'Team & Player Setup', 'Access Control'] },
              { role: 'Head Coach', color: 'text-green-600', guides: ['Training Schedules', 'Team Selection Assistant', 'Strategy Planning'] },
              { role: 'Medical Staff', color: 'text-red-600', guides: ['Player Fitness Tracking', 'Injury Reports', 'Recovery Monitoring'] },
              { role: 'Club Owner', color: 'text-purple-600', guides: ['Analytics Dashboard', 'Financial Insights', 'Fan Engagement Metrics'] },
              { role: 'Scout / Analyst', color: 'text-orange-600', guides: ['League Analyzer', 'Player Performance Reports', 'Opponent Scouting'] },
              { role: 'Fan / Supporter', color: 'text-cyan-600', guides: ['Match Predictor', 'League Leaderboards', 'Ticket Booking'] }
            ].map((item) => (
              <div key={item.role} className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all">
                <h3 className={`text-2xl font-bold mb-6 ${item.color}`}>{item.role}</h3>
                <ul className="space-y-4">
                  {item.guides.map((guide) => (
                    <li key={guide} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition" />
                        <span className="font-medium">{guide}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <a href="#" className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:gap-3 transition-all">
                  View Full Guide <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Additional Resources</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileText className="w-10 h-10" />,
                title: 'API Documentation',
                desc: 'Integrate Baskalyze with your existing tools and workflows.',
                link: '#'
              },
              {
                icon: <Download className="w-10 h-10" />,
                title: 'Download User Manual (PDF)',
                desc: 'Complete 150-page guide with screenshots and examples.',
                link: '#'
              },
              {
                icon: <HelpCircle className="w-10 h-10" />,
                title: 'FAQ & Support',
                desc: 'Answers to the most common questions and troubleshooting.',
                link: '/support'
              }
            ].map((resource) => (
              <a
                key={resource.title}
                href={resource.link}
                className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary hover:shadow-lg transition-all group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition">
                  {resource.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{resource.title}</h3>
                <p className="text-muted-foreground mb-4">{resource.desc}</p>
                <span className="text-primary font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Access Now <ChevronRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <BookOpen className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Need Personal Onboarding?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our team offers live training sessions and custom setup assistance for clubs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary rounded-lg font-bold hover:bg-gray-100 transition text-lg"
          >
            Schedule a Call <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}