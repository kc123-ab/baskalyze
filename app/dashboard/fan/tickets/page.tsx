'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { QrCode, Download, Share2 } from 'lucide-react';

export default function FanTicketsPage() {
  const tickets = [
    { id: 1, match: 'Warriors vs Celtics', date: 'Dec 1, 2025', section: 'A', row: '15', seat: '12', price: 125, status: 'Active' },
    { id: 2, match: 'Bucks vs Nuggets', date: 'Dec 2, 2025', section: 'C', row: '8', seat: '5', price: 98, status: 'Active' },
    { id: 3, match: 'Lakers vs Suns', date: 'Nov 28, 2025', section: 'B', row: '20', seat: '18', price: 110, status: 'Expired' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">My Tickets</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-6 border-b border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{ticket.match}</h3>
                      <p className="text-muted-foreground text-sm">{ticket.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      ticket.status === 'Active'
                        ? 'bg-secondary/20 text-secondary'
                        : 'bg-muted/20 text-muted-foreground'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Section</p>
                      <p className="font-bold text-lg">{ticket.section}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Row</p>
                      <p className="font-bold text-lg">{ticket.row}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Seat</p>
                      <p className="font-bold text-lg">{ticket.seat}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-center p-4 bg-background rounded-lg border border-border">
                    <QrCode className="w-24 h-24 text-primary" />
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-background transition flex items-center justify-center gap-2 font-semibold">
                      <Download size={18} /> Download
                    </button>
                    <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-background transition flex items-center justify-center gap-2 font-semibold">
                      <Share2 size={18} /> Share
                    </button>
                  </div>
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
