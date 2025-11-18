import { Skeleton } from '@/components/ui/skeleton';

export default function PlayersLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-10 w-32" />
          </div>

          <div className="mb-6">
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 border-b border-border flex items-center px-6 gap-6">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-12" />
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-12" />
                  <Skeleton className="h-6 w-16" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
