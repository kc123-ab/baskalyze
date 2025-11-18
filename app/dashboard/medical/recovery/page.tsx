'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BarChart3, CheckCircle, AlertCircle } from 'lucide-react';

export default function MedicalRecoveryPage() {
  const recoveryPlans = [
    { player: 'Kevin Durant', injury: 'Ankle Sprain', progress: 45, totalDays: 14, remaining: 8, plan: 'Physical therapy 2x daily' },
    { player: 'Jayson Tatum', injury: 'Muscle Strain', progress: 70, totalDays: 7, remaining: 2, plan: 'Rest and ice therapy' },
    { player: 'Luka Dončić', injury: 'Knee Inflammation', progress: 100, totalDays: 3, remaining: 0, plan: 'Cleared for play' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Recovery Plans</h1>

          <div className="space-y-6">
            {recoveryPlans.map((plan, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold">{plan.player}</h3>
                    <p className="text-muted-foreground">{plan.injury}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      {plan.progress === 100 ? (
                        <CheckCircle className="w-6 h-6 text-secondary" />
                      ) : plan.progress >= 50 ? (
                        <BarChart3 className="w-6 h-6 text-accent" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-red-500" />
                      )}
                      <span className="font-bold text-lg">{plan.progress}%</span>
                    </div>
                  </div>
                </div>

                {/* Recovery Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-muted-foreground mb-2">
                    <span>Recovery Progress</span>
                    <span>{plan.totalDays - plan.remaining}/{plan.totalDays} days</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition"
                      style={{ width: `${plan.progress}%` }}
                    />
                  </div>
                </div>

                {/* Recovery Plan Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">Total Duration</p>
                    <p className="text-2xl font-bold text-primary">{plan.totalDays} days</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">Remaining</p>
                    <p className={`text-2xl font-bold ${plan.remaining === 0 ? 'text-secondary' : 'text-accent'}`}>
                      {plan.remaining === 0 ? 'Cleared' : `${plan.remaining} days`}
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">Treatment Plan</p>
                    <p className="font-semibold">{plan.plan}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold">
                    Edit Plan
                  </button>
                  <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition font-semibold">
                    Update Progress
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
