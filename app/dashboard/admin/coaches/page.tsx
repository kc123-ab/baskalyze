import { Suspense } from 'react';
import CoachesContent from './coaches-content';
import CoachesLoading from './loading';

export default function AdminCoachesPage() {
  return (
    <Suspense fallback={<CoachesLoading />}>
      <CoachesContent />
    </Suspense>
  );
}
