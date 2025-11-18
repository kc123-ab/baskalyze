'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Award, Zap, Calendar, BarChart3, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

const adminMenuItems = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: BarChart3 },
  { href: '/dashboard/admin/players', label: 'Players', icon: Users },
  { href: '/dashboard/admin/coaches', label: 'Coaches', icon: Award },
  { href: '/dashboard/admin/teams', label: 'Teams', icon: Zap },
  { href: '/dashboard/admin/tournaments', label: 'Tournaments', icon: Calendar },
  { href: '/dashboard/admin/matches', label: 'Matches', icon: Calendar },
  { href: '/dashboard/admin/statistics', label: 'Statistics', icon: BarChart3 },
  { href: '/dashboard/admin/settings', label: 'Settings', icon: Settings }
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <aside className="w-64 bg-card border-r border-border h-screen overflow-y-auto">
      <div className="p-6 border-b border-border sticky top-0 bg-card">
        <h3 className="font-bold text-lg">Admin Panel</h3>
      </div>
      <nav className="p-4 space-y-2">
        {adminMenuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              pathname === item.href || pathname.startsWith(item.href)
                ? 'bg-primary text-white'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
