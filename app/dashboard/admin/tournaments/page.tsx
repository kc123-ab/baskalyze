'use client';

import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TournamentsContent } from './tournaments-content';
import TournamentsLoading from './loading';

export default function AdminTournamentsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Suspense fallback={<TournamentsLoading />}>
        <TournamentsContent />
      </Suspense>
      <Footer />
    </div>
  );
}
