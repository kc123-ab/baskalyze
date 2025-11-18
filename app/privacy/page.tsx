'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Shield, Lock, Eye, FileCheck, GlobeLock, Server } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Shield className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trust is our top priority. Learn how Baskalyze collects, uses, and protects your information.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: November 19, 2025
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* Introduction */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Lock className="w-8 h-8 text-primary" />
              Introduction
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Baskalyze ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform, including our website, mobile applications, and any related services (collectively, the "Service").
            </p>
            <p className="text-muted-foreground">
              By using Baskalyze, you agree to the collection and use of information in accordance with this policy.
            </p>
          </div>

          {/* Data We Collect */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <FileCheck className="w-8 h-8 text-primary" />
              Information We Collect
            </h2>
            
            <div className="bg-card border border-border rounded-xl p-8 space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
                <ul className="space-y-2 text-muted-foreground ml-6 list-disc">
                  <li>Full name, email address, and contact details</li>
                  <li>Club affiliation and role (coach, admin, medical staff, fan, etc.)</li>
                  <li>Profile information including avatar and preferences</li>
                  <li>Payment information (processed securely via third-party providers)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Usage & Performance Data</h3>
                <ul className="space-y-2 text-muted-foreground ml-6 list-disc">
                  <li>Player fitness, training attendance, and performance metrics</li>
                  <li>Match statistics, strategies, and team selection data</li>
                  <li>Ticketing and attendance records</li>
                  <li>Video uploads for highlight generation (processed and deleted after use)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Automatically Collected Data</h3>
                <ul className="space-y-2 text-muted-foreground ml-6 list-disc">
                  <li>IP address, browser type, and device information</li>
                  <li>Analytics data via cookies and similar technologies</li>
                  <li>Log data including access times and pages viewed</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Your Data */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Eye className="w-8 h-8 text-primary" />
              How We Use Your Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Provide and improve our core services',
                'Generate AI-powered insights and recommendations',
                'Facilitate ticketing and match-day operations',
                'Send important notifications and updates',
                'Analyze usage to enhance user experience',
                'Comply with legal obligations'
              ].map((item) => (
                <div key={item} className="flex items-start gap-4 bg-card border border-border rounded-lg p-6">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Data Protection */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Server className="w-8 h-8 text-primary" />
              Data Security & Protection
            </h2>
            <div className="bg-card border border-border rounded-xl p-8">
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-4">
                  <GlobeLock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span>All data is encrypted in transit (TLS) and at rest (AES-256)</span>
                </li>
                <li className="flex items-start gap-4">
                  <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span>Role-based access control ensures only authorized users see sensitive data</span>
                </li>
                <li className="flex items-start gap-4">
                  <Lock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span>Regular security audits and penetration testing</span>
                </li>
                <li className="flex items-start gap-4">
                  <FileCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span>Video uploads are automatically deleted after processing</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Your Rights */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              Your Rights
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You have the right to access, correct, or delete your personal information at any time. You may also request data export or object to certain processing activities. Contact us at privacy@baskalyze.com to exercise these rights.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Privacy?</h3>
            <p className="text-muted-foreground mb-6">
              We're here to help. Reach out anytime.
            </p>
            <a
              href="mailto:privacy@baskalyze.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition"
            >
              Contact Privacy Team
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}