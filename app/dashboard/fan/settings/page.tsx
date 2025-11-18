'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Bell, Lock, Eye } from 'lucide-react';
import { useState } from 'react';

export default function FanSettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    matchAlerts: true,
    predictions: true,
    privateProfile: false,
    twoFactor: false
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Settings</h1>

          <div className="space-y-6">
            {/* Notification Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Notifications</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Get updates via email</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Match Alerts</p>
                    <p className="text-sm text-muted-foreground">Be notified when your favorite teams play</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.matchAlerts}
                    onChange={() => handleToggle('matchAlerts')}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <Eye className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Privacy</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Private Profile</p>
                    <p className="text-sm text-muted-foreground">Hide your predictions and favorites from others</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.privateProfile}
                    onChange={() => handleToggle('privateProfile')}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Security</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.twoFactor}
                    onChange={() => handleToggle('twoFactor')}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </div>
                <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold">
                  Change Password
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
