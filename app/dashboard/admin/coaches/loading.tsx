export default function CoachesLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header skeleton */}
          <div className="flex items-center justify-between mb-8">
            <div className="h-10 bg-muted rounded-lg w-40 animate-pulse" />
            <div className="h-10 bg-primary/20 rounded-lg w-32 animate-pulse" />
          </div>

          {/* Search bar skeleton */}
          <div className="mb-6">
            <div className="h-10 bg-muted rounded-lg w-full animate-pulse" />
          </div>

          {/* Grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="h-6 bg-muted rounded-lg w-32 animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded-lg w-24 animate-pulse" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-10 w-10 bg-muted rounded-lg animate-pulse" />
                    <div className="h-10 w-10 bg-muted rounded-lg animate-pulse" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded-lg w-40 animate-pulse" />
                  <div className="h-4 bg-muted rounded-lg w-36 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
