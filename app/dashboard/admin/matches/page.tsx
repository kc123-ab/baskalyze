import { Suspense } from 'react';
import { MatchesContent } from './matches-content';
import MatchesLoading from './loading';

export default function AdminMatchesPage() {
  return (
    <Suspense fallback={<MatchesLoading />}>
      <MatchesContent />
    </Suspense>
  );
}
