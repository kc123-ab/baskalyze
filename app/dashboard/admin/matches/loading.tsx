export default function MatchesLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16 bg-muted border-b border-border" /> {/* Header placeholder */}
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Title skeleton */}
          <div className="flex items-center justify-between mb-8">
            <div className="h-10 bg-muted rounded-lg w-64 animate-pulse" />
            <div className="h-10 bg-muted rounded-lg w-32 animate-pulse" />
          </div>

          {/* Search bar skeleton */}
          <div className="mb-6">
            <div className="h-10 bg-muted rounded-lg w-full animate-pulse" />
          </div>

          {/* Table skeleton */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="px-6 py-4 border-b border-border flex items-center gap-4">
                  <div className="h-6 bg-muted rounded-lg flex-1 animate-pulse" />
                  <div className="h-6 bg-muted rounded-lg w-32 animate-pulse" />
                  <div className="h-6 bg-muted rounded-lg w-24 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="h-24 bg-muted border-t border-border" /> {/* Footer placeholder */}
    </div>
  );
}
