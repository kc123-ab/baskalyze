'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Plus, Edit2, Trash2, Users, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';

const DUMMY_TRAININGS = [
  { id: 1, name: 'Morning Drill', date: '2025-12-01', time: '9:00 AM', duration: '2 hours', location: 'Main Court', participants: 12, type: 'Offensive' },
  { id: 2, name: 'Strength Training', date: '2025-12-02', time: '10:00 AM', duration: '1.5 hours', location: 'Gym', participants: 15, type: 'Conditioning' },
  { id: 3, name: 'Team Scrimmage', date: '2025-12-03', time: '3:00 PM', duration: '3 hours', location: 'Main Court', participants: 30, type: 'Game Simulation' }
];

export default function CoachTrainingsPage() {
  const [trainings] = useState(DUMMY_TRAININGS);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    duration: '',
    location: '',
    type: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Training scheduled successfully!');
    setShowForm(false);
    setFormData({ name: '', date: '', time: '', duration: '', location: '', type: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Training Sessions</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition flex items-center gap-2"
            >
              <Plus size={20} /> New Training
            </button>
          </div>

          {/* New Training Form */}
          {showForm && (
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">Schedule New Training</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Training Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="text"
                  name="duration"
                  placeholder="Duration (e.g., 2 hours)"
                  value={formData.duration}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={formData.location}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Offensive">Offensive</option>
                  <option value="Defensive">Defensive</option>
                  <option value="Conditioning">Conditioning</option>
                  <option value="Game Simulation">Game Simulation</option>
                </select>
                <div className="flex gap-4 md:col-span-2">
                  <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                    Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Trainings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainings.map((training) => (
              <div key={training.id} className="bg-card border border-border rounded-lg p-6 hover:border-primary transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{training.name}</h3>
                    <p className="text-sm text-primary font-semibold">{training.type}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-background rounded-lg transition">
                      <Edit2 size={18} className="text-primary" />
                    </button>
                    <button className="p-2 hover:bg-background rounded-lg transition">
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{training.date} at {training.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{training.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span>{training.participants} participants</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">Duration: {training.duration}</p>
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
