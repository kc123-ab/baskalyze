'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Save } from 'lucide-react';
import { useState } from 'react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    maintenanceMode: false,
    apiEnabled: true,
    analyticsEnabled: true
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">System Settings</h1>

          <div className="space-y-6">
            {/* Email Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Email Notifications</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Enable Email Alerts</p>
                    <p className="text-sm text-muted-foreground">Send alerts for system events</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={() => handleToggle('emailNotifications')}
                      className="w-4 h-4 rounded"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* System Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">System Configuration</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Maintenance Mode</p>
                    <p className="text-sm text-muted-foreground">Take platform offline for maintenance</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={() => handleToggle('maintenanceMode')}
                      className="w-4 h-4 rounded"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div>
                    <p className="font-semibold">Enable API</p>
                    <p className="text-sm text-muted-foreground">Allow third-party integrations</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.apiEnabled}
                      onChange={() => handleToggle('apiEnabled')}
                      className="w-4 h-4 rounded"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Analytics Tracking</p>
                    <p className="text-sm text-muted-foreground">Track user behavior and analytics</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.analyticsEnabled}
                      onChange={() => handleToggle('analyticsEnabled')}
                      className="w-4 h-4 rounded"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Database Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Database Management</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold">
                  Backup Database
                </button>
                <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-background transition font-semibold">
                  View Logs
                </button>
                <button className="w-full px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-red-50 transition font-semibold">
                  Clear Cache
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold flex items-center gap-2"
              >
                <Save size={20} /> Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
