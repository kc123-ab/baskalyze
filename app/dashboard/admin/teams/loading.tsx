export default function TeamsLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="h-10 w-48 bg-skeleton rounded-lg animate-pulse mb-2" />
          </div>

          <div className="mb-6">
            <div className="h-10 w-full bg-skeleton rounded-lg animate-pulse" />
          </div>

          {/* Teams Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="mb-4">
                  <div className="h-6 w-32 bg-skeleton rounded animate-pulse mb-2" />
                  <div className="h-4 w-24 bg-skeleton rounded animate-pulse" />
                </div>
                <div className="flex justify-between pt-4 border-t border-border">
                  <div className="text-center flex-1">
                    <div className="h-8 w-12 bg-skeleton rounded animate-pulse mx-auto mb-1" />
                    <div className="h-3 w-10 bg-skeleton rounded animate-pulse mx-auto" />
                  </div>
                  <div className="border-l border-border" />
                  <div className="text-center flex-1">
                    <div className="h-8 w-12 bg-skeleton rounded animate-pulse mx-auto mb-1" />
                    <div className="h-3 w-10 bg-skeleton rounded animate-pulse mx-auto" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
