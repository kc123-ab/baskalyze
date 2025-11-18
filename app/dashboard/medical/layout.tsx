'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Users, AlertTriangle, FileText, Heart, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

const medicalMenuItems = [
  { href: '/dashboard/medical', label: 'Dashboard', icon: BarChart3 },
  { href: '/dashboard/medical/players', label: 'Players', icon: Users },
  { href: '/dashboard/medical/injuries', label: 'Injuries', icon: AlertTriangle },
  { href: '/dashboard/medical/recovery', label: 'Recovery Plans', icon: Heart },
  { href: '/dashboard/medical/reports', label: 'Reports', icon: FileText },
  { href: '/dashboard/medical/settings', label: 'Settings', icon: Settings }
];

export default function MedicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-card border-r border-border h-screen overflow-y-auto">
        <div className="p-6 border-b border-border sticky top-0 bg-card">
          <h3 className="font-bold text-lg">Medical Panel</h3>
        </div>
        <nav className="p-4 space-y-2">
          {medicalMenuItems.map((item) => (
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
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}
