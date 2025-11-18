'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FileText, Scale, CheckCircle, AlertTriangle, Gavel, Clock } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Gavel className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Please read these terms carefully before using Baskalyze. By accessing or using our platform, you agree to be bound by these Terms.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Effective Date: November 19, 2025
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-16">

          {/* Acceptance of Terms */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-primary" />
              Acceptance of Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              By creating an account or using Baskalyze (the "Service"), you agree to these Terms of Service and our Privacy Policy. If you are using the Service on behalf of a club or organization, you represent that you have the authority to bind that entity.
            </p>
          </div>

          {/* User Accounts & Responsibilities */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Scale className="w-8 h-8 text-primary" />
              User Accounts & Responsibilities
            </h2>
            <div className="bg-card border border-border rounded-xl p-8 space-y-6">
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span>You must be at least 16 years old to use Baskalyze</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span>You are responsible for maintaining the confidentiality of your account credentials</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span>Only authorized club personnel may upload player health, training, or performance data</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span>You agree not to share sensitive medical information without proper consent</span>
                </li>
              </ul>
            </div>
          </div>

          {/* License & Permitted Use */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <FileText className="w-8 h-8 text-primary" />
              License & Permitted Use
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Baskalyze grants you a limited, non-exclusive, non-transferable license to access and use the Service for your internal club operations or personal use as a fan. You may not:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Reverse engineer or copy our technology',
                'Sell or resell access to the platform',
                'Use automated bots or scrapers',
                'Upload viruses or malicious code',
                'Interfere with service functionality',
                'Impersonate another user or club'
              ].map((item) => (
                <div key={item} className="flex items-center gap-4 bg-card border border-border rounded-lg p-6">
                  <AlertTriangle className="w-6 h-6 text-red-foreground/50 flex-shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Ownership */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <FileText className="w-8 h-8 text-primary" />
              Content Ownership & Data
            </h2>
            <div className="bg-card border border-border rounded-xl p-8">
              <ul className="space-y-6 space-y-4 text-muted-foreground">
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>You retain ownership of all data you upload (player stats, videos, training logs)</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>We receive a license to process your data to provide AI insights and features</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Video uploads are automatically deleted after processing (highlight generation)</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Public league data (NBA stats) remains property of its respective owners</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Termination */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary" />
              Termination & Suspension
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to suspend or terminate your account at any time for violation of these Terms, non-payment, or suspicious activity. Upon termination, your data will be retained for 30 days for retrieval, after which it will be permanently deleted.
            </p>
          </div>

          {/* Limitation of Liability */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-primary" />
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Baskalyze provides AI-powered insights as recommendations only. Final decisions regarding player selection, medical treatment, or match strategy remain the sole responsibility of the coach and club. We are not liable for injuries, losses, or outcomes resulting from use of the platform.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About Our Terms?</h3>
            <p className="text-muted-foreground mb-6">
              Get in touch with our legal team anytime.
            </p>
            <a
              href="mailto:legal@baskalyze.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition"
            >
              Contact Legal Team
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}