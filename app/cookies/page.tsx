'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Cookie, Settings, Shield, Info, ToggleLeft, Globe } from 'lucide-react';

export default function CookiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Cookie className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Cookies Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We use cookies and similar technologies to improve your experience, analyze usage, and deliver personalized content.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: November 19, 2025
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* What Are Cookies */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Info className="w-8 h-8 text-primary" />
              What Are Cookies?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Cookies are small text files placed on your device when you visit a website. They help the site remember your preferences and improve functionality. We also use local storage and similar technologies for the same purpose.
            </p>
          </div>

          {/* Types of Cookies We Use */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Settings className="w-8 h-8 text-primary" />
              Types of Cookies We Use
            </h2>

            <div className="grid gap-8">
              {[
                {
                  type: 'Essential Cookies',
                  required: true,
                  desc: 'Necessary for core functionality: login sessions, security, role-based access, and basic site navigation.',
                  examples: 'Authentication tokens, CSRF protection, preferences'
                },
                {
                  type: 'Analytics Cookies',
                  required: false,
                  desc: 'Help us understand how users interact with Baskalyze to improve performance and features.',
                  examples: 'Page views, session duration, feature usage'
                },
                {
                  type: 'Performance Cookies',
                  required: false,
                  desc: 'Monitor site speed and technical performance to ensure a smooth experience.',
                  examples: 'Load times, error rates, device information'
                },
                {
                  type: 'Functional Cookies',
                  required: false,
                  desc: 'Remember your preferences like dashboard layout, theme (light/dark), and language.',
                  examples: 'Saved filters, sidebar state, UI customizations'
                }
              ].map((cookie) => (
                <div key={cookie.type} className="bg-card border border-border rounded-xl p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full ${cookie.required ? 'bg-primary' : 'bg-muted-foreground/50'}`} />
                      {cookie.type}
                    </h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${cookie.required ? 'bg-primary/10 text-primary' : 'bg-muted/50 text-muted-foreground'}`}>
                      {cookie.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{cookie.desc}</p>
                  <p className="text-sm text-muted-foreground/80">
                    Examples: {cookie.examples}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Managing Cookies */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <ToggleLeft className="w-8 h-8 text-primary" />
              Managing Your Cookie Preferences
            </h2>
            <div className="bg-card border border-border rounded-xl p-8 space-y-6">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Browser Settings</h4>
                  <p className="text-muted-foreground">
                    You can block or delete cookies through your browser settings. Note that disabling essential cookies may prevent parts of Baskalyze from working properly.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Settings className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Cookie Consent Banner</h4>
                  <p className="text-muted-foreground">
                    On your first visit, you can accept all cookies or customize your preferences. You can change your choices at any time via the "Cookie Settings" link in the footer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Third-Party Cookies */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              Third-Party Services
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may use trusted third-party providers (e.g., analytics tools, payment processors) that set their own cookies. These are governed by their respective privacy policies. We do not share personal player or medical data with third-party advertisers.
            </p>
          </div>

          {/* Updates */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Info className="w-8 h-8 text-primary" />
              Policy Updates
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Cookies Policy from time to time. We will notify you of any material changes via email or a prominent notice on our platform.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Cookies?</h3>
            <p className="text-muted-foreground mb-6">
              We're happy to help with any concerns.
            </p>
            <a
              href="mailto:privacy@baskalyze.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}