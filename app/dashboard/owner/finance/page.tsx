'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

export default function OwnerFinancePage() {
  const financialData = [
    { category: 'Player Salaries', amount: -1200000, type: 'expense', percentage: 48 },
    { category: 'Stadium Operations', amount: -450000, type: 'expense', percentage: 18 },
    { category: 'Marketing', amount: -250000, type: 'expense', percentage: 10 },
    { category: 'Medical Staff', amount: -100000, type: 'expense', percentage: 4 }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Financial Management</h1>

          {/* Financial Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground text-sm">Total Revenue</p>
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-4xl font-bold text-secondary">$2.5M</p>
              <p className="text-sm text-secondary mt-2">+12% vs last quarter</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground text-sm">Total Expenses</p>
                <TrendingDown className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-4xl font-bold text-red-500">$2.0M</p>
              <p className="text-sm text-red-500 mt-2">-8% vs last quarter</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground text-sm">Net Income</p>
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <p className="text-4xl font-bold text-primary">$500K</p>
              <p className="text-sm text-primary mt-2">+20% vs last quarter</p>
            </div>
          </div>

          {/* Expense Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Operating Expenses</h2>
              <div className="space-y-4">
                {financialData.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <p className="font-semibold">{item.category}</p>
                      <p className="text-red-600 font-bold">${Math.abs(item.amount).toLocaleString()}</p>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-red-500 h-full rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Financial Actions</h2>
              <div className="space-y-4">
                <div className="p-4 bg-background rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Ticket Revenue</h3>
                  <p className="text-muted-foreground text-sm">$1,800,000</p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Sponsorship Deals</h3>
                  <p className="text-muted-foreground text-sm">$500,000</p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Merchandise Sales</h3>
                  <p className="text-muted-foreground text-sm">$200,000</p>
                </div>
                <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
