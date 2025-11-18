'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Suspense } from 'react';
import { TeamsContent } from './teams-content';
import TeamsLoading from './loading';

export default function AdminTeamsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 py-20 px-6">
        <Suspense fallback={<TeamsLoading />}>
          <TeamsContent />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
