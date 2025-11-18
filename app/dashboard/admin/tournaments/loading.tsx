export default function TournamentsLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16 bg-muted border-b border-border" />
      <div className="flex-1 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="h-10 w-48 bg-muted rounded-lg animate-pulse" />
            <div className="h-10 w-32 bg-muted rounded-lg animate-pulse" />
          </div>

          <div className="mb-6">
            <div className="h-10 w-full bg-muted rounded-lg animate-pulse" />
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="space-y-2 p-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted rounded animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="h-20 bg-muted border-t border-border" />
    </div>
  );
}
