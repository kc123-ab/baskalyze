'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Target } from 'lucide-react';

export default function ModulesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">
          <Link href="/dashboard/coach" className="font-bold text-lg hover:text-primary transition">
            Modules
          </Link>
          <div className="flex gap-4">
            <Link
              href="/modules/performance"
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                pathname.includes('/performance')
                  ? 'bg-primary text-white'
                  : 'hover:bg-muted'
              }`}
            >
              <BarChart3 size={20} /> Performance
            </Link>
            <Link
              href="/modules/strategy"
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                pathname.includes('/strategy')
                  ? 'bg-primary text-white'
                  : 'hover:bg-muted'
              }`}
            >
              <Target size={20} /> Strategy
            </Link>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
