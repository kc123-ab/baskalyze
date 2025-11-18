'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

const DUMMY_INJURIES = [
  { id: 1, player: 'Kevin Durant', type: 'Ankle Sprain', severity: 'High', dateOccurred: '2025-11-28', recoveryDays: 14, status: 'Under Treatment' },
  { id: 2, player: 'Jayson Tatum', type: 'Muscle Strain', severity: 'Medium', dateOccurred: '2025-11-27', recoveryDays: 7, status: 'Recovering' },
  { id: 3, player: 'Luka Dončić', type: 'Knee Inflammation', severity: 'Low', dateOccurred: '2025-11-20', recoveryDays: 3, status: 'Cleared' }
];

export default function MedicalInjuriesPage() {
  const [injuries] = useState(DUMMY_INJURIES);
  const [showForm, setShowForm] = useState(false);

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'High': return 'bg-red-500/20 text-red-600';
      case 'Medium': return 'bg-orange-500/20 text-orange-600';
      case 'Low': return 'bg-yellow-500/20 text-yellow-600';
      default: return 'bg-muted/20';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Injury Management</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
            >
              <Plus size={20} /> Log Injury
            </button>
          </div>

          {showForm && (
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">Log New Injury</h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required>
                  <option>Select Player</option>
                  <option>Kevin Durant</option>
                  <option>Jayson Tatum</option>
                </select>
                <input type="text" placeholder="Injury Type" className="px-4 py-2 border border-border rounded-lg" required />
                <select className="px-4 py-2 border border-border rounded-lg" required>
                  <option>Severity</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
                <input type="date" className="px-4 py-2 border border-border rounded-lg" required />
                <input type="number" placeholder="Recovery Days (estimated)" className="px-4 py-2 border border-border rounded-lg" required />
                <textarea placeholder="Medical Notes" rows={3} className="md:col-span-2 px-4 py-2 border border-border rounded-lg" />
                <div className="flex gap-4 md:col-span-2">
                  <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
                    Log Injury
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Injuries Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Player</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Injury Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Severity</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Recovery Days</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {injuries.map((injury) => (
                  <tr key={injury.id} className="border-b border-border hover:bg-muted transition">
                    <td className="px-6 py-4 font-semibold">{injury.player}</td>
                    <td className="px-6 py-4">{injury.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getSeverityColor(injury.severity)}`}>
                        {injury.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">{injury.recoveryDays} days</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        injury.status === 'Cleared' ? 'bg-secondary/20 text-secondary' :
                        injury.status === 'Recovering' ? 'bg-accent/20 text-accent' :
                        'bg-red-500/20 text-red-600'
                      }`}>
                        {injury.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button className="p-2 hover:bg-background rounded-lg transition">
                        <Edit2 size={18} className="text-primary" />
                      </button>
                      <button className="p-2 hover:bg-background rounded-lg transition">
                        <Trash2 size={18} className="text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
